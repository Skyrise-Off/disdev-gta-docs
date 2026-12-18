---
title: "Installare una risorsa"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 5
permalink: "/it/fivem/tutorials/resource.html"
description: "Una resource è una cartella con un fxmanifest.lua (vedi Struttura di una resource). Installarne una significa: mettere la cartella nel posto giusto,…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installare una risorsa

Una resource è una cartella con un `fxmanifest.lua` (vedi [Struttura di una resource](../basics/resource-structure.md)). Installarne una significa: mettere la cartella nel posto giusto, avviarla dopo ciò di cui ha bisogno e leggere la console.

## 1. Metti la cartella al suo posto

1. Scarica la resource. Prendi lo zip di una **release** quando l'autore ne pubblica una: il codice sorgente del repository potrebbe richiedere una build (NUI) o essere più recente della documentazione.
2. Estraila. La cartella che contiene `fxmanifest.lua` è la resource; il suo nome è il nome della resource.
3. Rinomina la cartella se serve: `mything-main` deve diventare `mything` quando il README o altre resource si riferiscono a `mything`.
4. Spostala in `resources/`, eventualmente dentro una cartella di categoria tra parentesi quadre:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Attenzione:** Non annidare due volte la cartella (`resources/mything/mything/fxmanifest.lua`): il server in quel caso non vede alcun manifest e la resource non esiste.

## 2. Leggi le dipendenze

Apri `fxmanifest.lua` e il README. Cerca:

- `dependencies { ... }` o `dependency '...'`: resource che devono partire prima (`ox_lib`, `oxmysql`, un framework);
- `'@ox_lib/init.lua'` o `'@oxmysql/lib/MySQL.lua'` negli elenchi degli script: è la stessa cosa;
- un file `.sql` da importare ([Configurare il database](database.md), passaggio 4);
- oggetti da aggiungere al tuo inventario, un `config.lua` da compilare.

## 3. Aggiungila a server.cfg

Aggiungi una riga `ensure` **dopo** le sue dipendenze:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` avvia tutte le resource di una cartella di categoria, in ordine alfabetico. Nomina una per una le resource che dipendono l'una dall'altra quando l'ordine conta.

## 4. Avviala senza un riavvio completo

Nella console del server o nella *Live Console* di txAdmin:

```cfg
refresh
ensure mything
```

`refresh` fa leggere al server i manifest nuovi o modificati; `ensure` avvia la resource, oppure la riavvia se è già in esecuzione (`restart mything` fa lo stesso per una resource in esecuzione, `stop mything` la ferma).

{: .tip }
**Consiglio:** Modificare `fxmanifest.lua`, aggiungere file o asset in streaming richiede `refresh` e poi un riavvio della resource. I giocatori potrebbero dover riconnettersi per vedere i nuovi modelli in streaming.

## 5. Leggi gli errori

- **Console del server** (o txAdmin): errori degli script server, errori SQL, dipendenze mancanti.
- **Console del client**: premi **F8** in gioco per gli errori degli script client e della NUI.
- Gli errori indicano il file e la riga: `@mything/client/main.lua:42: attempt to index a nil value`.

## Risoluzione dei problemi

| Messaggio della console | Significato | Soluzione |
|---|---|---|
| `Couldn't find resource mything` | Nessuna cartella con un `fxmanifest.lua` con quel nome | Controlla il nome e l'annidamento della cartella, poi `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Una dipendenza manca o non è avviata | Installala e avviala prima con `ensure`. |
| `attempt to index a nil value (global 'ESX')` (o `QBCore`, `lib`) | Il framework o ox_lib si è caricato dopo la resource, o non è dichiarato nel suo manifest | Correggi l'ordine di avvio; controlla che la resource sia fatta per il tuo framework. |
| `No such export ... in resource ...` | Nome o versione della resource sbagliati | Installa la versione richiesta dal README. |
| `Table ... doesn't exist` | L'SQL non è stato importato | Importa il `.sql` della resource. |
| La NUI resta vuota | File NUI non compilati o assenti da `files` | Usa lo zip della release, non il sorgente grezzo. |

## Prossimi passi

- [Aggiungi veicoli](vehicles.md), [mappe](maps.md) o [abiti](clothing.md).

<small>Fonti: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Consultato il 2026-12-13.</small>
