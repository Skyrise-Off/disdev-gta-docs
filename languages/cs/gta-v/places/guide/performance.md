---
title: "Výkon a dobrá praxe"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 6
permalink: "/cs/gta-v/places/guide/performance.html"
description: "Skript pro interiéry by měl nestát nic, když není nikdo poblíž interiéru, málo, když někdo je, a po svém zastavení nechat svět tak, jak ho našel. Tato…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Výkon a dobrá praxe

Skript pro interiéry by měl nestát nic, když není nikdo poblíž interiéru, málo, když někdo je, a po svém zastavení nechat svět tak, jak ho našel. Tato stránka uvádí pravidla, každé se vzorem kódu, který ho dodržuje.

> Čísla níže pocházejí z vlastních návrhových cílů DisDev IPL a z offline benchmarku jeho ticku watcheru, nikoli z publikovaného měření ve hře. Hodnoty `resmon` ve hře je teprve potřeba změřit (**zatím neověřeno**, uvedeno v návrhových poznámkách DisDev IPL). Použij `resmon` na vlastním serveru k potvrzení.

## Pravidla

### 1. Nulová cena v klidu

Výchozí stav skriptu pro interiéry je spánek. Smyčka, která se každý snímek budí s dotazem „jsem poblíž něčeho?“, je obvyklou příčinou drahého resourcu.

- **Žádné `Wait(0)`, pokud se ten snímek něco nekreslí.** Kreslení cedule, culling fasády a podobné nativy na každý snímek jsou oprávněné; kontroly pozice ne.
- **Spi dlouho, když jsi daleko.** DisDev IPL spí 1500 ms, když v 9 buňkách mřížky (po 256 m) kolem hráče není žádný interiér, a čte jen tyto buňky (`client/watcher.lua`). Offline benchmark onoho ticku naměřil asi 0,006 ms na tick, tedy asi 0,00 ms v `resmon` (`AUDIT-PERF.md`).
- **Spi kratší jen dokud se něco načítá**: 250 ms poblíž interiéru, který hra ještě nedokončila načítat, nejvýše 20 s, pak zpět do klidu.
- **Žádná smyčka, když není nic nastaveno.** Vlákno cedule se spustí, jen pokud je nastaven text cedule; vlákno cullingu existuje jen u záznamů, které ho potřebují.

### 2. Práce na každý snímek jen uvnitř

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Bez té kontroly smyčka řízená jen vzdáleností pořád kreslí, i když hráč stojí na ulici v poloměru (stránka 4, recept 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Aplikuj rozdíl, refreshni jednou

- Porovnej cílový stav s `IsInteriorEntitySetActive` a měň jen to, co se liší (stránka 3).
- Jeden `RefreshInterior(interior)` na dávku a žádný, když se nic nezměnilo.
- Seskupuj zápisy serveru: nejvýše jeden zápis state bagu na tick nebo za 250 ms, bez ohledu na počet změn (stránka 4, recept 2).
- Volání, které nic nemění, se má okamžitě vrátit a nic nepublikovat (API DisDev IPL ignoruje volání, které nic nemění; README).

### 4. Nenačítej, co hráč nevidí

- Vzdálené scény drž výchozně vypnuté (North Yankton, ostrov Cayo Perico: `northyankton = false`, `cayoperico = false` v `config.lua`).
- O entity sety, odstíny a timecycly žádej **jen když je hráč poblíž** (samotná IPL se vyžadují brzy a hra je streamuje podle vzdálenosti; sety se aplikují při přiblížení). Takto jsou navrženy `client/watcher.lua` a `client/apply.lua`.
- Přeskoč interiéry, které build nemůže zobrazit (stránka 1). Nikdy nežádej o chybějící balíček.

### 5. Vykládej a vracej věci

Vše, co zaregistruješ, musí být při odchodu nebo zastavení resourcu vráceno.

| Co jsi vzal | Čím to vrátit |
|---|---|
| Render target | `ReleaseNamedRendertarget(name)`, jen pokud jsi ho registroval, a když přestane jeho poslední uživatel (stránka 4) |
| Scaleform film | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Model, který jsi vyžádal | `SetModelAsNoLongerNeeded(hash)` |
| Objekt, který jsi vytvořil | `DeleteObject` / smazat v `onResourceStop` |
| IPL, které jsi odebral („starý stav“) | znovu `RequestIpl(name)`, když je tvůj stav vypnut (`client/apply.lua`: `removedIpls`) |
| IPL, které jsi vyžádal | `RemoveIpl(name)`, když už není žádoucí, a jen názvy, které jsi vyžádal |
| Vlákno | Příznak `stop`, který vlákno čte; nastav ho při odchodu |
| Světový příznak nastavený pro místo | Inverzní příznak (minimapa ostrova a prologu v DisDev IPL se zapíná jen dokud je hráč poblíž a poté se vypíná, `client/specials.lua`) |

Při zastavení resourcu své změny vrať (`onResourceStop`): DisDev IPL zastaví své cedule a vrátí, co změnilo (`Watcher.stop`, `Signage.stopAll`).

> **Zatím neověřeno:** zda hra sama vykládá a znovu načítá interiér, když hráč odejde, není v našich zdrojích zdokumentováno. DisDev IPL předpokládá, že může („hra ho může vyložit“), a při návratu aplikuje znovu. Dělej to také a stav entity setů nekešuj napříč návštěvami.

### 6. Persistence

Zvolený stav vlastní **server**, **klient** ho jen zobrazuje.

- Volbu ukládej na straně serveru: DisDev IPL používá key-value store resourcu, jeden klíč na každý změněný interiér, omezený velikostí (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Pro malý stav není potřeba SQL; databázi použij, když stav patří hráči nebo nemovitosti.
- Validuj, co čteš zpět: neznámá id a neplatné hodnoty se ignorují, špatné klíče se mažou (`Persist.readAll`).
- **Neukládej** při každé změně v dávce. Odlož ukládání, nebo ukládej jen klíče lišící se od výchozího stavu.
- Klient nikdy nerozhoduje o uloženém stavu.

### 7. Buď dobrý soused

- **Jeden loader IPL na server** (stránka 5).
- **Nesahej na IPL, které jsi nevyžádal.** Veď si vlastní množinu.
- **Žádné herní soubory ve tvém resourcu.** DisDev IPL nedodává žádný soubor Rockstaru: IPL, interiéry a entity sety se načítají podle názvu z vlastní hry hráče.
- **Nedělej z testů součást dodávaného klienta**; debug nástroj drž výchozně vypnutý a když je vypnutý, bez nákladů (DisDev IPL: když je `disdev_ipl_debug` vypnuto, neběží žádné vlákno).
- **Dokumentuj každý název, který používáš** (IPL, set, archetyp) s buildem, který potřebuje, aby další vývojář nehádal.

## Měření

- `resmon true` v konzoli F8 otevře monitor resourců (použití `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); vyžaduje klienta ve vývojářském režimu). Sleduj sloupec CPU svého resourcu, když stojíš na ulici, u dveří a uvnitř.
- Otestuj dávku (40 změn stylu po sobě), abys viděl, co změny stojí, ne jen ustálený stav. To je plán, který předepisuje výkonový audit DisDev IPL.

> **Zatím neověřeno:** plán auditu používá také příkaz `profiler` pro pohled na úrovni funkcí. Tento příkaz není v naší lokální dokumentaci FiveM, proto ho zde nepopisujeme; před přidáním ověř v oficiální dokumentaci.

## Časté chyby

- **`Wait(0)` k detekci pozice.** Dotazuj se pomalu a práci na každý snímek omez podmínkou.
- **Kontrola každého interiéru katalogu každý tick** místo buněk kolem hráče.
- **Refresh na každý set** místo na dávku.
- **Opětovné načítání celého stavu při každém pohybu hráče.** Aplikuj rozdíl.
- **Únik render targetu, filmu, modelu nebo vlákna**, když hráč odejde nebo se resource zastaví.
- **Odebírání IPL, která jsi nevyžádal**, „pro úklid“.
- **Zápis uloženého stavu z klienta** nebo ukládání při každém stisku klávesy.
- **Persistování hodnot jen pro běh** (handle, id vláken). Persistuj jen názvy a volby.

## Zdroje

- Zdroj DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Návrhové poznámky DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
