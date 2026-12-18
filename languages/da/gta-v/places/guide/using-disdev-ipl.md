---
title: "Brug af DisDev IPL"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 7
permalink: "/da/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL er en selvstændig resource (intet framework, ingen afhængighed), der indlæser GTA V- og GTA Online-interiører og kortstater fra et katalog,…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Brug af DisDev IPL

DisDev IPL er en selvstændig resource (intet framework, ingen afhængighed), der indlæser GTA V- og GTA Online-interiører og kortstater fra et katalog, synkroniserer stilvalg fra serveren og udstiller et lille sæt exports. Hvis du helst ikke selv vil skrive indlæsningen, rækkefølgen, konfliktregistreringen og synkroniseringen, som er beskrevet på side 2 til 6, kan du bede den om at gøre arbejdet. Den er MIT-licenseret.

Denne side er en hurtig reference. Den fulde interiørliste og hvert interiørs stilarter og koordinater står i dokumentationen i DisDev IPL-repositoriet.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Den leverer ingen spilfil: hver IPL, hvert interiør og hvert entity set indlæses ved navn fra spillerens eget spil. Den er ikke tilknyttet eller godkendt af Rockstar Games eller Take-Two Interactive.

## Installation

1. Læg mappen `disdev-ipl` i `resources`.
2. Tilføj `ensure disdev-ipl` til `server.cfg`, **efter du har stoppet enhver anden IPL-loader** (side 5).
3. Start serveren. Konsollen udskriver én linje, for eksempel `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Intet andet er nødvendigt. Den valgfrie `config.lua` har de grupper, der skal indlæses (`world`, `online`, `northyankton`, `cayoperico`), valg pr. interiør, en liste over interiører, der aldrig røres, persistens og skilte. En serverkonsolkommando, `ipl`, ændrer stilarter for alle og beholder dem efter en genstart (ACE `command.ipl`).

## Interiør-id'er

Interiører adresseres med et strengid fra kataloget, såsom `executive.office.arcadius` eller `biker.clubhouse.1`. List dem fra kode:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Server-exports

| Export | Returnerer |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, eller `false, reason, detail` |
| `GetStyle(id)` | gældende valg, eller `nil, reason` |
| `ResetStyle(id)` | `true`, eller `false, reason` |
| `SetEnabled(id, state)` | `true`, eller `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, eller `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, eller `false, reason, detail` (en `choices` med værdien nil rydder visningen) |
| `ListInteriors(filter?)` | liste af `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | katalogpost plus nuværende tilstand, eller `nil, reason` |

`choices` accepterer felterne `style`, `tint`, `tints`, `variants`, `options` og `sign` (ethvert andet felt afvises). `options` er `{ name = boolean }` med de indstillingsnavne, der står i interiørets katalogpost (for Arcadius-kontoret: `chairs`, `booze`, `cash_01` til `cash_24`, `swag_art`...). `sign` er almindelig tekst på interiører, der har et skilt. `opts.persist = false` holder en ændring ude af den gemte tilstand.

Årsager returneret ved fejl: `unknown_interior`, `invalid_choice`, `needs_build` (detaljen er den nødvendige build), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Adfærd, du skal kende:

- Hvert kald valideres; et ugyldigt kald ændrer intet.
- Et kald, der foretages, før resourcen er klar, sættes i kø og returnerer `true, 'queued'` (køen er begrænset).
- Det lokale serverevent `disdev-ipl:ready` udløses, når tilstanden er klar, efter hver start af resourcen.
- Et kald, der ikke ændrer noget, ignoreres; rigtige ændringer publiceres højst hvert 250. ms.
- **Hvis en spiller kan udløse et af dine kald** (en knap, en menu), så begræns det på din side, for eksempel ét kald pr. spiller hvert par sekunder. Hver reel ændring når alle spillere.
- En skilttekst er almindelig tekst: `~`, `<` og `>` (spillets formateringskoder) afvises.

## Client-exports

Lokale for spilleren.

| Export | Rolle |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Lokalt eksempel, fjernes, når spilleren forlader interiøret (højst 32 ad gangen) |
| `GetActive(id)` | Gældende valg på denne client, eller `nil, reason` |
| `IsReady(id)` | `true`, når interiøret er indlæst og sat |
| `OnReady(id, cb)` | Kalder `cb(interiorHandle)` én gang, når interiøret er indlæst og sat |
| `GetInteriorAt(coords)` | Katalog-id for det administrerede interiør på disse koordinater, eller `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Enhver IPL i spillet ved navn, med buildtjek, når builden er kendt |
| `ListInteriors(filter?)` / `GetInterior(id)` | Som på serveren, tilgængelighed kontrolleret mod denne clients spil |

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

Det lokale clientevent `disdev-ipl:applied` (`id`, `choices`) udløses ved indgang og efter hver reel ændring, så scripts, der placerer objekter, ikke gør det om for ingenting.

## Hvornår du skal bruge den, og hvornår ikke

Brug den, hvis du har brug for stilsatte, synkroniserede interiører uden at skrive indlæsningslogikken. Skriv din egen, hvis du kun har brug for én IPL på én build og vil have nul ekstra afhængighed: side 2 og 3 er nok. I begge tilfælde skal du køre **én** IPL-loader (side 5).

## Almindelige fejl

- **At køre DisDev IPL sammen med en anden IPL-loader.** Den advarer, men stopper ikke den anden.
- **At kalde `SetStyle` i en løkke** eller fra et event udløst af clienten uden begrænsning på din side.
- **At placere props før `OnReady`** (interiøret er måske ikke indlæst endnu).
- **At antage, at interiøret findes på alle builds.** Tjek `available` / `reason` fra `ListInteriors` eller `GetInterior`.
- **At hardcode id'er fra en anden loader.** Brug katalog-id'erne.

## Kilder

DisDev IPL-kilde: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
