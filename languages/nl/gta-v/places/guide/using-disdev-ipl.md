---
title: "DisDev IPL gebruiken"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 7
permalink: "/nl/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL is een standalone resource (geen framework, geen afhankelijkheid) die interieurs en kaarttoestanden van GTA V en GTA Online uit een catalogus…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# DisDev IPL gebruiken

DisDev IPL is een standalone resource (geen framework, geen afhankelijkheid) die interieurs en kaarttoestanden van GTA V en GTA Online uit een catalogus laadt, stijlkeuzes vanaf de server synchroniseert en een kleine set exports biedt. Als je het laden, de volgorde, de conflictdetectie en de synchronisatie van pagina 2 tot 6 liever niet zelf schrijft, kun je het werk door DisDev IPL laten doen. Het is MIT-gelicenseerd.

Deze pagina is een snelle referentie. De volledige interieurlijst en de stijlen en coördinaten van elk interieur staan in de documentatie van de DisDev IPL-repository.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Het levert geen gamebestand mee: elke IPL, elk interieur en elke entity set wordt op naam uit de eigen game van de speler geladen. Het is niet verbonden aan of goedgekeurd door Rockstar Games of Take-Two Interactive.

## Installeren

1. Zet de map `disdev-ipl` in `resources`.
2. Voeg `ensure disdev-ipl` toe aan `server.cfg`, **nadat je elke andere IPL-loader hebt gestopt** (pagina 5).
3. Start de server. De console print één regel, bijvoorbeeld `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Meer is niet nodig. De optionele `config.lua` bevat de groepen die geladen worden (`world`, `online`, `northyankton`, `cayoperico`), keuzes per interieur, een lijst interieurs die nooit worden aangeraakt, persistentie en borden. Een serverconsolecommando, `ipl`, wijzigt stijlen voor iedereen en bewaart ze na een herstart (ACE `command.ipl`).

## Interieur-id's

Interieurs worden aangesproken met een string-id uit de catalogus, zoals `executive.office.arcadius` of `biker.clubhouse.1`. Lijst ze op vanuit code:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Server-exports

| Export | Geeft terug |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, of `false, reason, detail` |
| `GetStyle(id)` | effectieve keuzes, of `nil, reason` |
| `ResetStyle(id)` | `true`, of `false, reason` |
| `SetEnabled(id, state)` | `true`, of `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, of `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, of `false, reason, detail` (lege `choices` wist de weergave) |
| `ListInteriors(filter?)` | lijst van `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | catalogusvermelding plus huidige toestand, of `nil, reason` |

`choices` accepteert de velden `style`, `tint`, `tints`, `variants`, `options` en `sign` (elk ander veld wordt geweigerd). `options` is `{ name = boolean }` met de optienamen uit de catalogusvermelding van het interieur (voor het Arcadius-kantoor: `chairs`, `booze`, `cash_01` tot `cash_24`, `swag_art`...). `sign` is platte tekst op interieurs die een bord hebben. `opts.persist = false` houdt een wijziging buiten de opgeslagen toestand.

Redenen die bij een mislukking worden teruggegeven: `unknown_interior`, `invalid_choice`, `needs_build` (het detail is de benodigde build), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Gedrag om te kennen:

- Elke aanroep wordt gevalideerd; een ongeldige verandert niets.
- Een aanroep voordat de resource klaar is, komt in een wachtrij en geeft `true, 'queued'` terug (de wachtrij is begrensd).
- Het lokale serverevent `disdev-ipl:ready` gaat af als de toestand klaar is, na elke start van de resource.
- Een aanroep die niets verandert wordt genegeerd; echte wijzigingen worden hooguit om de 250 ms gepubliceerd.
- **Als een speler een van je aanroepen kan activeren** (een knop, een menu), beperk dat dan aan jouw kant, bijvoorbeeld één aanroep per speler om de paar seconden. Elke echte wijziging bereikt elke speler.
- Een bordtekst is platte tekst: `~`, `<` en `>` (opmaakcodes van de game) worden geweigerd.

## Client-exports

Lokaal voor de speler.

| Export | Rol |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Lokale preview, verwijderd als de speler het interieur verlaat (hooguit 32 tegelijk) |
| `GetActive(id)` | Effectieve keuzes op deze client, of `nil, reason` |
| `IsReady(id)` | `true` zodra het interieur is geladen en ingesteld |
| `OnReady(id, cb)` | Roept `cb(interiorHandle)` één keer aan, als het interieur is geladen en ingesteld |
| `GetInteriorAt(coords)` | Catalogus-id van het beheerde interieur op deze coördinaten, of `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Elke IPL van de game op naam, met de buildcontrole als de build bekend is |
| `ListInteriors(filter?)` / `GetInterior(id)` | Zoals op de server, beschikbaarheid gecontroleerd tegen de game van deze client |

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

Het lokale clientevent `disdev-ipl:applied` (`id`, `choices`) gaat af bij het binnenkomen en na elke echte wijziging, zodat scripts die objecten plaatsen die niet voor niets opnieuw doen.

## Wanneer wel, wanneer niet

Gebruik het als je gestileerde, gesynchroniseerde interieurs nodig hebt zonder de laadlogica te schrijven. Schrijf je eigen code als je maar één IPL op één build nodig hebt en geen extra afhankelijkheid wilt: pagina 2 en 3 zijn dan genoeg. Draai in beide gevallen **één** IPL-loader (pagina 5).

## Veelgemaakte fouten

- **DisDev IPL samen met een andere IPL-loader draaien.** Het waarschuwt maar stopt de andere niet.
- **`SetStyle` in een lus aanroepen** of vanuit een door de client geactiveerd event zonder limiet aan jouw kant.
- **Props plaatsen vóór `OnReady`** (het interieur is mogelijk nog niet geladen).
- **Aannemen dat het interieur op elke build bestaat.** Controleer `available` / `reason` uit `ListInteriors` of `GetInterior`.
- **Id's van een andere loader hardcoden.** Gebruik de catalogus-id's.

## Bronnen

Bron van DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
