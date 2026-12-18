---
title: "Concetti"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 1
permalink: "/it/gta-v/places/guide/concepts.html"
description: "In ogni discussione su IPL o interni incontrerai sei termini: IPL, interno, entity set, MLO, ytyp e archetype. Confonderli è la prima causa del \"sul mio…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Concetti

In ogni discussione su IPL o interni incontrerai sei termini: IPL, interno, entity set, MLO, ytyp e archetype. Confonderli è la prima causa del "sul mio server funziona, sul tuo no". Questa pagina dà a ogni termine un significato preciso, mostra come si collegano e termina con le regole sulle build del gioco che decidono se un interno esiste o no.

> Solo fatti verificati. Tutto ciò che non abbiamo potuto confermare nei dati di gioco, nella documentazione di FiveM o nel codice in esecuzione è contrassegnato **non ancora verificato**.

## Il vocabolario

| Termine | Cos'è | Come lo usi da Lua |
|---|---|---|
| **IPL** | Un file di mappa con nome che il gioco carica in streaming. Caricarlo aggiunge (o, per gli IPL di "rimozione", toglie) contenuto alla mappa: il posizionamento di un interno, una facciata, dei prop, una correzione di LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interno** | Un oggetto a runtime che il gioco costruisce da una definizione di interno della mappa. Lo si indica con un **interior id** intero (un handle). `0` significa "nessuno / all'esterno". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Stanza** | Una suddivisione di un interno (soggiorno, bagno). Le stanze hanno un indice e un hash del nome all'interno di un interno. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Un gruppo con nome di prop, pareti o arredi che appartiene a un interno e può essere attivato o disattivato a runtime (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | Interno "Map LOcation": il formato di file di un interno che ha stanze, portali e una propria collisione. Gli interni di Rockstar sono MLO; lo sono anche quelli che si comprano dai creatori di mappe. | Non lo chiami; lo carichi in streaming (cartella `stream/` della resource) |
| **ytyp / archetype** | Un file `.ytyp` dichiara gli **archetype**: le definizioni (nome, modello, flag) che il gioco usa per costruire gli oggetti della mappa, MLO compreso. Un posizionamento sulla mappa (`.ymap`, o un IPL) punta poi a un archetype per nome. | `GetInteriorLocationAndNamehash` restituisce l'hash del nome dell'archetype di un interno |

Il manuale degli asset di FiveM descrive la stessa relazione tra ytyp e archetype dal lato di chi crea mappe: un ytyp si crea nello strumento, gli vengono aggiunti archetype e le entità posizionate scelgono un archetype per nome ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Come si collegano

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- il file di posizionamento
   |  posiziona un'istanza di
   v
archetype MLO "bkr_biker_dlc_int_01"                                  <- dichiarato in un ytyp
   |  il gioco costruisce, a runtime
   v
interior id 246273 (valore d'esempio, mai scriverlo nel codice)       <- l'handle che usi
   |  che espone
   +-- stanze (per indice / hash del nome)
   +-- entity set: "walls_01", "walls_02", "furnishings_01", ...      <- ciò che attivi o disattivi
```

L'abbinamento "nome dell'IPL + nome dell'archetype" qui sopra viene dalla voce `biker.clubhouse.1` del catalogo di DisDev IPL (`mpbiker.json`: `ipls.base` e `archetype`), controllata sul gioco. I dati dell'elenco IPL riportano anche il nome dell'MLO di ogni IPL di posizionamento (note di progettazione di DisDev IPL, §1, fonte D1).

## Interior id e stanza

L'**interior id** identifica l'intero interno. Una **stanza** esiste solo in relazione a un interno:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Adattato dall'esempio di [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) e `GetInteriorRoomName.md`.)

Le stanze contano per gli effetti a livello di stanza, come un modificatore di timecycle: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` poi `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Non scrivere mai un interior id nel codice.** La ricerca di DisDev IPL ha letto il codice del loader più usato e ha trovato id scritti come valori letterali (`interiorId = 246273`). Gli id dipendono dalla build e dall'ordine di caricamento, e il tracker delle issue del loader contiene segnalazioni di interni rotti dopo nuove build del gioco (issue 183 e 186 di quel progetto). La causa probabile sono quei valori letterali (note di progettazione di DisDev IPL, §2.6 punto 1 e §2.7; "probabile", non dimostrata). Cerca l'id a runtime con `GetInteriorAtCoords(x, y, z)` e una coordinata che si trovi dentro l'interno (vedi pagina 3).

## Perché alcuni interni esistono senza alcun IPL

Non ogni interno viene attivato da un IPL. Due casi sono verificati:

1. **Interni che fanno parte della mappa base.** Le case dei tre protagonisti, il garage del primo e altri non hanno alcun IPL da richiedere. Nel catalogo di DisDev sono voci con un elenco IPL vuoto (`"ipls": { "base": [], "byStyle": {} }`) e solo un archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) in `data/basegame.json`. Esistono non appena il mondo viene caricato in streaming; gli entity set al loro interno si possono comunque attivare o disattivare.
2. **Interni aggiunti da una resource MLO personalizzata.** Una resource di mappa che carica in streaming un `.ytyp` e un `.ymap` crea il suo interno senza alcun IPL (non è nell'elenco IPL del gioco). Vedi la pagina 5 per cosa succede quando un MLO del genere si trova dove ci sarebbe un interno del gioco.

All'inverso, una voce del catalogo può non avere **alcun entity set** ed essere solo IPL (una facciata, un'insegna, una correzione della mappa). Il codice di DisDev lo gestisce non chiedendo un handle di interno in quel caso.

> **Non ancora verificato:** la regola interna esatta che decide quando il gioco istanzia un interno da un posizionamento (distanza, priorità di streaming). Non è documentata nelle nostre fonti; il comportamento osservato è nella pagina 2.

## Requisiti di build: `minBuild`, Legacy ed Enhanced

Ogni DLC aggiunge interni. Un server FiveM sceglie la build del gioco con cui girano i client tramite `sv_enforceGameBuild`, e "ogni build include tutti i contenuti e le modifiche delle build precedenti" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Quindi un interno introdotto da un pacchetto richiede **almeno** la build di quel pacchetto:

| `sv_enforceGameBuild` | Pacchetto | Nome commerciale |
|---|---|---|
| 1 | base | Gioco base senza alcun DLC |
| 1604 | mpchristmas2018 | Arena War (e tutti i pacchetti precedenti) |
| 2060 | mpsum | Summer Special (casinò e contenuti del colpo al casinò inclusi) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (nessun nome nella tabella di FiveM) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Fonte: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` elenca anche 3323 e 3788 tra i possibili valori di FiveM ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)) ma non sono scelte di `sv_enforceGameBuild` in quella tabella. Il valore 3717, visto in alcuni dump di dati e in un commento del manifest di un loader, non è un'opzione del server (note di progettazione di DisDev IPL, §3).

Come leggere la build in uno script:

| Lato | Chiamata | Risultato |
|---|---|---|
| Client | `GetGameBuildNumber()` | La build in esecuzione. Confronta con `>=`: esistono build interne più alte di quelle pubbliche (note di ricerca di DisDev IPL, §3). |
| Server | `GetGameBuildNumber()` | Sempre `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Leggi invece la convar: `GetConvarInt('sv_enforceGameBuild', 0)`, dove `0` o non impostata indica la build predefinita di FiveM (1604 in `shared/build.lua` di DisDev IPL). |

`GetConvarInt` è documentata in [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy contro Enhanced

FiveM per GTA V Enhanced supporta solo l'ultima build (The Kortz Center Heist al momento della scrittura); quella build viene caricata di default, e `sv_enforceGameBuild 1` carica il gioco base senza DLC. Le build più vecchie della tabella valgono solo per Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Per gli interni questo significa: su Enhanced è disponibile ogni interno dell'ultima build, e una resource può includere file in streaming solo per Enhanced in una cartella `stream_enhanced` che sostituisce `stream` sui client Enhanced (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**Nelle nostre fonti non esiste una native ufficiale "questo client è Enhanced?".** DisDev IPL lo rileva sul client chiedendo se un modello che esiste solo nel pacchetto Enhanced è presente nei dati di gioco:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` è documentata in [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Il server non può vedere i file di gioco del client, quindi presume Legacy e lascia che ogni client salti ciò che non può mostrare.

> **Non ancora verificato:** confermare con un vero client Enhanced che `s95` sia ancora la migliore sonda sull'ultima build; DisDev IPL non ha ancora segnalato alcun interno solo per Enhanced (note di ricerca di DisDev IPL, §4).

## Errori comuni

- **Trattare "interno" e "IPL" come la stessa cosa.** Un IPL può essere solo una facciata o una correzione; un interno può esistere senza alcun IPL.
- **Scrivere nel codice un interior id** copiato da un elenco di coordinate o da un altro script. Cercalo dalle coordinate a runtime.
- **Chiedere un interno DLC su una build che non lo ha.** Controlla prima la build. `GetInteriorAtCoords` restituisce `0` quando alle coordinate non c'è alcun interno ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); controlla sempre `0` prima di usare l'handle.
- **Chiamare `GetGameBuildNumber()` sul server** e concludere "build 0".
- **Confrontare la build con `==`.** Usa `>=`.
- **Supporre che un MLO personalizzato e l'interno del gioco possano condividere lo stesso posto.** Non possono; vedi la pagina 5.

## Fonti

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Sorgente di DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) e note di progettazione di DisDev IPL
