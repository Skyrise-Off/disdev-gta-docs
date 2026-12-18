---
title: "Caricare e rimuovere gli IPL"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 2
permalink: "/it/gta-v/places/guide/loading-ipls.html"
description: "Un IPL si carica per nome, dal client, con tre native. La parte difficile non sono le chiamate: è sapere quali IPL vanno insieme, quali devi rimuovere e…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Caricare e rimuovere gli IPL

Un IPL si carica per nome, dal client, con tre native. La parte difficile non sono le chiamate: è sapere quali IPL vanno insieme, quali devi rimuovere e come evitare che più script si disfino a vicenda il lavoro. Questa pagina copre le native, l'ordine, gli IPL di "rimozione" che impediscono ai vecchi edifici di comparire in trasparenza, e cosa ci dicono gli script del gioco.

## Le tre native

| Native | Firma | Lato | File |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Il lato (solo client) viene dalla tabella delle native della ricerca di DisDev IPL, controllata con il database delle native (note di progettazione di DisDev IPL, §5; il database delle native). Le pagine in `natives-gta` danno solo i nomi e un esempio, quindi il comportamento descritto sotto è quello che fanno i loader in uso.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Il nome dell'IPL qui sopra è lo stile "rich" dell'ufficio Arcadius in `data/mpexecutive.json` di DisDev IPL.

Cose che le native **non** fanno al posto tuo:

- L'elenco degli IPL non è nella documentazione: i nomi si ricavano dai dump di dati. DisDev IPL include nel suo catalogo 895 nomi di IPL indirizzabili (note di progettazione di DisDev IPL, §7.6).
- L'IPL esiste solo se il gioco del giocatore ha il DLC. Su una build più vecchia la richiesta non fa nulla di utile, quindi filtrala per build (pagina 1).
- Entrambi i loader che abbiamo letto chiamano `RequestIpl` per ogni IPL necessario all'avvio del client e lasciano che il gioco li carichi in streaming in base alla distanza. Il commento di DisDev IPL: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Ordine e dipendenze

Le native accettano un nome alla volta e non garantiscono alcun ordine tra il posizionamento dell'interno e la facciata. Ecco cosa fa il codice che abbiamo letto:

1. **Richiedi tutti gli IPL dello stato desiderato in un solo passaggio** (una tabella di nomi), poi lascia che il gioco li carichi in streaming. Nessuno dei due loader ha avuto bisogno di un `Wait` tra le chiamate.
2. **Richiedi uno stato, poi agisci sull'interno.** Entity set e tinte si possono impostare solo su un interno che esiste ed è pronto. Controlla `IsInteriorReady(interior)` prima di applicarli (pagina 3).
3. **Rimuovi prima, poi richiedi il sostituto** quando due stati si escludono a vicenda (vedi sotto), così il vecchio posizionamento non è mai visibile insieme al nuovo.

> **Non ancora verificato:** nessuna fonte in nostro possesso dice se `RequestIpl` seguita subito da una native sull'interno nello stesso frame possa fallire. Entrambi i loader lo evitano aspettando `IsInteriorReady`. Fai lo stesso.

### Assenza di stato: tieni traccia di ciò che hai caricato

`IsIplActive` è economica, e l'helper più comune è:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Questo è l'helper del loader usato dalla maggior parte dei server (`lib/common.lua`, funzione `EnableIpl`). DisDev IPL tiene una propria tabella di ciò che ha richiesto e chiama `RemoveIpl` solo per i nomi che ha richiesto, più gli elenchi espliciti di "rimozione" descritti subito sotto. Motivo: se due resource condividono il mondo, "rimuovi tutto ciò che sembra mio" rompe l'altra.

> **Non ancora verificato:** non è documentato se chiamate ripetute a `RequestIpl` per un IPL già caricato siano innocue. Evitale.

## Gli IPL di rimozione: vecchi edifici, duplicati e buchi

Alcuni aggiornamenti della mappa sostituiscono un edificio. Il nuovo stato è un IPL e il vecchio stato è composto da altri IPL che vanno **rimossi**, altrimenti si ottiene geometria sovrapposta (duplicati), sfarfallio o il vecchio interno visibile attraverso il nuovo.

Un esempio verificato dal catalogo di DisDev (`data/basegame.json`, voce `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Significato: richiedi il posizionamento "remove" e togli i due IPL del cantiere. Uno più grande (`data/mp2025_02.json`, voce `mansions.villa.vinewood`) richiede la nuova villa e i suoi LOD, e rimuove la villa originale, i prop originali, le ringhiere originali, le persiane e le strade originali:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Le regole che DisDev IPL applica (`client/apply.lua`, `Apply.iplPlan` e `Apply.syncIpls`):

- un IPL richiesto da uno stato attivo non viene mai rimosso da un altro (vince chi lo vuole);
- un IPL elencato in `remove` viene rimosso solo mentre il suo interno è attivo, e **richiesto di nuovo** quando l'interno viene disattivato;
- gli IPL degli altri stati esclusivi dello stesso luogo vengono rimossi se caricati (`exclusiveWith`), così un luogo non ha mai due stati contemporaneamente.

### Lo scambio dell'IPL "generic" (buchi nei LOD)

Alcune ville hanno un IPL "generic" che va rimosso finché il giocatore è vicino, altrimenti i LOD si rompono. Un loader lo rimuove quando il giocatore è entro 200 m e lo richiede di nuovo oltre quella distanza. È una regola scritta a mano (`client/specials.lua`, tag `mansionGenericSwap`; l'altro loader ha la stessa regola in `lib/observers/mansionCullHandler.lua`, con polling ogni 1000 ms). Viene controllata solo con un tick lento, non a ogni frame.

## Cosa fanno gli script del gioco

Leggiamo gli script del gioco decompilati solo per i fatti (nessun codice viene copiato). Fatti verificati rilevanti per il caricamento:

- Gli script del gioco che gestiscono gli interni (per esempio `am_mp_biker_warehouse` per i laboratori dei biker) attivano gli **entity set** sull'interno e aggiungono timecycle per le stanze; le fasi della pianta di cannabis sono **cumulative** (fase 1, poi 1 e 2, poi da 1 a 3) (note di progettazione di DisDev IPL, §6.1, dalla documentazione di FiveM).
- Il gioco disegna i nomi delle organizzazioni e dei club con filmati scaleform su render target (pagina 4), in script come `am_mp_property_int` (intestazione di `client/signage.lua`).

> **Non ancora verificato:** quali IPL lo script freemode richiede o rimuove all'inizio della sessione, e in che ordine. Non abbiamo estratto quell'elenco dagli script decompilati (i file sono molto grandi; vedi le note di ricerca di DisDev IPL, §1 "Limite de cette session"). Non fare affidamento su alcuna affermazione in merito finché non viene letto.

## Errori comuni

- **Due resource che caricano gli stessi IPL** (un loader classico più il tuo). Si combattono: una rimuove ciò che l'altra richiede. Usa una sola resource per gli IPL (pagina 5).
- **Rimuovere un IPL che non hai richiesto**, cosa che rompe un'altra resource o gli IPL di correzione della mappa stessa.
- **Dimenticare l'elenco di rimozione di un sostituto**, e vedere poi un doppio edificio o la facciata originale attraverso la nuova.
- **Richiedere un IPL su una build che non lo ha**, e poi fare il debug di un interno "vuoto" (pagina 5).
- **Non restituire uno stato esclusivo**: cambiare lo stile di un ufficio richiedendo solo il nuovo IPL lascia caricato il vecchio. Rimuovi prima l'IPL del vecchio stile.
- **Caricare tutto per ogni giocatore**, comprese le scene lontane (North Yankton, l'isola di Cayo Perico). DisDev IPL le tiene disattivate di default (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Fonti

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Note di progettazione di DisDev IPL
- Sorgente di DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, il formato del catalogo di DisDev IPL
- `bob74_ipl` (MIT, sola lettura): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- la documentazione di FiveM
