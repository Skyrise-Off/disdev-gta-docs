---
title: "Indlæs og fjern IPL’er"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 2
permalink: "/da/gta-v/places/guide/loading-ipls.html"
description: "En IPL indlæses ved navn, fra clienten, med tre natives. Det svære er ikke kaldene: det er at vide, hvilke IPL'er der hører sammen, hvilke du skal fjerne,…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Indlæs og fjern IPL’er

En IPL indlæses ved navn, fra clienten, med tre natives. Det svære er ikke kaldene: det er at vide, hvilke IPL'er der hører sammen, hvilke du skal fjerne, og hvordan du forhindrer flere scripts i at ophæve hinandens arbejde. Denne side dækker natives, rækkefølge, "remove"-IPL'erne, der forhindrer gamle bygninger i at skinne igennem, og hvad spillets egne scripts fortæller os.

## De tre natives

| Native | Signatur | Side | Fil |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Siden (kun client) kommer fra DisDev IPL's undersøgelsestabel over natives, kontrolleret mod native-databasen (DisDev IPL-designnoter, §5; native-databasen). Siderne i `natives-gta` giver kun navnene og ét eksempel, så adfærden nedenfor er det, kørende loadere gør.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

IPL-navnet ovenfor er "rich"-stilen for Arcadius-kontoret i DisDev IPL's `data/mpexecutive.json`.

Ting, nativesene **ikke** gør for dig:

- IPL-listen står ikke i dokumentationen: du får navnene fra datadumps. DisDev IPL leverer 895 adresserbare IPL-navne (DisDev IPL-designnoter, §7.6) i sit katalog.
- IPL'en findes kun, hvis spillerens spil har DLC'en. På en ældre build gør anmodningen intet nyttigt, så styr den efter build (side 1).
- Begge loadere, vi læste, kalder `RequestIpl` for hver nødvendig IPL, når clienten starter, og lader spillet streame den efter afstand. DisDev IPL's kommentar: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Rækkefølge og afhængigheder

Nativesene tager ét navn ad gangen og har ingen rækkefølgegaranti mellem interiørplacering og facade. Det, den kode, vi læste, gør:

1. **Anmod om alle IPL'er for den ønskede tilstand i ét gennemløb** (en tabel med navne), og lad derefter spillet streame. Ingen af loaderne havde brug for `Wait` mellem kaldene.
2. **Anmod om en tilstand, og rør derefter ved interiøret.** Entity sets og farvetoner kan kun sættes på et interiør, der findes og er klart. Tjek `IsInteriorReady(interior)`, før du anvender dem (side 3).
3. **Fjern først, anmod derefter om erstatningen**, når to tilstande udelukker hinanden (se nedenfor), så den gamle placering aldrig er synlig sammen med den nye.

> **Endnu ikke verificeret:** ingen kilde, vi har, siger, om `RequestIpl` efterfulgt umiddelbart af en interiør-native i samme frame kan fejle. Begge loadere undgår det ved at vente på `IsInteriorReady`. Gør det samme.

### Statsløshed: hold styr på, hvad du indlæste

`IsIplActive` er billig, og den almindelige hjælper er:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Det er hjælperen i den loader, de fleste servere bruger (`lib/common.lua`, funktionen `EnableIpl`). DisDev IPL fører sin egen tabel over, hvad den har anmodet om, og kalder kun `RemoveIpl` for navne, den selv har anmodet om, plus de eksplicitte "remove"-lister, der beskrives herefter. Grunden: hvis to resources deler verdenen, ødelægger "fjern alt, der ligner mit" den anden.

> **Endnu ikke verificeret:** om gentagne `RequestIpl`-kald for en allerede indlæst IPL er harmløse, er ikke dokumenteret. Undgå dem.

## Remove-IPL'er: gamle bygninger, dubletter og huller

Nogle kortopdateringer erstatter en bygning. Den nye tilstand er én IPL, og den gamle tilstand er andre IPL'er, der skal **fjernes**, ellers får du overlappende geometri (dubletter), flimmer eller det gamle interiør synligt gennem det nye.

Et verificeret eksempel fra DisDev-kataloget (`data/basegame.json`, posten `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Betydning: anmod om "remove"-placeringen og fjern de to IPL'er fra byggepladsen. Et større eksempel (`data/mp2025_02.json`, posten `mansions.villa.vinewood`) anmoder om den nye villa og dens LOD'er og fjerner det oprindelige palæ, de oprindelige props, de oprindelige rækværker, skodder og de oprindelige veje:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

De regler, DisDev IPL anvender (`client/apply.lua`, `Apply.iplPlan` og `Apply.syncIpls`):

- en IPL, som en aktiv tilstand ønsker, fjernes aldrig af en anden (ønsket vinder);
- en IPL på listen `remove` fjernes kun, mens dens interiør er aktivt, og **anmodes om igen**, når interiøret slås fra;
- IPL'er for de andre udelukkende tilstande på samme sted fjernes, hvis de er indlæst (`exclusiveWith`), så et sted aldrig har to tilstande på én gang.

### "Generic"-IPL-skiftet (LOD-huller)

Nogle villaer har en "generic"-IPL, der skal fjernes, mens spilleren er tæt på, ellers går LOD'erne i stykker. En loader fjerner den, når spilleren er inden for 200 m, og anmoder om den igen længere væk. Det er en håndskrevet regel (`client/specials.lua`, tagget `mansionGenericSwap`; den anden loader har samme regel i `lib/observers/mansionCullHandler.lua`, med polling hvert 1000 ms). Den tjekkes kun på et langsomt tick, ikke hver frame.

## Hvad spillets egne scripts gør

Vi læste dekompilerede spilscripts kun for fakta (ingen kode er kopieret). Verificerede fakta, der har betydning for indlæsning:

- De spilscripts, der kører interiører (for eksempel `am_mp_biker_warehouse` til rockerlaboratorier), slår **entity sets** til på interiøret og tilføjer rum-timecycles; cannabisplanternes stadier er **kumulative** (stadie 1, derefter 1 og 2, derefter 1 til 3) (DisDev IPL-designnoter, §6.1, fra FiveM-dokumentationen).
- Spillet tegner organisations- og klubnavnene med scaleform-film på render targets (side 4), i scripts som `am_mp_property_int` (headeren i `client/signage.lua`).

> **Endnu ikke verificeret:** hvilke IPL'er freemode-scriptet anmoder om eller fjerner ved sessionens start, og i hvilken rækkefølge. Vi har ikke udtrukket den liste fra de dekompilerede scripts (filerne er meget store; se DisDev IPL-undersøgelsesnoter, §1 "Limite de cette session"). Stol ikke på en påstand om det, før det er læst.

## Almindelige fejl

- **To resources, der indlæser de samme IPL'er** (en klassisk loader plus din egen). De kæmper: den ene fjerner, hvad den anden anmoder om. Kør én IPL-resource (side 5).
- **At fjerne en IPL, du ikke selv anmodede om**, hvilket ødelægger en anden resource eller kortets egne rettelses-IPL'er.
- **At glemme fjernelseslisten for en erstatning**, og så se en dobbelt bygning eller den oprindelige facade igennem den nye.
- **At anmode om en IPL på en build, der mangler den**, og så fejlfinde et "tomt" interiør (side 5).
- **Ikke at give en udelukkende tilstand tilbage**: at skifte en kontorstil ved kun at anmode om den nye IPL lader den gamle forblive indlæst. Fjern den gamle stils IPL først.
- **At indlæse alt for alle spillere**, også fjerne scener (North Yankton, øen Cayo Perico). DisDev IPL holder dem slået fra som standard (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Kilder

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- DisDev IPL-designnoter
- DisDev IPL-kilde: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, DisDev IPL's kataloformat
- `bob74_ipl` (MIT, kun læst): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- FiveM-dokumentationen
