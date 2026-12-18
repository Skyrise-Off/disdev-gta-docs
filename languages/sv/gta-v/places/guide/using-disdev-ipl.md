---
title: "Använda DisDev IPL"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 7
permalink: "/sv/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL är en fristående resource (inget ramverk, inga beroenden) som laddar interiörer och kartlägen från GTA V och GTA Online utifrån en katalog,…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Använda DisDev IPL

DisDev IPL är en fristående resource (inget ramverk, inga beroenden) som laddar interiörer och kartlägen från GTA V och GTA Online utifrån en katalog, synkar stilval från servern och exponerar en liten uppsättning exports. Om du hellre inte vill skriva själv den laddning, ordning, konfliktkontroll och synk som beskrivs på sidorna 2 till 6 kan du be den göra jobbet. Den är MIT-licensierad.

Den här sidan är en snabbreferens. Den fullständiga interiörlistan och varje interiörs stilar och koordinater finns i dokumentationen i DisDev IPL:s repository.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Den levererar ingen spelfil: varje IPL, interiör och entity set laddas med namn från spelarens eget spel. Den är inte knuten till eller godkänd av Rockstar Games eller Take-Two Interactive.

## Installation

1. Lägg mappen `disdev-ipl` i `resources`.
2. Lägg till `ensure disdev-ipl` i `server.cfg`, **efter att du har stoppat alla andra IPL-loaders** (sida 5).
3. Starta servern. Konsolen skriver ut en rad, till exempel `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Inget mer krävs. Den valfria `config.lua` innehåller grupperna som ska laddas (`world`, `online`, `northyankton`, `cayoperico`), val per interiör, en lista över interiörer som aldrig rörs, persistens och skyltar. Ett serverkonsolkommando, `ipl`, ändrar stilar för alla och behåller dem efter en omstart (ACE `command.ipl`).

## Interior id

Interiörer adresseras med ett strängid från katalogen, som `executive.office.arcadius` eller `biker.clubhouse.1`. Lista dem från kod:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exports på servern

| Export | Returnerar |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, eller `false, reason, detail` |
| `GetStyle(id)` | gällande val, eller `nil, reason` |
| `ResetStyle(id)` | `true`, eller `false, reason` |
| `SetEnabled(id, state)` | `true`, eller `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, eller `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, eller `false, reason, detail` (en `choices` som är nil rensar vyn) |
| `ListInteriors(filter?)` | lista med `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | katalogpost plus aktuellt tillstånd, eller `nil, reason` |

`choices` accepterar fälten `style`, `tint`, `tints`, `variants`, `options` och `sign` (alla andra fält nekas). `options` är `{ name = boolean }` med alternativnamnen från interiörens katalogpost (för Arcadius-kontoret: `chairs`, `booze`, `cash_01` till `cash_24`, `swag_art`...). `sign` är vanlig text på interiörer som har en skylt. `opts.persist = false` håller en ändring utanför det sparade tillståndet.

Orsaker som returneras vid fel: `unknown_interior`, `invalid_choice`, `needs_build` (detaljen är bygget som behövs), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Beteende att känna till:

- Varje anrop valideras; ett ogiltigt ändrar ingenting.
- Ett anrop som görs innan resourcen är redo köas och returnerar `true, 'queued'` (kön är begränsad).
- Det lokala serverevent `disdev-ipl:ready` utlöses när tillståndet är redo, efter varje start av resourcen.
- Ett anrop som inte ändrar något ignoreras; verkliga ändringar publiceras högst en gång var 250:e ms.
- **Om en spelare kan utlösa ett av dina anrop** (en knapp, en meny), begränsa det på din sida, till exempel ett anrop per spelare var några sekunder. Varje verklig ändring når alla spelare.
- En skylttext är vanlig text: `~`, `<` och `>` (spelets formateringskoder) nekas.

## Exports på klienten

Lokala för spelaren.

| Export | Roll |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Lokal förhandsvisning, tas bort när spelaren lämnar interiören (högst 32 samtidigt) |
| `GetActive(id)` | Gällande val på den här klienten, eller `nil, reason` |
| `IsReady(id)` | `true` när interiören är laddad och inställd |
| `OnReady(id, cb)` | Anropar `cb(interiorHandle)` en gång, när interiören är laddad och inställd |
| `GetInteriorAt(coords)` | Katalogid för den hanterade interiören vid de här koordinaterna, eller `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Valfri IPL i spelet med namn, med bygg-kontroll när bygget är känt |
| `ListInteriors(filter?)` / `GetInterior(id)` | Som på servern, tillgänglighet kontrollerad mot den här klientens spel |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

Det lokala klientevent `disdev-ipl:applied` (`id`, `choices`) utlöses vid inträde och efter varje verklig ändring, så att skript som placerar objekt inte gör om dem i onödan.

## När du ska använda den, och när inte

Använd den om du behöver stilsatta, synkade interiörer utan att skriva laddningslogiken. Skriv din egen om du bara behöver en IPL på ett bygge och vill ha noll extra beroenden: sidorna 2 och 3 räcker. I båda fallen, kör **en** IPL-loader (sida 5).

## Vanliga misstag

- **Att köra DisDev IPL tillsammans med en annan IPL-loader.** Den varnar men stoppar inte den andra.
- **Att anropa `SetStyle` i en loop** eller från ett event som klienten utlöser utan någon begränsning på din sida.
- **Att placera props före `OnReady`** (interiören kanske inte är laddad än).
- **Att anta att interiören finns på varje bygge.** Kontrollera `available` / `reason` från `ListInteriors` eller `GetInterior`.
- **Att hårdkoda id från en annan loader.** Använd katalogens id.

## Källor

Källkod för DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
