---
title: "Risoluzione dei problemi"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 5
permalink: "/it/gta-v/places/guide/troubleshooting.html"
description: "Quando un interno è nero, vuoto, senza pavimento, sfarfalla o è \"mescolato\", la causa è quasi sempre una di un breve elenco. Questa pagina dà prima la…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Risoluzione dei problemi

Quando un interno è nero, vuoto, senza pavimento, sfarfalla o è "mescolato", la causa è quasi sempre una di un breve elenco. Questa pagina dà prima la tabella dei sintomi, poi i controlli nell'ordine che trova la causa più in fretta.

> Solo le cause che abbiamo verificato nei dati di gioco, nella documentazione di FiveM o nel codice in esecuzione sono dichiarate come fatti. Le cause plausibili ma non confermate dicono **probabile**. Le lacune sono contrassegnate **non ancora verificato**.

## Tabella dei sintomi

| Sintomo | Causa verificata o probabile | Controllo | Soluzione |
|---|---|---|---|
| L'interno è **nero o vuoto**, senza prop | Build del gioco troppo vecchia per quel pacchetto | `GetGameBuildNumber()` del client rispetto alla tabella dei pacchetti (pagina 1) | Alza `sv_enforceGameBuild` almeno alla build del pacchetto, o nascondi l'interno sulle build più vecchie |
| Idem | L'IPL non è mai stato richiesto, o è stato rimosso da un altro script | `IsIplActive(name)` nella console F8 | Richiedilo; scopri chi lo rimuove (vedi "due resource IPL") |
| Idem | L'interno è ancora in streaming | `IsInteriorReady(interior)` è `false` | Aspetta e riprova. DisDev IPL riprova ogni 250 ms fino a 20 s mentre il giocatore è vicino |
| Idem | Hai cercato l'interno alla coordinata sbagliata | `GetInteriorAtCoords` restituisce `0` | Usa un punto al centro di una stanza |
| Idem, solo dopo un **aggiornamento del gioco** | Un interior id scritto nel codice non corrisponde più | Cerca nel tuo codice gli id numerici | Cerca l'id a runtime (causa probabile delle stesse segnalazioni in un altro loader, note di ricerca di DisDev IPL, §2.6 punto 1; probabile, non dimostrata) |
| Prop o arredi **mancanti**, pareti spoglie | Entity set non applicati, o applicati prima che l'interno fosse pronto | `IsInteriorEntitySetActive(interior, set)` | Applica dopo `IsInteriorReady`, poi `RefreshInterior` una volta |
| **Due stili uno sopra l'altro** | Un gruppo esclusivo lasciato a metà attivo | Elenca i set attivi del gruppo | Disattiva gli altri (pagina 3) |
| **Colore sbagliato** o nessuna tinta | Set non attivo al momento della colorazione, tipo sbagliato passato, o indice fuori intervallo | Il nome del set è una stringa; l'indice è nell'intervallo dell'interno | Attiva, poi `SetInteriorEntitySetColor`, poi aggiorna |
| **Buco nella mappa**, pavimento mancante, edifici a metà | Gli IPL di correzione della mappa base non sono caricati, oppure è stato applicato un IPL di "rimozione" senza il suo sostituto | Confronta con l'elenco delle correzioni base di un loader noto (`gtav/base.lua`, il cui commento nel manifest dice "Base IPLs to fix holes") | Carica gli IPL di correzione e di LOD del pacchetto; tieni insieme rimozione e sostituto (pagina 2) |
| **Edificio doppio**, prop duplicati, vecchia facciata attraverso la nuova | Gli IPL dello stato originale sono ancora caricati | `IsIplActive` per ogni IPL del vecchio stato | Rimuovi gli IPL del vecchio stato (pagina 2, "Gli IPL di rimozione") |
| LOD rotti vicino a una villa | L'IPL "generic" della villa è ancora caricato quando sei vicino | Distanza dalla villa | Rimuovilo entro circa 200 m, richiedilo di nuovo oltre (pagina 2) |
| La **facciata sfarfalla** o nasconde l'interno (agenzie di The Contract) | Un modello di facciata copre l'interno e va escluso dal rendering | Sei dentro e la facciata viene ancora disegnata | `EnableExteriorCullModelThisFrame(model)` e `DisableOcclusionThisFrame()` a ogni frame, solo mentre sei dentro (vedi sotto) |
| Sfarfallio dopo aver cambiato stile | **Probabile:** `RefreshInterior` chiamata molte volte, o un vecchio stato ancora caricato | Conta le tue chiamate a `RefreshInterior` | Un refresh per gruppo; rimuovi prima il vecchio IPL |
| **Texture mancanti**, prop bianchi o senza texture | **Non ancora verificato:** non ci sono prove verificate sufficienti per indicare una causa. Le segnalazioni nel tracker di un loader riguardano LOD e texture dopo nuove build (issue 123, 185, 187, 189, 192 di quel progetto, note di ricerca di DisDev IPL, §2.7) | L'IPL `*_lod` / `*_legacy_fixes` del pacchetto è presente? **Probabile** | Carica gli IPL di LOD e di correzione del pacchetto; prova sulla build esatta |
| L'insegna o lo schermo del nome è **vuoto** | Render target non registrato/collegato, filmato non caricato, o il disegno avviene fuori dall'interno | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Segui la ricetta 5 a pagina 4 |
| Archetype **DIFFERENT** nel pannello di debug di DisDev IPL | Un MLO personalizzato è in streaming nello stesso luogo (vedi sotto) | Riga del pannello `archetype <name> - DIFFERENT (custom MLO?)` | Lascia che uno dei due possieda il luogo; DisDev IPL lascia l'interno intatto |
| **Due resource IPL** in esecuzione | Entrambe caricano e stilizzano gli stessi interni e si annullano a vicenda | Console del server, elenco delle resource | Ferma tutte tranne una (vedi sotto) |
| Funziona su Legacy, niente su **Enhanced** | Il contenuto non è nella build Enhanced, o un file si trova in `stream` | Rileva la piattaforma (pagina 1) | Includi i file solo per Enhanced in `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": un MLO personalizzato sopra un interno del gioco

Un pacchetto di mappe può caricare in streaming un proprio interno esattamente dove c'è un interno del gioco. Allora `GetInteriorAtCoords` restituisce **il loro** handle, e applicargli gli entity set del gioco non serve a nulla (o lo rompe).

DisDev IPL controlla l'archetype dell'interno trovato rispetto a quello che si aspetta:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Quando il controllo fallisce, la resource **lascia quell'interno intatto** e restituisce ciò che aveva caricato lì (`client/apply.lua`: `isOurs`, `markConflict`). Se l'archetype di una voce è sconosciuto, il controllo viene saltato, così non c'è mai un falso allarme.

Come vederlo: il pannello di debug di DisDev IPL (disattivato di default; `setr disdev_ipl_debug true` in `server.cfg`, poi il comando `/ipldebug`, che richiede l'ACE `command.ipldebug`) mostra id, archetype, hash, set attivi e build, e aggiunge `DIFFERENT (custom MLO?)` quando l'archetype non è quello atteso.

Per fare lo stesso nel tuo script, annota una volta l'hash dell'archetype dell'interno del gioco (stampa `GetInteriorLocationAndNamehash` al suo interno su un server non modificato) e confrontalo a runtime. Puoi anche saltare un interno per id con `Config.Disabled` in DisDev IPL.

Combinazioni tipiche in cui succede: un MLO di stazione di polizia, concessionaria o ospedale che sostituisce quello del gioco base. Il tracker di un loader contiene molte segnalazioni di questo tipo (note di ricerca di DisDev IPL, §2.7, "Conflits avec des MLO").

## Due resource IPL contemporaneamente

Due resource che richiedono e rimuovono entrambe IPL e cambiano entity set per gli stessi interni si annullano il lavoro a vicenda, in un ordine che dipende dai tempi di avvio: i risultati cambiano da un riavvio all'altro.

- DisDev IPL controlla, all'avvio e quando parte una qualsiasi resource, questi nomi di resource esatti: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, e stampa un avviso `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). **Non** le ferma, e una cartella rinominata non viene rilevata. Solo il nome `bob74_ipl` è stato verificato come resource; gli altri nomi sono ricavati da elenchi della community e vanno ancora ricontrollati (note di ricerca di DisDev IPL, §2.8).
- **Cosa fare:** usa esattamente un loader di IPL. Togli l'altro da `server.cfg` (`ensure`) e riavvia.
- Una resource che **dipende** dall'altro loader (una dell'elenco è descritta come estensione di `bob74_ipl`) non si può semplicemente fermare; leggi prima le sue note.
- Non è un loader di IPL, ma è correlato: qualsiasi script che chiama `RemoveIpl` per nomi che richiedi anche tu.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) ti dice se un'altra resource è in esecuzione (`started`, `starting`).

## Build troppo vecchia

Su un client con una build più vecchia, un interno di un pacchetto più recente può non esistere affatto. DisDev IPL confronta il `minBuild` dell'interno con la build (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) e:

- non fa nulla per quell'interno (nessuno stato caricato a metà, nessun errore Lua);
- lo segnala una sola volta nella console del server: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- lo elenca come non disponibile con il motivo `needs_build` (`ListInteriors` e `GetInterior` lo restituiscono).

Soluzione: imposta `sv_enforceGameBuild <build>` in `server.cfg` (solo all'avvio, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) e riavvia.

## Culling della facciata (agenzie di The Contract e simili)

Quando un modello di facciata copre un interno, dillo al renderer, a ogni frame, mentre il giocatore è dentro:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Esegui questo in un thread che esiste **solo mentre il giocatore è dentro** quell'interno (pagina 4, ricetta 3). DisDev IPL usa a questo scopo un tag `exteriorCull:<model>` per ogni voce del catalogo. Un altro loader esegue lo stesso ciclo con `Wait(0)` per tutto il tempo in cui il giocatore è nel luogo, ed è la parte da evitare.

> **Non ancora verificato:** i nomi dei modelli di facciata per ogni agenzia sono in `data/mpsecurity.json` di DisDev IPL; non li abbiamo elencati qui perché valgono solo per quel DLC.

## Ordine di diagnosi rapida

1. La build è abbastanza alta? (`GetGameBuildNumber()` del client)
2. L'IPL è attivo? (`IsIplActive`)
3. Ottieni un interno? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. È l'interno giusto? (`GetInteriorLocationAndNamehash`, confronta l'hash)
5. I set sono attivi? (`IsInteriorEntitySetActive`)
6. Un'altra resource lo modifica? (elenco delle resource; un solo loader)

## Errori comuni

- **Fare il debug dei set prima di controllare che l'interno sia quello giusto.**
- **Supporre che il problema sia lo stesso su ogni client.** I client Legacy ed Enhanced, e i client su build diverse, possono differire.
- **"Risolvere" un conflitto caricando tutto due volte.** Ferma invece una delle due resource.
- **Silenziare l'errore invece di controllare la build.** Un pacchetto mancante è un fatto di configurazione, non un bug dello script.
- **Lasciare attivo lo strumento di debug** in produzione; quello di DisDev IPL è disattivato di default e non costa nulla quando è spento.

## Fonti

- native `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Sorgente di DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Note di progettazione di DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, sola lettura): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
