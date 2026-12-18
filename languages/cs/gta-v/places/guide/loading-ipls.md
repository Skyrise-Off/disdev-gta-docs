---
title: "Načítání a odebírání IPL"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 2
permalink: "/cs/gta-v/places/guide/loading-ipls.html"
description: "IPL se načítá podle názvu, z klienta, třemi nativy. Těžké nejsou samotná volání: těžké je vědět, která IPL patří k sobě, která musíš odebrat a jak zabránit…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Načítání a odebírání IPL

IPL se načítá podle názvu, z klienta, třemi nativy. Těžké nejsou samotná volání: těžké je vědět, která IPL patří k sobě, která musíš odebrat a jak zabránit tomu, aby se několik skriptů navzájem rušilo. Tato stránka pokrývá nativy, pořadí, „remove“ IPL, která brání prosvítání starých budov, a co nám říkají vlastní skripty hry.

## Tři nativy

| Nativ | Signatura | Strana | Soubor |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | klient | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | klient | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | klient | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Strana (jen klient) pochází z výzkumné tabulky nativů DisDev IPL, ověřené proti databázi nativů (návrhové poznámky DisDev IPL, §5; databáze nativů). Stránky v `natives-gta` uvádějí jen názvy a jeden příklad, takže níže popsané chování je to, co dělají běžící loadery.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Výše uvedený název IPL je „bohatý“ styl kanceláře Arcadius v `data/mpexecutive.json` DisDev IPL.

Věci, které nativy za tebe **neudělají**:

- Seznam IPL není v dokumentaci: názvy získáš z výpisů dat. DisDev IPL dodává ve svém katalogu 895 adresovatelných názvů IPL (návrhové poznámky DisDev IPL, §7.6).
- IPL existuje, jen když má hra hráče DLC. Na starším buildu žádost nedělá nic užitečného, proto ji podmiň buildem (stránka 1).
- Oba loadery, které jsme četli, volají `RequestIpl` pro každé potřebné IPL při startu klienta a nechají hru streamovat podle vzdálenosti. Komentář DisDev IPL: „requested for every enabled interior at start and after each change (the game streams them by distance)“ (`client/apply.lua`).

## Pořadí a závislosti

Nativy berou jeden název najednou a mezi umístěním interiéru a fasádou nemají zaručené pořadí. Co dělá kód, který jsme četli:

1. **Vyžádat každé IPL požadovaného stavu jedním průchodem** (tabulka názvů), pak nechat hru streamovat. Žádný z loaderů nepotřeboval `Wait` mezi voláními.
2. **Vyžádat stav, pak sáhnout na interiér.** Entity sety a odstíny lze nastavit jen na interiéru, který existuje a je připravený. Před jejich aplikací zkontroluj `IsInteriorReady(interior)` (stránka 3).
3. **Nejprve odebrat, pak vyžádat náhradu**, když se dva stavy vzájemně vylučují (viz níže), aby se staré umístění nikdy nezobrazilo spolu s novým.

> **Zatím neověřeno:** žádný náš zdroj neříká, zda může selhat `RequestIpl` následované ve stejném snímku nativem interiéru. Oba loadery se tomu vyhýbají čekáním na `IsInteriorReady`. Dělej to také.

### Bezstavovost: sleduj, co jsi načetl

`IsIplActive` je levný a běžný pomocník je:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Toto je pomocník loaderu, který používá většina serverů (`lib/common.lua`, funkce `EnableIpl`). DisDev IPL si vede vlastní tabulku toho, co vyžádal, a `RemoveIpl` volá jen pro názvy, které vyžádal, plus explicitní „remove“ seznamy popsané dále. Důvod: pokud si svět dělí dva resourcy, „odeber vše, co vypadá jako moje“ rozbije ten druhý.

> **Zatím neověřeno:** zda jsou opakovaná volání `RequestIpl` pro již načtené IPL neškodná, není zdokumentováno. Vyhýbej se jim.

## Remove IPL: staré budovy, duplicity a díry

Některé aktualizace mapy budovu nahrazují. Nový stav je jedno IPL a starý stav tvoří jiná IPL, která je nutné **odebrat**, jinak vznikne překrývající se geometrie (duplicity), blikání nebo starý interiér prosvítající novým.

Ověřený příklad z katalogu DisDev (`data/basegame.json`, záznam `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Význam: vyžádej umístění „remove“ a odeber dvě IPL staveniště. Větší případ (`data/mp2025_02.json`, záznam `mansions.villa.vinewood`) vyžaduje novou vilu a její LOD a odebírá původní sídlo, původní rekvizity, původní zábradlí, okenice a původní silnice:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Pravidla, která DisDev IPL uplatňuje (`client/apply.lua`, `Apply.iplPlan` a `Apply.syncIpls`):

- IPL požadované jakýmkoli aktivním stavem nikdy neodebere jiný stav (vyhrává požadované);
- IPL uvedené v `remove` se odebere jen po dobu, kdy je jeho interiér aktivní, a při vypnutí interiéru se **vyžádá zpět**;
- IPL ostatních výlučných stavů téhož místa se odeberou, pokud jsou načtená (`exclusiveWith`), takže místo nikdy nemá dva stavy najednou.

### „Generic“ výměna IPL (díry v LOD)

Některé vily mají „generic“ IPL, které je nutné odebrat, dokud je hráč blízko, jinak se LOD rozbijí. Loader ho odebere, když je hráč do 200 m, a nad touto vzdáleností ho vyžádá zpět. Jde o ručně napsané pravidlo (`client/specials.lua`, tag `mansionGenericSwap`; druhý loader má stejné pravidlo v `lib/observers/mansionCullHandler.lua`, s dotazováním každých 1000 ms). Kontroluje se jen v pomalém ticku, ne každý snímek.

## Co dělají vlastní skripty hry

Dekompilované herní skripty čteme jen kvůli faktům (žádný kód se nekopíruje). Ověřená fakta týkající se načítání:

- Herní skripty, které řídí interiéry (například `am_mp_biker_warehouse` pro laboratoře motorkářů), přepínají **entity sety** interiéru a přidávají timecycle místností; fáze rostlin konopí jsou **kumulativní** (fáze 1, pak 1 a 2, pak 1 až 3) (návrhové poznámky DisDev IPL, §6.1, z dokumentace FiveM).
- Hra vykresluje názvy organizací a klubů pomocí scaleform filmů na render targetech (stránka 4), ve skriptech jako `am_mp_property_int` (hlavička `client/signage.lua`).

> **Zatím neověřeno:** která IPL skript freemode při startu relace vyžaduje nebo odebírá a v jakém pořadí. Tento seznam jsme z dekompilovaných skriptů nevytěžili (soubory jsou velmi velké; viz výzkumné poznámky DisDev IPL, §1 „Limite de cette session“). Na tvrzení o něm se nespoléhej, dokud nebude přečteno.

## Časté chyby

- **Dva resourcy načítají stejná IPL** (klasický loader a tvůj vlastní). Perou se: jeden odebírá, co druhý vyžaduje. Provozuj jediný resource s IPL (stránka 5).
- **Odebrání IPL, které jsi nevyžádal**, což rozbije jiný resource nebo opravná IPL samotné mapy.
- **Zapomenutý seznam remove u náhrady**, pak vidíš dvojitou budovu nebo původní fasádu prosvítající novou.
- **Vyžádání IPL na buildu, který ho nemá**, a následné ladění „prázdného“ interiéru (stránka 5).
- **Nevrácení výlučného stavu**: přepnutí stylu kanceláře pouhým vyžádáním nového IPL nechá staré načtené. Nejdřív odeber IPL starého stylu.
- **Načítání všeho pro každého hráče**, včetně vzdálených scén (North Yankton, ostrov Cayo Perico). DisDev IPL je ve výchozím stavu drží vypnuté (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Zdroje

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Návrhové poznámky DisDev IPL
- Zdroj DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, formát katalogu DisDev IPL
- `bob74_ipl` (MIT, jen ke čtení): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- dokumentace FiveM
