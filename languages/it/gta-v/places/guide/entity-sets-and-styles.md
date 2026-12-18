---
title: "Entity set, tinte e stili"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 3
permalink: "/it/gta-v/places/guide/entity-sets-and-styles.html"
description: "Quando un interno esiste, il suo aspetto è in gran parte un elenco di entity set che attivi e disattivi, più una tinta per alcuni di essi. Questa pagina…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity set, tinte e stili

Quando un interno esiste, il suo aspetto è in gran parte un elenco di **entity set** che attivi e disattivi, più una **tinta** per alcuni di essi. Questa pagina spiega come trovare l'handle dell'interno, cambiare i set, colorarli, quando serve `RefreshInterior` e lo schema dei set numerati (da `cash_set_01` a `cash_set_24`).

## Trovare l'handle dell'interno

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Firma | Note | File |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Usa un punto **dentro** l'interno. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Lo stesso, ma si passa il nome del tipo di interno. La documentazione nota che `GetInteriorAtCoords` restituisce lo stesso risultato senza il tipo. Usala solo per puntare a un archetype specifico in un luogo condiviso. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` quando l'entità è all'esterno. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Protegge dagli handle non più validi. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | L'interno è caricato abbastanza da poter essere modificato. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Posizione e hash del nome dell'archetype; usala per controllare quale interno hai ottenuto (pagina 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Note dal codice in esecuzione:

- In Lua l'ultima native restituisce due valori: `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` di DisDev IPL).
- `GetInteriorAtCoords` può restituire `0` mentre l'interno è ancora in streaming. Il watcher di DisDev IPL riprova semplicemente ogni 250 ms finché il giocatore è vicino, per al massimo 20 s, poi torna al suo tick a riposo (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Scegli una coordinata **al centro di una stanza**, non su una parete o sulla porta. Il catalogo di DisDev usa "un punto dentro l'interno" per ogni voce (note di ricerca di DisDev IPL, §7).

> **Non ancora verificato:** le pagine delle native qui sopra non dicono nulla sulla semantica della stringa `interiorType`. Il commento della documentazione elenca esempi (`"V_Michael"`, `"V_Franklins"`...) ma il codice di DisDev IPL evita la native e usa `GetInteriorAtCoords` più un controllo dell'archetype.

## Cambiare gli entity set

| Native | Firma | File |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Tutte lato client. I nomi dei set sono semplici stringhe che appartengono a un solo interno (`walls_01`, `furnishings_02`, `cash_set_03`). I nomi non sono condivisi tra interni; lo stesso nome può esistere in più interni.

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

Perché controllare prima `IsInteriorEntitySetActive`: rende il tuo codice **idempotente**. Applicare due volte lo stesso stato non costa alcuna modifica e, cosa più importante, ti permette di decidere se un refresh serve davvero.

### Gli stili sono di solito "gruppi esclusivi"

Uno "stile" di un interno (pareti in mattoni o lisce, tre pacchetti di arredi) è, in pratica, un gruppo di entity set di cui **uno** deve essere attivo. Disattiva sempre gli altri:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Saltare la parte "off" è il motivo più comune per cui due stili di pareti vengono disegnati uno sopra l'altro.

## Tinte

Alcuni entity set accettano un indice di colore.

| Native | Firma | File |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Il file della documentazione prende il nome dal vecchio nome della native (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). La stessa native compare nel database delle native con il nome `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (il database delle native); la ricerca di DisDev IPL la registra come introdotta nella build 877 di FiveM con quel nome, e nota che la documentazione delle native di citizenfx elenca ancora il nome `_COLOR` (note di ricerca di DisDev IPL, §5). **In Lua, entrambi i loader che abbiamo letto chiamano `SetInteriorEntitySetColor`** e funziona. Se il tuo linter o editor conosce solo `SetInteriorEntitySetTintIndex`, la firma è la stessa.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Cosa ricordare:

- L'indice di colore è un **indice di palette specifico dell'interno**, non un valore RGB. L'intervallo valido dipende dall'interno: DisDev IPL memorizza un `max` per voce (3 per la villa di Vinewood in `data/mp2025_02.json`, 9 per le pareti della sede dei biker).
- **Attiva il set, poi coloralo.** Entrambi i loader che abbiamo letto lo fanno in quest'ordine. Se colorare un set non attivo abbia effetto non è documentato (**non ancora verificato**; la ricerca di DisDev IPL segnala "to verify in game" per gli stili della villa).
- **Non esiste alcuna native che legga di nuovo la tinta.** Conserva il valore che hai impostato in una tua tabella (note di ricerca di DisDev IPL, §5).
- Passare il tipo sbagliato non dà errori: un loader passava un booleano dove va il nome del set, e la tinta non veniva mai applicata (note di ricerca di DisDev IPL, §2.6 punto 2).

## Quando serve `RefreshInterior`?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) non ha alcuna descrizione. Ecco cosa fa il codice che abbiamo letto, in modo coerente:

- Dopo **un gruppo** di attivazioni, disattivazioni e cambi di colore, chiamala **una volta** per l'interno.
- Chiamala anche dopo `SetInteriorRoomTimecycle` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) la mostra nel suo esempio).
- Non chiamarla quando non è cambiato nulla. DisDev IPL confronta lo stato di destinazione con ciò che è attivo e chiama `RefreshInterior` solo se qualcosa è cambiato (`client/apply.lua`, `Apply.interior`).
- Non chiamarla a ogni frame né in un ciclo di singole modifiche.

> **Non ancora verificato:** il meccanismo esatto (cosa ricostruisce il refresh) e il suo costo. Una nota di ricerca di DisDev segnala come non misurato il costo visivo di `RefreshInterior`: rimuovere e ripristinare un set grande potrebbe far sfarfallare l'interno (la documentazione di FiveM, "to verify in game"). Se animi un elemento d'arredo, preferisci far comparire piccoli oggetti mobili invece di attivare e disattivare un grande entity set.

## Set numerati: lo schema da `cash_set_01` a `cash_set_24`

Diversi interni espongono una famiglia di set che differiscono solo per un numero. Gli uffici dei CEO hanno da `cash_set_01` a `cash_set_24`; i prop "swag" hanno tre livelli di riempimento (`swag_art`, `swag_art2`, `swag_art3`). Genera i nomi, non scriverli a mano:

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

Se i set di contanti siano **cumulativi** (il set 03 contiene i set 01 e 02) o ciascuno sia un mucchio separato **non è confermato** nelle nostre fonti (DisDev IPL modella ognuno come opzione indipendente e dice che la logica per livello richiede gli script del gioco per essere confermata: **non ancora verificato**). Il codice qui sopra tratta `n <= level` come "mostra i mucchi fino al livello", che è una scelta di visualizzazione, non un'affermazione sul gioco.

Dove il comportamento cumulativo **è** verificato:

- Scorte della sede dei biker: tre livelli, cumulativi: livello 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variante `stash_meth`; la documentazione di FiveM, §3).
- Fasi delle piante della coltivazione di cannabis: fase 1, poi 1 e 2, poi da 1 a 3 (note di ricerca di DisDev IPL, §6.1).
- Laboratorio di cocaina: il gioco attiva insieme `table_equipment` **e** `table_equipment_upgrade` per il laboratorio potenziato; un altro loader sostituisce l'uno con l'altro (note di ricerca di DisDev IPL, §6.1).

## Timecycle delle stanze (facoltativo)

Per tingere la luce di una stanza (DisDev IPL lo fa per alcuni laboratori):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Tutte e tre sono tra le native. Controlla i nomi dei modificatori di timecycle nei dati di gioco prima di usarli (i dati di gioco).

## Errori comuni

- **Usare una coordinata sulla strada** accanto all'interno: `GetInteriorAtCoords` restituisce `0`.
- **Applicare i set prima di `IsInteriorReady`.** Entrambi i loader che abbiamo letto aspettano prima un handle valido e pronto; l'effetto di una chiamata troppo anticipata non è documentato (**non ancora verificato**), quindi non farci affidamento.
- **Non disattivare gli altri membri di un gruppo esclusivo**, ottenendo due stili contemporaneamente.
- **Scrivere a mano 24 nomi di set** e sbagliarne uno. Generali.
- **Un `RefreshInterior` per ogni set**: raggruppa, poi aggiorna una volta.
- **Riapplicare tutto ogni volta** che il giocatore si muove. Applica la **differenza** e solo quando qualcosa è cambiato.
- **Applicare set a un interno che non ti appartiene** (un MLO personalizzato nello stesso luogo): controlla prima l'archetype (pagina 5).
- **Aspettarsi che lo stato persista.** Gli entity set sono stato a runtime sul client. DisDev IPL dimentica ciò che ha applicato quando il giocatore se ne va, "the game may unload it", e applica di nuovo al ritorno (`client/apply.lua`, `Apply.forget`). Fai lo stesso (pagina 6).

## Fonti

- native `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- native (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- il database delle native
- Sorgente di DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Note di progettazione di DisDev IPL, `bob74_ipl` (MIT, sola lettura): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
