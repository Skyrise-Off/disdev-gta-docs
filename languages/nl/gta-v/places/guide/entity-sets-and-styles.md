---
title: "Entity sets, tinten en stijlen"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 3
permalink: "/nl/gta-v/places/guide/entity-sets-and-styles.html"
description: "Zodra een interieur bestaat, is zijn uiterlijk vooral een lijst entity sets die je aan en uit zet, plus een tint voor sommige ervan. Deze pagina behandelt…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, tinten en stijlen

Zodra een interieur bestaat, is zijn uiterlijk vooral een lijst **entity sets** die je aan en uit zet, plus een **tint** voor sommige ervan. Deze pagina behandelt het vinden van de interieurhandle, het wisselen van sets, het kleuren ervan, wanneer `RefreshInterior` nodig is en het patroon van genummerde sets (`cash_set_01` tot `cash_set_24`).

## De interieurhandle vinden

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Signatuur | Opmerkingen | Bestand |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Gebruik een punt **in** het interieur. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Hetzelfde, maar je geeft de naam van het interieurtype mee. De documentatie merkt op dat `GetInteriorAtCoords` hetzelfde resultaat geeft zonder het type. Gebruik hem alleen om één specifiek archetype op een gedeelde plek aan te wijzen. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` als de entiteit buiten is. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Bescherming tegen verlopen handles. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Het interieur is genoeg geladen om te worden gewijzigd. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Positie en naamhash van het archetype; gebruik het om te controleren welk interieur je hebt gekregen (pagina 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Opmerkingen uit draaiende code:

- In Lua geeft de laatste native twee waarden terug: `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` van DisDev IPL).
- `GetInteriorAtCoords` kan `0` geven terwijl het interieur nog wordt gestreamd. De watcher van DisDev IPL probeert het gewoon om de 250 ms opnieuw zolang de speler in de buurt is, hooguit 20 s, en gaat dan terug naar zijn rusttik (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Kies een coördinaat **midden in een kamer**, niet op een muur of bij de deur. De catalogus van DisDev gebruikt voor elke vermelding "een punt binnen het interieur" (onderzoeksnotities van DisDev IPL, §7).

> **Nog niet geverifieerd:** de nativepagina's hierboven zeggen niets over de betekenis van de string `interiorType`. De documentatie noemt voorbeelden (`"V_Michael"`, `"V_Franklins"`...), maar de code van DisDev IPL vermijdt de native en gebruikt `GetInteriorAtCoords` plus een controle van het archetype.

## Entity sets wisselen

| Native | Signatuur | Bestand |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Allemaal aan de clientkant. Setnamen zijn gewone strings die bij één interieur horen (`walls_01`, `furnishings_02`, `cash_set_03`). Namen worden niet tussen interieurs gedeeld; dezelfde naam kan in meerdere voorkomen.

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

Waarom eerst `IsInteriorEntitySetActive` controleren: het maakt je code **idempotent**. Dezelfde toestand twee keer toepassen kost dan geen wijziging en, belangrijker, laat je beslissen of een refresh uberhaupt nodig is.

### Stijlen zijn meestal "exclusieve groepen"

Een "stijl" van een interieur (bakstenen of gladde muren, drie meubelpakketten) is in de praktijk een groep entity sets waarvan er **één** aan moet staan. Zet de andere altijd uit:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

De "uit"-helft overslaan is de meest voorkomende reden dat twee muurstijlen over elkaar heen worden getekend.

## Tinten

Sommige entity sets accepteren een kleurindex.

| Native | Signatuur | Bestand |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Het documentatiebestand is genoemd naar de oudere nativenaam (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Dezelfde native staat in de nativedatabase onder de naam `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (de nativedatabase); het onderzoek van DisDev IPL noteert dat hij onder die naam in FiveM-build 877 is geïntroduceerd en merkt op dat de nativedocumentatie van citizenfx nog steeds de naam met `_COLOR` vermeldt (onderzoeksnotities van DisDev IPL, §5). **In Lua roepen beide loaders die we lazen `SetInteriorEntitySetColor` aan** en het werkt. Als je linter of editor alleen `SetInteriorEntitySetTintIndex` kent, is de signatuur dezelfde.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Wat je moet onthouden:

- De kleurindex is een **interieurspecifieke paletindex**, geen RGB-waarde. Het geldige bereik hangt van het interieur af: DisDev IPL slaat per vermelding een `max` op (3 voor de Vinewood-villa in `data/mp2025_02.json`, 9 voor de muren van de biker-clubhouse).
- **Activeer de set en kleur hem dan.** Beide loaders die we lazen doen het in die volgorde. Of het kleuren van een inactieve set blijft hangen, is niet gedocumenteerd (**nog niet geverifieerd**; het eigen onderzoek van DisDev IPL markeert "in de game te verifiëren" voor de villastijlen).
- **Er bestaat geen native die de tint terugleest.** Bewaar de waarde die je instelt in je eigen tabel (onderzoeksnotities van DisDev IPL, §5).
- Het verkeerde type meegeven is stil: één loader gaf een boolean mee op de plek van de setnaam, en de tint werd nooit toegepast (onderzoeksnotities van DisDev IPL, §2.6 punt 2).

## Wanneer is `RefreshInterior` nodig?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) heeft geen beschrijving. Wat de code die we lazen consequent doet:

- Roep het na **een reeks** activeringen, deactiveringen en kleurwijzigingen **één keer** aan voor het interieur.
- Roep het ook aan na `SetInteriorRoomTimecycle` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) toont het in zijn voorbeeld).
- Roep het niet aan als er niets is veranderd. DisDev IPL vergelijkt de doeltoestand met wat actief is en roept `RefreshInterior` alleen aan als er iets is veranderd (`client/apply.lua`, `Apply.interior`).
- Roep het niet aan elk frame of in een lus van losse wijzigingen.

> **Nog niet geverifieerd:** het exacte mechanisme (wat de refresh opnieuw opbouwt) en de kosten ervan. Een onderzoeksnotitie van DisDev markeert de visuele kosten van `RefreshInterior` als niet gemeten: het verwijderen en terugzetten van een grote set kan het interieur laten flikkeren (de FiveM-documentatie, "in de game te verifiëren"). Als je een decor animeert, spawn dan liever kleine verplaatsbare objecten in plaats van een grote entity set om te schakelen.

## Genummerde sets: het patroon `cash_set_01` tot `cash_set_24`

Verschillende interieurs bieden een familie sets die alleen door een nummer verschillen. De CEO-kantoren hebben `cash_set_01` tot `cash_set_24`; de "swag"-props komen in drie vulniveaus (`swag_art`, `swag_art2`, `swag_art3`). Genereer de namen, typ ze nooit:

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

Of de cashsets **cumulatief** zijn (set 03 bevat de sets 01 en 02) of elk een aparte stapel, is in onze bronnen **niet bevestigd** (DisDev IPL modelleert elk als een onafhankelijke optie en zegt dat de logica per niveau de gamescripts nodig heeft ter bevestiging: **nog niet geverifieerd**). De code hierboven behandelt `n <= level` als "toon stapels tot niveau", wat een weergavekeuze is en geen bewering over de game.

Waar cumulatief gedrag **wel** is geverifieerd:

- Voorraden in de biker-clubhouse: drie niveaus, cumulatief: niveau 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variant `stash_meth`; de FiveM-documentatie, §3).
- Groeistadia van de planten op de cannabisfarm: stadium 1, dan 1 en 2, dan 1 tot 3 (onderzoeksnotities van DisDev IPL, §6.1).
- Cocaïnelab: de game zet `table_equipment` **en** `table_equipment_upgrade` samen aan voor het geüpgradede lab; een andere loader vervangt de ene door de andere (onderzoeksnotities van DisDev IPL, §6.1).

## Timecycles voor kamers (optioneel)

Om het licht van één kamer te tinten (DisDev IPL doet dat voor sommige labs):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Alle drie staan in de natives. Controleer de namen van timecyclemodifiers in de gamedata voordat je ze gebruikt (de gamedata).

## Veelgemaakte fouten

- **Een coördinaat op straat gebruiken** naast het interieur: `GetInteriorAtCoords` geeft `0`.
- **Sets toepassen vóór `IsInteriorReady`.** Beide loaders die we lazen wachten eerst op een geldige, klare handle; het effect van te vroeg aanroepen is niet gedocumenteerd (**nog niet geverifieerd**), dus reken er niet op.
- **De andere leden van een exclusieve groep niet uitzetten**, waardoor twee stijlen tegelijk verschijnen.
- **24 setnamen met de hand typen** en er één verkeerd spellen. Genereer ze.
- **Eén `RefreshInterior` per set**: bundel en refresh dan één keer.
- **Alles elke keer opnieuw toepassen** als de speler beweegt. Pas het **verschil** toe en alleen als er iets is veranderd.
- **Sets toepassen op een interieur dat niet van jou is** (een eigen MLO op dezelfde plek): controleer eerst het archetype (pagina 5).
- **Verwachten dat de toestand blijft bestaan.** Entity sets zijn runtimetoestand op de client. DisDev IPL vergeet wat het heeft toegepast als de speler weggaat, "the game may unload it", en past het opnieuw toe bij terugkeer (`client/apply.lua`, `Apply.forget`). Doe hetzelfde (pagina 6).

## Bronnen

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- de nativedatabase
- Bron van DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Ontwerpnotities van DisDev IPL, `bob74_ipl` (MIT, alleen gelezen): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
