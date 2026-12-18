---
title: "Prestazioni e buone pratiche"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 6
permalink: "/it/gta-v/places/guide/performance.html"
description: "Uno script per interni dovrebbe costare nulla quando nessuno è vicino a un interno, poco quando qualcuno lo è, e lasciare il mondo com'era quando si ferma.…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Prestazioni e buone pratiche

Uno script per interni dovrebbe costare nulla quando nessuno è vicino a un interno, poco quando qualcuno lo è, e lasciare il mondo com'era quando si ferma. Questa pagina elenca le regole, ciascuna con lo schema di codice che la rispetta.

> I numeri qui sotto vengono dagli obiettivi di progetto di DisDev IPL e da un benchmark offline del tick del suo watcher, non da una misura pubblicata in gioco. Le cifre di `resmon` in gioco sono ancora da rilevare (**non ancora verificato**, elencato nelle note di progettazione di DisDev IPL). Usa `resmon` sul tuo server per confermare.

## Le regole

### 1. Costo zero a riposo

Lo stato predefinito di uno script per interni è dormire. Un ciclo che si sveglia a ogni frame per chiedere "sono vicino a qualcosa?" è la causa abituale di una resource costosa.

- **Niente `Wait(0)` a meno che in quel frame non venga disegnato qualcosa.** Disegnare un'insegna, escludere una facciata e simili native a ogni frame sono legittimi; i controlli di posizione no.
- **Dormi a lungo quando sei lontano.** DisDev IPL dorme 1500 ms quando nessun interno si trova nelle 9 celle della griglia (256 m ciascuna) attorno al giocatore, e legge solo quelle celle (`client/watcher.lua`). Un benchmark offline di quel tick ha misurato circa 0,006 ms per tick, cioè circa 0,00 ms in `resmon` (`AUDIT-PERF.md`).
- **Dormi meno solo mentre qualcosa si sta caricando**: 250 ms vicino a un interno che il gioco non ha finito di caricare, per al massimo 20 s, poi di nuovo a riposo.
- **Nessun ciclo se non c'è nulla di configurato.** Il thread delle insegne parte solo se è impostato un testo di insegna; il thread di culling esiste solo per le voci che ne hanno bisogno.

### 2. Lavoro a ogni frame solo quando si è dentro

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Senza quel controllo, un ciclo filtrato solo dalla distanza continua a disegnare mentre il giocatore è in strada entro il raggio (pagina 4, ricetta 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Applica la differenza, aggiorna una volta

- Confronta lo stato di destinazione con `IsInteriorEntitySetActive` e cambia solo ciò che differisce (pagina 3).
- Un solo `RefreshInterior(interior)` per gruppo, e nessuno quando non è cambiato nulla.
- Raggruppa le scritture del server: una scrittura dello state bag per tick o al massimo ogni 250 ms, per quante modifiche siano avvenute (pagina 4, ricetta 2).
- Una chiamata che non cambia nulla deve tornare subito e non pubblicare nulla (l'API di DisDev IPL ignora una chiamata che non cambia nulla; README).

### 4. Non caricare ciò che il giocatore non può vedere

- Tieni disattivate di default le scene lontane (North Yankton, l'isola di Cayo Perico: `northyankton = false`, `cayoperico = false` in `config.lua`).
- Chiedi entity set, tinte e timecycle **solo quando il giocatore è vicino** (gli IPL stessi vengono richiesti presto e caricati in streaming dal gioco in base alla distanza; i set si applicano all'avvicinamento). È il progetto di `client/watcher.lua` e `client/apply.lua`.
- Salta gli interni che la build non può mostrare (pagina 1). Non chiedere mai un pacchetto mancante.

### 5. Scarica e restituisci

Tutto ciò che registri va restituito all'uscita o allo stop della resource.

| Cosa hai preso | Come restituirlo |
|---|---|
| Un render target | `ReleaseNamedRendertarget(name)`, solo se l'hai registrato tu, e quando il suo ultimo utente smette (pagina 4) |
| Un filmato scaleform | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Un modello che hai richiesto | `SetModelAsNoLongerNeeded(hash)` |
| Un oggetto che hai creato | `DeleteObject` / eliminalo in `onResourceStop` |
| Un IPL che hai rimosso (un "vecchio stato") | `RequestIpl(name)` di nuovo quando il tuo stato viene disattivato (`client/apply.lua`: `removedIpls`) |
| Un IPL che hai richiesto | `RemoveIpl(name)` quando non serve più, e solo per nomi che hai richiesto tu |
| Un thread | Un flag `stop` che il thread legge; impostalo all'uscita |
| Un flag del mondo impostato per un luogo | Il flag inverso (la minimappa dell'isola e del prologo di DisDev IPL è attivata solo mentre il giocatore è vicino e disattivata dopo, `client/specials.lua`) |

Allo stop della resource, annulla le tue modifiche (`onResourceStop`): DisDev IPL ferma le sue insegne e restituisce ciò che ha cambiato (`Watcher.stop`, `Signage.stopAll`).

> **Non ancora verificato:** se il gioco stesso scarichi e ricarichi un interno quando il giocatore se ne va non è documentato nelle nostre fonti. DisDev IPL presume che possa farlo ("the game may unload it") e riapplica al ritorno. Fai lo stesso, e non mettere in cache lo stato degli entity set tra una visita e l'altra.

### 6. Persistenza

Il **server** possiede lo stato scelto, il **client** si limita a mostrarlo.

- Salva la scelta lato server: DisDev IPL usa il key-value store della resource, una chiave per ogni interno modificato, con dimensione limitata (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Non serve SQL per un piccolo stato; usa il tuo database se lo stato appartiene a un giocatore o a una proprietà.
- Valida ciò che rileggi: id sconosciuti e valori non validi vengono ignorati, le chiavi errate eliminate (`Persist.readAll`).
- **Non** salvare a ogni modifica in una raffica. Applica un debounce, oppure salva solo le chiavi che differiscono dal valore predefinito.
- Un client non decide mai lo stato salvato.

### 7. Sii un buon vicino

- **Un solo loader di IPL per server** (pagina 5).
- **Non toccare gli IPL che non hai richiesto.** Tieni traccia del tuo insieme.
- **Nessun file del gioco nella tua resource.** DisDev IPL non include alcun file Rockstar: IPL, interni ed entity set vengono caricati per nome dal gioco del giocatore.
- **Non fare dei test una parte del client distribuito**; tieni lo strumento di debug disattivato di default e senza costo quando è spento (DisDev IPL: nessun thread gira quando `disdev_ipl_debug` è disattivato).
- **Documenta ogni nome che usi** (IPL, set, archetype) con la build di cui ha bisogno, così il prossimo sviluppatore non deve tirare a indovinare.

## Misurare

- `resmon true` nella console F8 apre il monitor delle resource (uso `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); richiede il client in modalità sviluppatore). Guarda la colonna CPU della tua resource mentre stai in strada, alla porta e dentro.
- Prova una raffica (40 cambi di stile di fila) per vedere quanto costano i cambiamenti, non solo lo stato stazionario. È il piano prescritto dall'audit delle prestazioni di DisDev IPL.

> **Non ancora verificato:** il piano dell'audit usa anche il comando `profiler` per una vista a livello di funzione. Quel comando non è nella nostra documentazione locale di FiveM, quindi non è descritto qui; controlla la documentazione ufficiale prima di aggiungerlo.

## Errori comuni

- **`Wait(0)` per rilevare la posizione.** Fai polling lento e filtra il lavoro a ogni frame.
- **Controllare ogni interno del catalogo a ogni tick** invece delle celle attorno al giocatore.
- **Un refresh per ogni set** invece che per gruppo.
- **Ricaricare l'intero stato ogni volta che il giocatore si muove.** Applica la differenza.
- **Perdere un render target, un filmato, un modello o un thread** quando il giocatore se ne va o la resource si ferma.
- **Rimuovere IPL che non hai richiesto** per "fare pulizia".
- **Scrivere lo stato salvato dal client** o salvare a ogni tasto premuto.
- **Salvare valori solo di runtime** (handle, id dei thread). Salva solo nomi e scelte.

## Fonti

- Sorgente di DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Note di progettazione di DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
