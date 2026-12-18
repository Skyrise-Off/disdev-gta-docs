---
title: "Entity sets, nuancer og stilarter"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 3
permalink: "/da/gta-v/places/guide/entity-sets-and-styles.html"
description: "Når et interiør findes, er dets udseende for det meste en liste af entity sets, som du slår til og fra, plus en farvetone (tint) til nogle af dem. Denne…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, nuancer og stilarter

Når et interiør findes, er dets udseende for det meste en liste af **entity sets**, som du slår til og fra, plus en **farvetone** (tint) til nogle af dem. Denne side dækker, hvordan du finder interiørets handle, skifter sets, farver dem, hvornår `RefreshInterior` er nødvendig, og mønsteret med nummererede sets (`cash_set_01` til `cash_set_24`).

## Find interiørets handle

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Signatur | Noter | Fil |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Brug et punkt **inde i** interiøret. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Samme, men du angiver interiørtypens navn. Dokumentationen noterer, at `GetInteriorAtCoords` giver samme resultat uden typen. Brug den kun til at ramme én bestemt archetype på et delt sted. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0`, når entiteten er udenfor. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Værn mod forældede handles. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Interiøret er indlæst nok til at kunne ændres. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Position og archetype-navnehash; brug den til at tjekke, hvilket interiør du fik (side 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Noter fra kørende kode:

- I Lua returnerer den sidste native to værdier: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- `GetInteriorAtCoords` kan returnere `0`, mens interiøret stadig streames. DisDev IPL's watcher prøver simpelthen igen hvert 250. ms, mens spilleren er i nærheden, i højst 20 s, og går derefter tilbage til sit hviletick (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Vælg en koordinat **midt i et rum**, ikke på en væg eller ved døren. DisDevs katalog bruger "et punkt inde i interiøret" for hver post (DisDev IPL-undersøgelsesnoter, §7).

> **Endnu ikke verificeret:** native-siderne ovenfor siger intet om semantikken i strengen `interiorType`. Dokumentationskommentaren nævner eksempler (`"V_Michael"`, `"V_Franklins"`...), men DisDev IPL-koden undgår den native og bruger `GetInteriorAtCoords` plus et archetype-tjek.

## Skift entity sets

| Native | Signatur | Fil |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Alle på client-siden. Set-navne er almindelige strenge, der hører til ét interiør (`walls_01`, `furnishings_02`, `cash_set_03`). Navne deles ikke mellem interiører; samme navn kan findes i flere.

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

Hvorfor tjekke `IsInteriorEntitySetActive` først: det gør din kode **idempotent**. Hvis den samme tilstand anvendes to gange, koster det ingen ændring og, endnu vigtigere, lader dig afgøre, om en opdatering overhovedet er nødvendig.

### Stilarter er som regel "udelukkende grupper"

En "stil" for et interiør (mursten eller glatte vægge, tre møbelpakker) er i praksis en gruppe entity sets, hvoraf **ét** skal være slået til. Slå altid de andre fra:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

At springe "fra"-halvdelen over er den almindeligste grund til, at to vægstilarter tegnes oven på hinanden.

## Farvetoner

Nogle entity sets accepterer et farveindeks.

| Native | Signatur | Fil |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Dokumentationsfilen er opkaldt efter det ældre native-navn (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Den samme native optræder i native-databasen under navnet `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (native-databasen); DisDev IPL-undersøgelsen registrerer, at den blev indført i FiveM build 877 under det navn, og noterer, at citizenfx' native-dokumentation stadig opfører `_COLOR`-navnet (DisDev IPL-undersøgelsesnoter, §5). **I Lua kalder begge loadere, vi læste, `SetInteriorEntitySetColor`**, og det virker. Hvis din linter eller editor kun kender `SetInteriorEntitySetTintIndex`, er signaturen den samme.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Det, du skal huske:

- Farveindekset er et **paletteindeks specifikt for interiøret**, ikke en RGB-værdi. Det gyldige interval afhænger af interiøret: DisDev IPL gemmer et `max` for hver post (3 for Vinewood-villaen i `data/mp2025_02.json`, 9 for rockerklubhusets vægge).
- **Aktivér sættet, og farv det derefter.** Begge loadere, vi læste, gør det i den rækkefølge. Om en farvning af et inaktivt set bliver hængende, er ikke dokumenteret (**endnu ikke verificeret**; DisDev IPL's egen undersøgelse markerer "to verify in game" for villaens stilarter).
- **Der er ingen native, der læser farvetonen tilbage.** Gem den værdi, du satte, i din egen tabel (DisDev IPL-undersøgelsesnoter, §5).
- At give en forkert type fejler lydløst: én loader gav en boolean, hvor set-navnet skulle stå, og farvetonen blev aldrig anvendt (DisDev IPL-undersøgelsesnoter, §2.6 punkt 2).

## Hvornår er `RefreshInterior` nødvendig?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) har ingen beskrivelse. Det, den kode, vi læste, konsekvent gør:

- Efter **en række** aktiveringer, deaktiveringer og farveændringer kaldes den **én gang** for interiøret.
- Efter `SetInteriorRoomTimecycle` kaldes den også ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) viser det i sit eksempel).
- Kald den ikke, når intet er ændret. DisDev IPL sammenligner måltilstanden med det, der er aktivt, og kalder kun `RefreshInterior`, hvis noget er ændret (`client/apply.lua`, `Apply.interior`).
- Kald den ikke hver frame eller i en løkke af enkeltændringer.

> **Endnu ikke verificeret:** den præcise mekanisme (hvad opdateringen genopbygger) og dens omkostning. En DisDev-undersøgelsesnote markerer den visuelle omkostning ved `RefreshInterior` som ikke målt: at fjerne og gendanne et stort set kan få interiøret til at flimre (FiveM-dokumentationen, "to verify in game"). Hvis du animerer en dekoration, så foretræk at spawne små bevægelige objekter frem for at skifte et stort entity set.

## Nummererede sets: mønsteret `cash_set_01` til `cash_set_24`

Flere interiører har en familie af sets, der kun adskiller sig ved et tal. CEO-kontorerne har `cash_set_01` til `cash_set_24`; "swag"-props findes i tre fyldningsniveauer (`swag_art`, `swag_art2`, `swag_art3`). Generér navnene, skriv dem aldrig i hånden:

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

Om kontantsets er **kumulative** (set 03 indeholder set 01 og 02) eller hver er en separat stak, er **ikke bekræftet** i vores kilder (DisDev IPL modellerer hvert som en uafhængig mulighed og siger, at logikken pr. niveau kræver spilscripts for at blive bekræftet: **endnu ikke verificeret**). Koden ovenfor behandler `n <= level` som "vis stakke op til niveau", hvilket er et visningsvalg og ikke en påstand om spillet.

Hvor kumulativ adfærd **er** verificeret:

- Rockerklubhusets depoter: tre niveauer, kumulative: niveau 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variant `stash_meth`; FiveM-dokumentationen, §3).
- Cannabisfarmens plantestadier: stadie 1, derefter 1 og 2, derefter 1 til 3 (DisDev IPL-undersøgelsesnoter, §6.1).
- Kokainlaboratorium: spillet slår `table_equipment` **og** `table_equipment_upgrade` til sammen for det opgraderede laboratorium; en anden loader erstatter det ene med det andet (DisDev IPL-undersøgelsesnoter, §6.1).

## Rum-timecycles (valgfrit)

For at farve lyset i ét rum (DisDev IPL gør det for nogle laboratorier):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Alle tre findes i natives. Tjek navnene på timecycle-modifiers i spildataene, før du bruger dem (spildataene).

## Almindelige fejl

- **At bruge en koordinat på gaden** ved siden af interiøret: `GetInteriorAtCoords` returnerer `0`.
- **At anvende sets før `IsInteriorReady`.** Begge loadere, vi læste, venter først på et gyldigt, klart handle; effekten af at kalde for tidligt er ikke dokumenteret (**endnu ikke verificeret**), så stol ikke på den.
- **Ikke at slå de andre medlemmer af en udelukkende gruppe fra**, så to stilarter vises på én gang.
- **At skrive 24 set-navne i hånden** og stave et forkert. Generér dem.
- **Ét `RefreshInterior` pr. set**: saml, og opdater derefter én gang.
- **At anvende alt igen hver gang** spilleren bevæger sig. Anvend **forskellen**, og kun når noget er ændret.
- **At anvende sets på et interiør, du ikke ejer** (en brugerdefineret MLO samme sted): tjek archetype først (side 5).
- **At forvente, at tilstanden består.** Entity sets er runtime-tilstand på clienten. DisDev IPL glemmer, hvad den har anvendt, når spilleren forlader stedet, "the game may unload it", og anvender igen ved tilbagekomst (`client/apply.lua`, `Apply.forget`). Gør det samme (side 6).

## Kilder

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- native-databasen
- DisDev IPL-kilde: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- DisDev IPL-designnoter, `bob74_ipl` (MIT, kun læst): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
