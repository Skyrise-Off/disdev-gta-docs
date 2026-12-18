---
title: "Begrepp"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 1
permalink: "/sv/gta-v/places/guide/concepts.html"
description: "Du kommer att möta sex ord i varje tråd om IPL:er eller interiörer: IPL, interiör, entity set, MLO, ytyp och archetype. Att blanda ihop dem är den…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Begrepp

Du kommer att möta sex ord i varje tråd om IPL:er eller interiörer: IPL, interiör, entity set, MLO, ytyp och archetype. Att blanda ihop dem är den vanligaste orsaken till "det fungerar på min server men inte på din". Den här sidan ger varje ord en exakt betydelse, visar hur de hänger ihop och avslutas med reglerna för spelets build som avgör om en interiör alls finns.

> Endast verifierade fakta. Allt vi inte kunnat bekräfta i speldatan, FiveM-dokumentationen eller körande kod markeras **inte verifierat än**.

## Vokabulären

| Ord | Vad det är | Hur du når det från Lua |
|---|---|---|
| **IPL** | En namngiven kartfil som spelet strömmar in. När den laddas läggs kartinnehåll till (eller, för "remove"-IPL:er, tas bort): en interiörplacering, en fasad, props, en LOD-fix. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (klient) |
| **Interiör** | Ett körtidsobjekt som spelet bygger från en definition av en kartinteriör. Du hänvisar till det med ett heltal, **interior id** (ett handtag). `0` betyder "ingen / utomhus". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (klient) |
| **Rum** | En underavdelning av en interiör (vardagsrum, badrum). Rum har ett index och en namnhash inom en interiör. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | En namngiven grupp av props, väggar eller möbler som hör till en interiör och kan slås på eller av under körning (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | "Map LOcation"-interiör: filformatet för en interiör som har rum, portaler och egen kollision. Rockstars interiörer är MLO:er; det är även de du köper av kartskapare. | Du anropar det inte; du streamar det (mappen `stream/` i resourcen) |
| **ytyp / archetype** | En `.ytyp`-fil deklarerar **archetypes**: de definitioner (namn, modell, flaggor) som spelet använder för att bygga kartobjekt, en MLO inkluderad. En kartplacering (`.ymap`, eller en IPL) pekar sedan ut en archetype med namn. | `GetInteriorLocationAndNamehash` returnerar archetype-namnets hash för en interiör |

FiveM:s assetmanual beskriver samma förhållande mellan ytyp och archetype från kartskaparens sida: en ytyp skapas i verktyget, archetypes läggs till i den, och placerade entiteter väljer en archetype med namn ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Hur de hänger ihop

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

Paret "IPL-namn + archetype-namn" ovan kommer från posten `biker.clubhouse.1` i katalogen DisDev IPL (`mpbiker.json`: `ipls.base` och `archetype`), som kontrollerades mot spelet. IPL-listans data innehåller också MLO-namnet för varje placerings-IPL (designanteckningar för DisDev IPL, §1, källa D1).

## Interior id kontra rum

**Interior id** identifierar hela interiören. Ett **rum** finns bara i förhållande till en interiör:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Anpassat från exemplet i [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) och `GetInteriorRoomName.md`.)

Rum spelar roll för effekter på rumsnivå, som en timecycle-modifierare: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` följt av `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Hårdkoda aldrig ett interior id.** Undersökningen för DisDev IPL läste koden i den mest använda loadern och fann id:n skrivna som literaler (`interiorId = 246273`). Id:na beror på bygget och på laddningsordningen, och loaderns ärendehantering har rapporter om trasiga interiörer efter nya spelbyggen (ärende 183 och 186 i det projektet). Den sannolika orsaken är just de literalerna (designanteckningar för DisDev IPL, §2.6 punkt 1 och §2.7; "sannolik", inte bevisad). Slå upp id:t under körning med `GetInteriorAtCoords(x, y, z)` och en koordinat som ligger inne i interiören (se sida 3).

## Varför vissa interiörer finns utan någon IPL

Alla interiörer slås inte på av en IPL. Två fall är verifierade:

1. **Interiörer som ingår i baskartan.** De tre huvudpersonernas hem, den förstes garage och andra har ingen IPL att begära. I DisDev-katalogen är de poster med tom IPL-lista (`"ipls": { "base": [], "byStyle": {} }`) och bara en archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) i `data/basegame.json`. De finns så fort världen strömmas in; entity sets inuti dem kan fortfarande växlas.
2. **Interiörer som läggs till av en egen MLO-resource.** En kartresource som streamar en `.ytyp` och `.ymap` skapar sin interiör utan någon IPL (den finns inte i spelets IPL-lista). Se sida 5 för vad som händer när en sådan MLO står där en spelinteriör skulle vara.

Omvänt kan en katalogpost ha **inget entity set alls** och bara bestå av IPL:er (en fasad, en skylt, en kartfix). DisDev-koden hanterar det genom att inte be om ett interiörhandtag i det fallet.

> **Inte verifierat än:** den exakta interna regeln som avgör när spelet instansierar en interiör från en placering (avstånd, streamingprioritet). Dokumenteras inte i våra källor; observerat beteende finns på sida 2.

## Build-krav: `minBuild`, Legacy och Enhanced

Varje DLC lägger till interiörer. En FiveM-server väljer vilket spelbygge klienterna kör med `sv_enforceGameBuild`, och "every build includes all content and changes from the builds before" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). En interiör som introducerats av ett paket kräver alltså **minst** det paketets build:

| `sv_enforceGameBuild` | Paket | Marknadsföringsnamn |
|---|---|---|
| 1 | base | Basspelet utan någon DLC |
| 1604 | mpchristmas2018 | Arena War (och alla paket före) |
| 2060 | mpsum | Summer Special (inklusive kasino och kasinorånet) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (inget namn i FiveM:s tabell) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Källa: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` listar också 3323 och 3788 bland möjliga FiveM-värden ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)) men de är inte `sv_enforceGameBuild`-val i den tabellen. Värdet 3717, som syns i vissa datadumpar och i en kommentar i en loaders manifest, är inte ett serveralternativ (designanteckningar för DisDev IPL, §3).

Så läser du bygget i ett skript:

| Sida | Anrop | Resultat |
|---|---|---|
| Klient | `GetGameBuildNumber()` | Bygget som körs. Jämför med `>=`: det finns interna byggen som är högre än de publika (undersökningsanteckningar för DisDev IPL, §3). |
| Server | `GetGameBuildNumber()` | Alltid `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Läs convar i stället: `GetConvarInt('sv_enforceGameBuild', 0)`, där `0` eller osatt betyder FiveM:s standardbygge (1604 i DisDev IPL:s `shared/build.lua`). |

`GetConvarInt` finns dokumenterad i [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy kontra Enhanced

FiveM för GTA V Enhanced stöder bara det senaste bygget (The Kortz Center Heist när detta skrevs); det bygget laddas som standard, och `sv_enforceGameBuild 1` laddar basspelet utan DLC. Äldre byggen i tabellen gäller bara Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

För interiörer betyder det: på Enhanced finns varje interiör i det senaste bygget, och en resource kan leverera streamade filer enbart för Enhanced i en mapp `stream_enhanced` som ersätter `stream` hos Enhanced-klienter (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**Det finns ingen officiell native för "är den här klienten Enhanced?" i våra källor.** DisDev IPL känner av det på klienten genom att fråga om en modell som bara finns i Enhanced-paketet finns i speldatan:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` finns dokumenterad i [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Servern kan inte se klienternas spelfiler, så den antar Legacy och låter varje klient hoppa över det den inte kan visa.

> **Inte verifierat än:** bekräfta med en riktig Enhanced-klient att `s95` fortfarande är den bästa sonden i det senaste bygget; DisDev IPL har ännu inte rapporterat någon interiör som bara finns i Enhanced (undersökningsanteckningar för DisDev IPL, §4).

## Vanliga misstag

- **Att behandla "interiör" och "IPL" som samma sak.** En IPL kan vara bara en fasad eller en fix; en interiör kan finnas utan någon IPL.
- **Att hårdkoda ett interior id** kopierat från en koordinatlista eller ett annat skript. Slå upp det från koordinater under körning.
- **Att begära en DLC-interiör på ett bygge som inte har den.** Kontrollera bygget först. `GetInteriorAtCoords` returnerar `0` när det inte finns någon interiör vid koordinaterna ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); testa alltid mot `0` innan du använder handtaget.
- **Att anropa `GetGameBuildNumber()` på servern** och dra slutsatsen "bygge 0".
- **Att jämföra bygget med `==`.** Använd `>=`.
- **Att anta att en egen MLO och spelets interiör kan dela plats.** Det kan de inte; se sida 5.

## Källor

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Källkod för DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) och designanteckningar för DisDev IPL
