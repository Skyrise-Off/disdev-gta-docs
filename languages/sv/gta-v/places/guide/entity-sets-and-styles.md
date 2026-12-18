---
title: "Entity sets, nyanser och stilar"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 3
permalink: "/sv/gta-v/places/guide/entity-sets-and-styles.html"
description: "När en interiör väl finns är dess utseende mest en lista med entity sets som du slår på och av, plus en nyans för vissa av dem. Den här sidan går igenom hur…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, nyanser och stilar

När en interiör väl finns är dess utseende mest en lista med **entity sets** som du slår på och av, plus en **nyans** för vissa av dem. Den här sidan går igenom hur du hittar interiörens handtag, byter set, färgar dem, när `RefreshInterior` behövs och mönstret med numrerade set (`cash_set_01` till `cash_set_24`).

## Hitta interiörens handtag

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Signatur | Anmärkningar | Fil |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Använd en punkt **inne i** interiören. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Samma, men du anger interiörens typnamn. Dokumentationen noterar att `GetInteriorAtCoords` ger samma resultat utan typen. Använd den bara för att rikta in dig på en särskild archetype på en delad plats. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` när entiteten är utomhus. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Skydd mot inaktuella handtag. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Interiören är tillräckligt laddad för att ändras. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Position och archetype-namnets hash; använd den för att kontrollera vilken interiör du fick (sida 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Anmärkningar från körande kod:

- I Lua returnerar den sista native två värden: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- `GetInteriorAtCoords` kan returnera `0` medan interiören fortfarande strömmas in. Bevakaren i DisDev IPL försöker helt enkelt igen var 250:e ms medan spelaren är nära, i högst 20 s, och går sedan tillbaka till sin vilotick (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Välj en koordinat **mitt i ett rum**, inte på en vägg eller vid dörren. DisDevs katalog använder "en punkt inne i interiören" för varje post (undersökningsanteckningar för DisDev IPL, §7).

> **Inte verifierat än:** native-sidorna ovan säger ingenting om semantiken för strängen `interiorType`. Dokumentationskommentaren listar exempel (`"V_Michael"`, `"V_Franklins"`...) men koden i DisDev IPL undviker den native och använder `GetInteriorAtCoords` plus en kontroll av archetype.

## Byt entity sets

| Native | Signatur | Fil |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Alla på klientsidan. Setnamn är vanliga strängar som hör till en interiör (`walls_01`, `furnishings_02`, `cash_set_03`). Namn delas inte mellan interiörer; samma namn kan finnas i flera.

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

Varför du kontrollerar `IsInteriorEntitySetActive` först: det gör din kod **idempotent**. Att tillämpa samma tillstånd två gånger kostar då ingen ändring och, viktigare, låter dig avgöra om en refresh över huvud taget behövs.

### Stilar är oftast "uteslutande grupper"

En "stil" för en interiör (tegel- eller släta väggar, tre möbelpaket) är i praktiken en grupp entity sets där **ett** måste vara på. Stäng alltid av de andra:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Att hoppa över "av"-halvan är den vanligaste orsaken till att två väggstilar ritas ovanpå varandra.

## Nyanser

Vissa entity sets tar emot ett färgindex.

| Native | Signatur | Fil |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Dokumentationsfilen är uppkallad efter det äldre native-namnet (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Samma native finns i native-databasen under namnet `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (native-databasen); undersökningen för DisDev IPL noterar att den introducerades i FiveM build 877 under det namnet, och att citizenfx native-dokumentation fortfarande listar namnet `_COLOR` (undersökningsanteckningar för DisDev IPL, §5). **I Lua anropar båda loaders vi läste `SetInteriorEntitySetColor`** och det fungerar. Om din linter eller editor bara känner till `SetInteriorEntitySetTintIndex` är signaturen densamma.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Att komma ihåg:

- Färgindexet är ett **interiörspecifikt palettindex**, inte ett RGB-värde. Det giltiga intervallet beror på interiören: DisDev IPL lagrar ett `max` per post (3 för Vinewood-villan i `data/mp2025_02.json`, 9 för väggarna i motorcykelklubbens klubbhus).
- **Aktivera setet och färga det sedan.** Båda loaders vi läste gör i den ordningen. Om färgning av ett inaktivt set består är inte dokumenterat (**inte verifierat än**; DisDev IPL:s egen undersökning markerar "att verifiera i spelet" för villans stilar).
- **Det finns ingen native som läser tillbaka nyansen.** Spara värdet du satte i din egen tabell (undersökningsanteckningar för DisDev IPL, §5).
- Att skicka fel typ ger inget felmeddelande: en loader skickade en boolean där setnamnet ska stå, och nyansen tillämpades aldrig (undersökningsanteckningar för DisDev IPL, §2.6 punkt 2).

## När behövs `RefreshInterior`?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) har ingen beskrivning. Det koden vi läste konsekvent gör:

- Efter **en omgång** aktiveringar, avaktiveringar och färgändringar anropar du den **en gång** för interiören.
- Efter `SetInteriorRoomTimecycle` anropar du den också ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) visar det i sitt exempel).
- Anropa den inte när inget har ändrats. DisDev IPL jämför måltillståndet med det som är aktivt och anropar `RefreshInterior` bara om något har ändrats (`client/apply.lua`, `Apply.interior`).
- Anropa den inte varje frame eller i en loop av enstaka ändringar.

> **Inte verifierat än:** den exakta mekanismen (vad refresh bygger om) och dess kostnad. En undersökningsanteckning för DisDev markerar den visuella kostnaden för `RefreshInterior` som omätt: att ta bort och återställa ett stort set kan få interiören att flimra (FiveM-dokumentationen, "att verifiera i spelet"). Om du animerar en dekor, föredra att spawna små flyttbara objekt i stället för att växla ett stort entity set.

## Numrerade set: mönstret `cash_set_01` till `cash_set_24`

Flera interiörer har en familj av set som bara skiljer sig åt med ett nummer. CEO-kontoren har `cash_set_01` till `cash_set_24`; "swag"-props finns i tre fyllnadsnivåer (`swag_art`, `swag_art2`, `swag_art3`). Generera namnen, skriv dem aldrig för hand:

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

Om cash-seten är **kumulativa** (set 03 innehåller set 01 och 02) eller var och en en separat hög är **inte bekräftat** i våra källor (DisDev IPL modellerar var och en som ett oberoende alternativ och säger att logiken per nivå behöver spelskripten för att bekräftas: **inte verifierat än**). Koden ovan behandlar `n <= level` som "visa högar upp till nivån", vilket är ett visningsval, inte ett påstående om spelet.

Där kumulativt beteende **är** verifierat:

- Förråd i motorcykelklubbens klubbhus: tre nivåer, kumulativa: nivå 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, varianten `stash_meth`; FiveM-dokumentationen, §3).
- Växtstadier i cannabisodlingen: stadium 1, sedan 1 och 2, sedan 1 till 3 (undersökningsanteckningar för DisDev IPL, §6.1).
- Kokainlabb: spelet slår på `table_equipment` **och** `table_equipment_upgrade` tillsammans för det uppgraderade labbet; en annan loader ersätter det ena med det andra (undersökningsanteckningar för DisDev IPL, §6.1).

## Timecycles för rum (valfritt)

För att färga ljuset i ett rum (DisDev IPL gör det för vissa labb):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Alla tre finns i natives. Kontrollera namnen på timecycle-modifierare i speldatan innan du använder dem (speldatan).

## Vanliga misstag

- **Att använda en koordinat på gatan** bredvid interiören: `GetInteriorAtCoords` returnerar `0`.
- **Att tillämpa set före `IsInteriorReady`.** Båda loaders vi läste väntar först på ett giltigt, redo handtag; effekten av att anropa för tidigt är inte dokumenterad (**inte verifierat än**), så lita inte på den.
- **Att inte stänga av de andra medlemmarna i en uteslutande grupp**, vilket ger två stilar samtidigt.
- **Att skriva 24 setnamn för hand** och stava fel på ett. Generera dem.
- **Ett `RefreshInterior` per set**: samla ihop och uppdatera sedan en gång.
- **Att tillämpa allt på nytt varje gång** spelaren rör sig. Tillämpa **skillnaden** och bara när något har ändrats.
- **Att tillämpa set på en interiör du inte äger** (en egen MLO på samma plats): kontrollera archetype först (sida 5).
- **Att förvänta sig att tillståndet består.** Entity sets är körtidstillstånd på klienten. DisDev IPL glömmer vad den tillämpade när spelaren lämnar, "spelet kan avlasta den", och tillämpar igen vid återkomst (`client/apply.lua`, `Apply.forget`). Gör likadant (sida 6).

## Källor

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- native-databasen
- Källkod för DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Designanteckningar för DisDev IPL, `bob74_ipl` (MIT, endast läst): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
