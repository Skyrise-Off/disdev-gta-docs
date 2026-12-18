---
title: "Pojmy"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 1
permalink: "/cs/gta-v/places/guide/concepts.html"
description: "V každém vlákně o IPL nebo interiérech narazíš na šest slov: IPL, interiér, entity set, MLO, ytyp a archetyp. Jejich záměna je první příčinou věty „u mě to…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Pojmy

V každém vlákně o IPL nebo interiérech narazíš na šest slov: IPL, interiér, entity set, MLO, ytyp a archetyp. Jejich záměna je první příčinou věty „u mě to funguje, ale u tebe ne“. Tato stránka dává každému slovu jeden přesný význam, ukazuje, jak spolu souvisejí, a končí pravidly buildu hry, která rozhodují, zda interiér vůbec existuje.

> Pouze ověřená fakta. Cokoli, co jsme nemohli potvrdit v herních datech, dokumentaci FiveM nebo běžícím kódu, je označeno **zatím neověřeno**.

## Slovník

| Slovo | Co to je | Jak se toho dotkneš z Lua |
|---|---|---|
| **IPL** | Pojmenovaný soubor mapy, který hra streamuje. Jeho načtení přidá (nebo u „remove“ IPL odebere) obsah mapy: umístění interiéru, fasádu, rekvizity, opravu LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (klient) |
| **Interiér** | Runtime objekt, který hra sestaví z definice interiéru mapy. Odkazuješ se na něj celočíselným **ID interiéru** (handle). `0` znamená „žádný / venku“. | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (klient) |
| **Místnost** | Podčást interiéru (obývák, koupelna). Místnosti mají v rámci jednoho interiéru index a hash názvu. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Pojmenovaná skupina rekvizit, stěn nebo nábytku, která patří k jednomu interiéru a lze ji za běhu zapnout či vypnout (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | Interiér „Map LOcation“: formát souboru interiéru, který má místnosti, portály a vlastní kolize. Interiéry Rockstaru jsou MLO; stejně tak ty, které kupuješ od tvůrců map. | Nevoláš ho; streamuješ ho (složka `stream/` resourcu) |
| **ytyp / archetyp** | Soubor `.ytyp` deklaruje **archetypy**: definice (název, model, příznaky), podle kterých hra staví objekty mapy, včetně MLO. Umístění na mapě (`.ymap` nebo IPL) pak odkazuje na archetyp podle názvu. | `GetInteriorLocationAndNamehash` vrací hash názvu archetypu interiéru |

Příručka k assetům FiveM popisuje stejný vztah ytyp a archetypu ze strany tvůrce map: ytyp se vytvoří v nástroji, přidají se do něj archetypy a umístěné entity si archetyp vybírají podle názvu ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Jak spolu souvisejí

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

Dvojice „název IPL + název archetypu“ výše pochází ze záznamu katalogu DisDev IPL `biker.clubhouse.1` (`mpbiker.json`: `ipls.base` a `archetype`), který byl ověřen ve hře. Data seznamu IPL nesou také název MLO každého umísťovacího IPL (návrhové poznámky DisDev IPL, §1, zdroj D1).

## ID interiéru versus místnost

**ID interiéru** identifikuje celý interiér. **Místnost** existuje jen vzhledem k interiéru:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Upraveno z příkladu u [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) a `GetInteriorRoomName.md`.)

Místnosti jsou důležité pro efekty na úrovni místnosti, například modifikátor timecycle: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` a poté `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Nikdy nezapisuj ID interiéru napevno.** Výzkum DisDev IPL prošel kód nejpoužívanějšího loaderu a našel ID zapsaná jako literály (`interiorId = 246273`). ID závisí na buildu a pořadí načítání a bugtracker loaderu obsahuje hlášení o rozbitých interiérech po nových buildech hry (issues 183 a 186 onoho projektu). Pravděpodobnou příčinou jsou právě tyto literály (návrhové poznámky DisDev IPL, §2.6 bod 1 a §2.7; „pravděpodobné“, nikoli prokázané). ID zjisti za běhu pomocí `GetInteriorAtCoords(x, y, z)` se souřadnicí uvnitř interiéru (viz stránka 3).

## Proč některé interiéry existují bez jakéhokoli IPL

Ne každý interiér se zapíná přes IPL. Ověřeny jsou dva případy:

1. **Interiéry, které jsou součástí základní mapy.** Domovy tří protagonistů, garáž prvního z nich a další nemají žádné IPL k vyžádání. V katalogu DisDev jsou to záznamy s prázdným seznamem IPL (`"ipls": { "base": [], "byStyle": {} }`) a pouze s archetypem (`v_michael`, `v_franklinshouse`, `v_trevors`...) v `data/basegame.json`. Existují, jakmile se svět nastreamuje; entity sety v nich lze přesto přepínat.
2. **Interiéry přidané resourcem s vlastním MLO.** Resource s mapou, který streamuje `.ytyp` a `.ymap`, vytvoří svůj interiér bez jakéhokoli IPL (není v seznamu IPL hry). Co se stane, když takové MLO leží tam, kde by byl herní interiér, viz stránka 5.

A naopak: záznam v katalogu nemusí mít **žádný entity set** a být jen IPL (fasáda, cedule, oprava mapy). Kód DisDev to řeší tak, že v tom případě o handle interiéru nežádá.

> **Zatím neověřeno:** přesné vnitřní pravidlo, které rozhoduje, kdy hra z umístění vytvoří instanci interiéru (vzdálenost, priorita streamování). V našich zdrojích není zdokumentováno; pozorované chování je na stránce 2.

## Požadavky na build: `minBuild`, Legacy a Enhanced

Každé DLC přidává interiéry. Server FiveM volí build hry, na kterém klienti běží, pomocí `sv_enforceGameBuild` a „každý build obsahuje veškerý obsah a změny z předchozích buildů“ ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Interiér zavedený balíčkem proto vyžaduje **alespoň** build tohoto balíčku:

| `sv_enforceGameBuild` | Balíček | Marketingový název |
|---|---|---|
| 1 | base | Základní hra bez jakéhokoli DLC |
| 1604 | mpchristmas2018 | Arena War (a každý dřívější balíček) |
| 2060 | mpsum | Summer Special (včetně kasina a obsahu loupeže kasina) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (v tabulce FiveM bez názvu) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Zdroj: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` uvádí mezi možnými hodnotami FiveM i 3323 a 3788 ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), ale nejsou volbami `sv_enforceGameBuild` v oné tabulce. Hodnota 3717, vídaná v některých výpisech dat a v komentáři manifestu jednoho loaderu, není volbou serveru (návrhové poznámky DisDev IPL, §3).

Jak číst build ve skriptu:

| Strana | Volání | Výsledek |
|---|---|---|
| Klient | `GetGameBuildNumber()` | Běžící build. Porovnávej pomocí `>=`: existují interní buildy vyšší než veřejné (výzkumné poznámky DisDev IPL, §3). |
| Server | `GetGameBuildNumber()` | Vždy `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Čti místo toho convar: `GetConvarInt('sv_enforceGameBuild', 0)`, kde `0` nebo nenastaveno znamená výchozí build FiveM (1604 v `shared/build.lua` DisDev IPL). |

`GetConvarInt` je zdokumentován v [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy versus Enhanced

FiveM pro GTA V Enhanced podporuje jen nejnovější build (v době psaní The Kortz Center Heist); ten se načítá výchozně a `sv_enforceGameBuild 1` načte základní hru bez DLC. Starší buildy v tabulce platí jen pro Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), „Gamebuilds“; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Pro interiéry to znamená: na Enhanced je dostupný každý interiér nejnovějšího buildu a resource může dodat streamované soubory jen pro Enhanced ve složce `stream_enhanced`, která na klientech Enhanced nahrazuje `stream` (`legacy-vs-enhanced.md`, „stream_enhanced Folder“).

**V našich zdrojích není žádný oficiální nativ „je tento klient Enhanced?“.** DisDev IPL to na klientu zjišťuje dotazem, zda je v herních datech model existující jen v balíčku Enhanced:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` je zdokumentován v [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Server nevidí herní soubory klienta, proto předpokládá Legacy a nechá každého klienta přeskočit to, co nemůže zobrazit.

> **Zatím neověřeno:** potvrdit se skutečným klientem Enhanced, že `s95` je na nejnovějším buildu stále nejlepší sonda; DisDev IPL zatím nehlásil žádný interiér jen pro Enhanced (výzkumné poznámky DisDev IPL, §4).

## Časté chyby

- **Považovat „interiér“ a „IPL“ za totéž.** IPL může být jen fasáda nebo oprava; interiér může existovat bez IPL.
- **Zapsat ID interiéru napevno** zkopírované ze seznamu souřadnic nebo jiného skriptu. Zjisti ho za běhu ze souřadnic.
- **Žádat interiér z DLC na buildu, který ho nemá.** Nejprve zkontroluj build. `GetInteriorAtCoords` vrací `0`, když na souřadnicích žádný interiér není ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); před použitím handle vždy testuj na `0`.
- **Volat `GetGameBuildNumber()` na serveru** a usoudit „build 0“.
- **Porovnávat build pomocí `==`.** Použij `>=`.
- **Předpokládat, že vlastní MLO a herní interiér mohou sdílet místo.** Nemohou; viz stránka 5.

## Zdroje

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Zdroj DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) a návrhové poznámky DisDev IPL
