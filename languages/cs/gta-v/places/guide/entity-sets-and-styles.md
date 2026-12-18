---
title: "Entity sety, odstíny a styly"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 3
permalink: "/cs/gta-v/places/guide/entity-sets-and-styles.html"
description: "Jakmile interiér existuje, jeho vzhled je většinou seznam entity setů, které zapínáš a vypínáš, plus odstín u některých z nich. Tato stránka pokrývá…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sety, odstíny a styly

Jakmile interiér existuje, jeho vzhled je většinou seznam **entity setů**, které zapínáš a vypínáš, plus **odstín** u některých z nich. Tato stránka pokrývá nalezení handle interiéru, přepínání setů, jejich obarvení, kdy je potřeba `RefreshInterior`, a vzor číslovaných setů (`cash_set_01` až `cash_set_24`).

## Nalezení handle interiéru

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Nativ | Signatura | Poznámky | Soubor |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | „Vrací ID interiéru ze zadaných souřadnic. Pokud jsou souřadnice venku, vrací 0.“ Použij bod **uvnitř** interiéru. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Totéž, ale předáš název typu interiéru. Dokumentace uvádí, že `GetInteriorAtCoords` vrací stejný výsledek bez typu. Použij ho jen k zacílení na jeden konkrétní archetyp na sdíleném místě. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0`, když je entita venku. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Ochrana proti zastaralým handle. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Interiér je načten natolik, že ho lze měnit. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Pozice a hash názvu archetypu; použij ho ke kontrole, který interiér jsi dostal (stránka 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Poznámky z běžícího kódu:

- V Lua vrací poslední nativ dvě hodnoty: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- `GetInteriorAtCoords` může vrátit `0`, zatímco se interiér ještě streamuje. Watcher DisDev IPL to jednoduše zkouší znovu každých 250 ms, dokud je hráč poblíž, nejvýše 20 s, a pak se vrací do klidového ticku (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Zvol souřadnici **uprostřed místnosti**, ne na zdi nebo u dveří. Katalog DisDev používá u každého záznamu „bod uvnitř interiéru“ (výzkumné poznámky DisDev IPL, §7).

> **Zatím neověřeno:** stránky nativů výše nic neříkají o sémantice řetězce `interiorType`. Komentář v dokumentaci uvádí příklady (`"V_Michael"`, `"V_Franklins"`...), ale kód DisDev IPL se nativu vyhýbá a používá `GetInteriorAtCoords` plus kontrolu archetypu.

## Přepínání entity setů

| Nativ | Signatura | Soubor |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Všechny na straně klienta. Názvy setů jsou prosté řetězce patřící k jednomu interiéru (`walls_01`, `furnishings_02`, `cash_set_03`). Názvy se mezi interiéry nesdílejí; stejný název může existovat v několika.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Proč nejdřív kontrolovat `IsInteriorEntitySetActive`: dělá to tvůj kód **idempotentním**. Dvojí aplikace stejného stavu pak nic nemění a hlavně ti umožní rozhodnout, zda je refresh vůbec potřeba.

### Styly jsou obvykle „výlučné skupiny“

„Styl“ interiéru (cihlové nebo hladké stěny, tři balíčky nábytku) je v praxi skupina entity setů, z nichž musí být zapnutý **jeden**. Ostatní vždy vypni:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Vynechání „vypínací“ poloviny je nejčastější příčinou dvou stylů stěn vykreslených přes sebe.

## Odstíny

Některé entity sety přijímají index barvy.

| Nativ | Signatura | Soubor |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Soubor v dokumentaci je pojmenován podle staršího názvu nativu (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Stejný nativ se v databázi nativů objevuje pod názvem `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (databáze nativů); výzkum DisDev IPL ho eviduje jako zavedený v buildu FiveM 877 pod tímto názvem a poznamenává, že dokumentace nativů citizenfx stále uvádí název `_COLOR` (výzkumné poznámky DisDev IPL, §5). **V Lua oba loadery, které jsme četli, volají `SetInteriorEntitySetColor`** a funguje to. Pokud tvůj linter nebo editor zná jen `SetInteriorEntitySetTintIndex`, signatura je stejná.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Co si zapamatovat:

- Index barvy je **index palety specifický pro interiér**, nikoli hodnota RGB. Platný rozsah závisí na interiéru: DisDev IPL ukládá u každého záznamu `max` (3 pro vilu ve Vinewoodu v `data/mp2025_02.json`, 9 pro stěny motorkářské klubovny).
- **Set aktivuj, pak ho obarvi.** Oba loadery, které jsme četli, to dělají v tomto pořadí. Zda se obarvení neaktivního setu udrží, není zdokumentováno (**zatím neověřeno**; výzkum DisDev IPL má u stylů vily poznámku „ověřit ve hře“).
- **Neexistuje nativ, který odstín přečte zpět.** Hodnotu, kterou jsi nastavil, si drž ve vlastní tabulce (výzkumné poznámky DisDev IPL, §5).
- Předání špatného typu je tiché: jeden loader předal boolean tam, kam patří název setu, a odstín se nikdy neaplikoval (výzkumné poznámky DisDev IPL, §2.6 bod 2).

## Kdy je potřeba `RefreshInterior`?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) nemá popis. Co dělá kód, který jsme četli, konzistentně:

- Po **dávce** aktivací, deaktivací a změn barvy ho zavolej **jednou** pro daný interiér.
- Po `SetInteriorRoomTimecycle` ho zavolej také ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) to ukazuje ve svém příkladu).
- Nevolej ho, když se nic nezměnilo. DisDev IPL porovná cílový stav s tím, co je aktivní, a `RefreshInterior` volá, jen pokud se něco změnilo (`client/apply.lua`, `Apply.interior`).
- Nevolej ho každý snímek ani ve smyčce jednotlivých změn.

> **Zatím neověřeno:** přesný mechanismus (co refresh přestavuje) a jeho cena. Jedna výzkumná poznámka DisDev označuje vizuální náklady `RefreshInterior` za nezměřené: odebrání a obnovení velkého setu může způsobit blikání interiéru (dokumentace FiveM, „ověřit ve hře“). Pokud animuješ výzdobu, raději spawnuj malé pohyblivé objekty, než abys přepínal velký entity set.

## Číslované sety: vzor `cash_set_01` až `cash_set_24`

Několik interiérů nabízí rodinu setů lišících se jen číslem. Kanceláře CEO mají `cash_set_01` až `cash_set_24`; rekvizity „swag“ mají tři úrovně naplnění (`swag_art`, `swag_art2`, `swag_art3`). Názvy generuj, nikdy je nepiš ručně:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Zda jsou sety s hotovostí **kumulativní** (set 03 obsahuje sety 01 a 02), nebo je každý samostatná hromada, v našich zdrojích **není potvrzeno** (DisDev IPL modeluje každý jako nezávislou volbu a uvádí, že logika po úrovních vyžaduje potvrzení z herních skriptů: **zatím neověřeno**). Kód výše bere `n <= level` jako „zobraz hromady až do úrovně“, což je volba zobrazení, nikoli tvrzení o hře.

Kde je kumulativní chování **ověřeno**:

- Zásoby v klubovně motorkářů: tři úrovně, kumulativní: úroveň 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, varianta `stash_meth`; dokumentace FiveM, §3).
- Fáze rostlin na konopné farmě: fáze 1, pak 1 a 2, pak 1 až 3 (výzkumné poznámky DisDev IPL, §6.1).
- Laboratoř na kokain: hra zapíná `table_equipment` **a** `table_equipment_upgrade` společně pro vylepšenou laboratoř; jiný loader nahrazuje jedno druhým (výzkumné poznámky DisDev IPL, §6.1).

## Timecycly místností (volitelné)

K obarvení světla jedné místnosti (DisDev IPL to dělá u některých laboratoří):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Všechny tři jsou v nativech. Názvy modifikátorů timecycle ověř v herních datech, než je použiješ (herní data).

## Časté chyby

- **Použití souřadnice na ulici** vedle interiéru: `GetInteriorAtCoords` vrací `0`.
- **Aplikace setů před `IsInteriorReady`.** Oba loadery, které jsme četli, nejdřív počkají na platný, připravený handle; účinek příliš časného volání není zdokumentován (**zatím neověřeno**), proto se na něj nespoléhej.
- **Nevypnutí ostatních členů výlučné skupiny**, což vyvolá dva styly najednou.
- **Ruční psaní 24 názvů setů** a překlep v jednom. Generuj je.
- **Jeden `RefreshInterior` na každý set**: dávkuj, pak refreshni jednou.
- **Opětovné aplikování všeho při každém pohybu** hráče. Aplikuj **rozdíl** a jen když se něco změnilo.
- **Aplikace setů na interiér, který nevlastníš** (vlastní MLO na stejném místě): nejdřív zkontroluj archetyp (stránka 5).
- **Očekávání, že stav přetrvá.** Entity sety jsou runtime stav na klientu. DisDev IPL zapomene, co aplikoval, když hráč odejde, „hra ho může vyložit“, a při návratu aplikuje znovu (`client/apply.lua`, `Apply.forget`). Dělej to také (stránka 6).

## Zdroje

- nativy `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- nativy (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- databáze nativů
- Zdroj DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Návrhové poznámky DisDev IPL, `bob74_ipl` (MIT, jen ke čtení): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
