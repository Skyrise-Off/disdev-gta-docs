---
title: "Usare DisDev IPL"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 7
permalink: "/it/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL è una resource autonoma (nessun framework, nessuna dipendenza) che carica gli interni e gli stati della mappa di GTA V e GTA Online da un…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Usare DisDev IPL

DisDev IPL è una resource autonoma (nessun framework, nessuna dipendenza) che carica gli interni e gli stati della mappa di GTA V e GTA Online da un catalogo, sincronizza dal server le scelte di stile ed espone un piccolo insieme di export. Se preferisci non scrivere da solo il caricamento, l'ordine, il rilevamento dei conflitti e la sincronizzazione descritti nelle pagine da 2 a 6, puoi chiedere a lei di fare il lavoro. Ha licenza MIT.

Questa pagina è un riferimento rapido. L'elenco completo degli interni e gli stili e le coordinate di ciascuno si trovano nella documentazione del repository di DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Non include alcun file del gioco: ogni IPL, interno ed entity set viene caricato per nome dal gioco del giocatore. Non è affiliata né approvata da Rockstar Games o Take-Two Interactive.

## Installazione

1. Metti la cartella `disdev-ipl` in `resources`.
2. Aggiungi `ensure disdev-ipl` a `server.cfg`, **dopo aver fermato qualsiasi altro loader di IPL** (pagina 5).
3. Avvia il server. La console stampa una riga, per esempio `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Non serve altro. Il `config.lua` facoltativo contiene i gruppi da caricare (`world`, `online`, `northyankton`, `cayoperico`), le scelte per ogni interno, un elenco di interni mai toccati, la persistenza e le insegne. Un comando della console del server, `ipl`, cambia gli stili per tutti e li mantiene dopo un riavvio (ACE `command.ipl`).

## Id degli interni

Gli interni sono indirizzati da un id di tipo stringa del catalogo, come `executive.office.arcadius` o `biker.clubhouse.1`. Puoi elencarli da codice:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Export del server

| Export | Restituisce |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, oppure `false, reason, detail` |
| `GetStyle(id)` | le scelte effettive, oppure `nil, reason` |
| `ResetStyle(id)` | `true`, oppure `false, reason` |
| `SetEnabled(id, state)` | `true`, oppure `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, oppure `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, oppure `false, reason, detail` (`choices` nil cancella la vista) |
| `ListInteriors(filter?)` | elenco di `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | voce del catalogo più stato corrente, oppure `nil, reason` |

`choices` accetta i campi `style`, `tint`, `tints`, `variants`, `options` e `sign` (qualsiasi altro campo viene rifiutato). `options` è `{ name = boolean }` con i nomi delle opzioni della voce del catalogo dell'interno (per l'ufficio Arcadius: `chairs`, `booze`, da `cash_01` a `cash_24`, `swag_art`...). `sign` è testo semplice sugli interni che hanno un'insegna. `opts.persist = false` tiene una modifica fuori dallo stato salvato.

Motivi restituiti in caso di errore: `unknown_interior`, `invalid_choice`, `needs_build` (il dettaglio è la build necessaria), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Comportamento da conoscere:

- Ogni chiamata viene validata; una non valida non cambia nulla.
- Una chiamata fatta prima che la resource sia pronta viene messa in coda e restituisce `true, 'queued'` (la coda ha un limite).
- L'evento locale del server `disdev-ipl:ready` scatta quando lo stato è pronto, a ogni avvio della resource.
- Una chiamata che non cambia nulla viene ignorata; le modifiche reali vengono pubblicate al massimo una volta ogni 250 ms.
- **Se un giocatore può attivare una delle tue chiamate** (un pulsante, un menu), limitala dal tuo lato, per esempio una chiamata per giocatore ogni pochi secondi. Ogni modifica reale raggiunge tutti i giocatori.
- Il testo di un'insegna è testo semplice: `~`, `<` e `>` (codici di formattazione del gioco) vengono rifiutati.

## Export del client

Locali al giocatore.

| Export | Ruolo |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Anteprima locale, rimossa quando il giocatore lascia l'interno (al massimo 32 contemporaneamente) |
| `GetActive(id)` | Le scelte effettive su questo client, oppure `nil, reason` |
| `IsReady(id)` | `true` quando l'interno è caricato e impostato |
| `OnReady(id, cb)` | Chiama `cb(interiorHandle)` una volta, quando l'interno è caricato e impostato |
| `GetInteriorAt(coords)` | Id del catalogo dell'interno gestito a queste coordinate, oppure `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Qualsiasi IPL del gioco per nome, con il controllo della build quando la build è nota |
| `ListInteriors(filter?)` / `GetInterior(id)` | Come sul server, con la disponibilità verificata sul gioco di questo client |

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

L'evento locale del client `disdev-ipl:applied` (`id`, `choices`) scatta all'ingresso e dopo ogni modifica reale, così gli script che piazzano oggetti non li rifanno inutilmente.

## Quando usarla e quando no

Usala se ti servono interni con stili e sincronizzati senza scrivere la logica di caricamento. Scrivi la tua se ti serve solo un IPL su una build e vuoi zero dipendenze in più: bastano le pagine 2 e 3. In entrambi i casi, usa **un solo** loader di IPL (pagina 5).

## Errori comuni

- **Usare DisDev IPL insieme a un altro loader di IPL.** Avvisa ma non ferma l'altro.
- **Chiamare `SetStyle` in un ciclo** o da un evento attivato dal client senza alcun limite dal tuo lato.
- **Piazzare prop prima di `OnReady`** (l'interno potrebbe non essere ancora caricato).
- **Supporre che l'interno esista su ogni build.** Controlla `available` / `reason` da `ListInteriors` o `GetInterior`.
- **Scrivere nel codice id di un altro loader.** Usa gli id del catalogo.

## Fonti

Sorgente di DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
