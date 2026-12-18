---
title: "Ladda och ta bort IPL"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 2
permalink: "/sv/gta-v/places/guide/loading-ipls.html"
description: "En IPL laddas med namn, från klienten, med tre natives. Det svåra är inte anropen: det är att veta vilka IPL:er som hör ihop, vilka du måste ta bort och hur…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ladda och ta bort IPL

En IPL laddas med namn, från klienten, med tre natives. Det svåra är inte anropen: det är att veta vilka IPL:er som hör ihop, vilka du måste ta bort och hur du hindrar flera skript från att upphäva varandra. Den här sidan går igenom natives, ordning, "remove"-IPL:erna som hindrar gamla byggnader från att synas igenom, och vad spelets egna skript berättar.

## De tre natives

| Native | Signatur | Sida | Fil |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | klient | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | klient | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | klient | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Sidan (endast klient) kommer från undersökningstabellen över natives för DisDev IPL, kontrollerad mot native-databasen (designanteckningar för DisDev IPL, §5; native-databasen). Sidorna i `natives-gta` ger bara namnen och ett exempel, så beteendet nedan är det som körande loaders gör.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

IPL-namnet ovan är den "rika" stilen för Arcadius-kontoret i DisDev IPL:s `data/mpexecutive.json`.

Saker som natives **inte** gör åt dig:

- IPL-listan finns inte i dokumentationen: du får namnen från datadumpar. DisDev IPL levererar 895 adresserbara IPL-namn (designanteckningar för DisDev IPL, §7.6) i sin katalog.
- IPL:en finns bara om spelarens spel har DLC:n. På ett äldre bygge gör begäran ingen nytta, så styr den efter bygget (sida 1).
- Båda loaders vi läste anropar `RequestIpl` för varje behövd IPL när klienten startar, och låter spelet strömma den efter avstånd. Kommentaren i DisDev IPL: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Ordning och beroenden

Natives tar ett namn i taget och har ingen ordningsgaranti mellan interiörplacering och fasad. Det koden vi läste gör:

1. **Begär alla IPL:er för önskat tillstånd i ett svep** (en tabell med namn) och låt sedan spelet strömma. Ingen av loaders behövde någon `Wait` mellan anropen.
2. **Begär ett tillstånd och rör sedan interiören.** Entity sets och nyanser kan bara sättas på en interiör som finns och är redo. Kontrollera `IsInteriorReady(interior)` innan du tillämpar dem (sida 3).
3. **Ta bort först, begär sedan ersättaren** när två tillstånd utesluter varandra (se nedan), så att den gamla placeringen aldrig syns med den nya.

> **Inte verifierat än:** ingen källa vi har säger om `RequestIpl` följt direkt av en interiör-native i samma frame kan misslyckas. Båda loaders undviker det genom att vänta på `IsInteriorReady`. Gör likadant.

### Tillståndslöshet: håll reda på vad du laddade

`IsIplActive` är billig, och den vanliga hjälpfunktionen är:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Detta är hjälpfunktionen i den loader som de flesta servrar använder (`lib/common.lua`, funktionen `EnableIpl`). DisDev IPL för en egen tabell över vad den har begärt och anropar `RemoveIpl` bara för namn den själv begärt, plus de uttryckliga "remove"-listorna som beskrivs härnäst. Anledning: om två resources delar världen bryter "ta bort allt som ser ut som mitt" den andra.

> **Inte verifierat än:** om upprepade `RequestIpl`-anrop för en redan laddad IPL är ofarliga är inte dokumenterat. Undvik dem.

## Remove-IPL:er: gamla byggnader, dubbletter och hål

Vissa kartuppdateringar ersätter en byggnad. Det nya tillståndet är en IPL och det gamla tillståndet är andra IPL:er som måste **tas bort**, annars får du överlappande geometri (dubbletter), flimmer, eller den gamla interiören synlig genom den nya.

Ett verifierat exempel från DisDev-katalogen (`data/basegame.json`, posten `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Betydelse: begär "remove"-placeringen och ta bort de två IPL:erna för byggarbetsplatsen. Ett större exempel (`data/mp2025_02.json`, posten `mansions.villa.vinewood`) begär den nya villan och dess LOD:er, och tar bort det ursprungliga herrgårdshuset, ursprungliga props, ursprungliga räcken, fönsterluckor och ursprungliga vägar:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Reglerna som DisDev IPL tillämpar (`client/apply.lua`, `Apply.iplPlan` och `Apply.syncIpls`):

- en IPL som önskas av något aktivt tillstånd tas aldrig bort av ett annat (önskad vinner);
- en IPL som står i `remove` tas bort bara medan dess interiör är aktiv, och **begärs tillbaka** när interiören stängs av;
- IPL:er för de andra uteslutande tillstånden på samma plats tas bort om de är laddade (`exclusiveWith`), så en plats har aldrig två tillstånd samtidigt.

### Bytet av "generic"-IPL (LOD-hål)

Vissa villor har en "generic"-IPL som måste tas bort medan spelaren är nära, annars går LOD:erna sönder. En loader tar bort den när spelaren är inom 200 m och begär den tillbaka bortom det. Det är en handskriven regel (`client/specials.lua`, taggen `mansionGenericSwap`; den andra loadern har samma regel i `lib/observers/mansionCullHandler.lua`, med avläsning var 1000:e ms). Den kontrolleras bara i en långsam tick, inte varje frame.

## Vad spelets egna skript gör

Vi läste dekompilerade spelskript bara för fakta (ingen kod kopieras). Verifierade fakta som rör laddning:

- Spelskripten som kör interiörer (till exempel `am_mp_biker_warehouse` för motorcykellabb) slår på **entity sets** på interiören och lägger till timecycles för rum; stadierna för cannabisplantorna är **kumulativa** (stadium 1, sedan 1 och 2, sedan 1 till 3) (designanteckningar för DisDev IPL, §6.1, från FiveM-dokumentationen).
- Spelet ritar organisations- och klubbnamnen med scaleform-filmer på render targets (sida 4), i skript som `am_mp_property_int` (rubriken i `client/signage.lua`).

> **Inte verifierat än:** vilka IPL:er freemode-skriptet begär eller tar bort vid sessionsstart, och i vilken ordning. Vi har inte plockat ut den listan ur de dekompilerade skripten (filerna är mycket stora; se undersökningsanteckningar för DisDev IPL, §1 "Limite de cette session"). Lita inte på något påstående om det förrän det är läst.

## Vanliga misstag

- **Två resources som laddar samma IPL:er** (en klassisk loader plus din egen). De slåss: den ena tar bort det den andra begär. Kör en enda IPL-resource (sida 5).
- **Att ta bort en IPL du inte begärde**, vilket bryter en annan resource eller kartans egna fix-IPL:er.
- **Att glömma remove-listan för en ersättare**, och sedan se en dubbel byggnad eller den ursprungliga fasaden genom den nya.
- **Att begära en IPL på ett bygge som saknar den**, och sedan felsöka en "tom" interiör (sida 5).
- **Att inte lämna tillbaka ett uteslutande tillstånd**: att byta kontorsstil genom att bara begära den nya IPL:en lämnar den gamla laddad. Ta bort den gamla stilens IPL först.
- **Att ladda allt för varje spelare**, inklusive avlägsna scener (North Yankton, ön Cayo Perico). DisDev IPL håller dem avstängda som standard (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Källor

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Designanteckningar för DisDev IPL
- Källkod för DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, katalogformatet för DisDev IPL
- `bob74_ipl` (MIT, endast läst): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- FiveM-dokumentationen
