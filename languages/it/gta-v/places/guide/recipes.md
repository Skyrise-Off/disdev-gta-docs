---
title: "Ricette"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 4
permalink: "/it/gta-v/places/guide/recipes.html"
description: "Cinque ricette brevi, basate su schemi collaudati: caricare una proprietà con uno stile, cambiare lo stile per tutti dal server, rilevare \"il giocatore è…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ricette

Cinque ricette brevi, basate su schemi collaudati: caricare una proprietà con uno stile, cambiare lo stile per tutti dal server, rilevare "il giocatore è dentro" senza un ciclo a ogni frame, teletrasportarsi dentro in sicurezza e disegnare il nome di un'organizzazione o di un club sulla sua insegna. Gli snippet sono versioni ridotte di ciò che fa DisDev IPL; presuppongono gli helper `setActive` della pagina 3.

## 1. Caricare una proprietà con uno stile (client)

Esempio: l'ufficio CEO dell'Arcadius. Ogni stile è un IPL (nomi da `data/mpexecutive.json` di DisDev IPL).

```lua
local OFFICE = {
    coords = vec3(-141.1987, -620.913, 168.8205),   -- a point inside the office
    styles = {
        warm = 'ex_dt1_02_office_01a', classical = 'ex_dt1_02_office_01b', vintage = 'ex_dt1_02_office_01c',
        contrast = 'ex_dt1_02_office_02a', rich = 'ex_dt1_02_office_02b', cool = 'ex_dt1_02_office_02c',
        ice = 'ex_dt1_02_office_03a', conservative = 'ex_dt1_02_office_03b', polished = 'ex_dt1_02_office_03c',
    },
}

local function loadOffice(style)
    for name, ipl in pairs(OFFICE.styles) do
        if name ~= style and IsIplActive(ipl) then RemoveIpl(ipl) end   -- one style at a time
    end
    local wanted = OFFICE.styles[style]
    if wanted and not IsIplActive(wanted) then RequestIpl(wanted) end
end

-- later, when the player is near (see recipe 3), with the interior ready:
local function decorate(interior, withCash)
    setActive(interior, 'office_chairs', true)
    setActive(interior, 'cash_set_01', withCash)
    RefreshInterior(interior)
end
```

Prima controlla la build: questo ufficio richiede la build 1604 o superiore (`minBuild` nel catalogo).

## 2. Cambiare lo stile a runtime, per tutti

Vuoi che sia il **server** a decidere (un comando admin, un acquisto, un evento di lavoro) e che **ogni** client, compresi quelli che entrano dopo, lo mostri.

### State bag o evento?

| | State bag (`GlobalState`) | Evento di rete |
|---|---|---|
| Chi entra dopo | Legge il valore corrente (DisDev IPL lo legge una volta all'avvio del client) | Lo perde a meno che tu non lo reinvii all'ingresso |
| Più modifiche in un tick | Scegli tu quando scrivere (DisDev IPL raggruppa le scritture, vedi sotto) | Un evento ciascuna |
| `sv_stateBagStrictMode true` | Scrive solo il server: è ciò che vuoi | Non interessato |

Per uno **stato del mondo condiviso e persistente** uno state bag è la scelta migliore. Usa un evento per gli effetti singoli. Fonti: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (lo stato globale è "server-set, client-read"; con `sv_stateBagStrictMode` solo il server può modificare uno state bag).

### Server

```lua
-- server: the only writer. Validate everything, a client never sends this value.
local STYLES = { warm = true, classical = true, vintage = true, contrast = true, rich = true,
                 cool = true, ice = true, conservative = true, polished = true }

local function setOfficeStyle(style, cash)
    if not STYLES[style] then return false, 'invalid_style' end
    GlobalState['myres:office'] = { style = style, cash = cash == true }   -- replicated to all clients
    return true
end
```

### Client

```lua
-- apply the value when it changes AND once at start (read the current value; do not wait for a change)
local function apply(value)
    if type(value) ~= 'table' then return end
    -- validate: the server is trusted, but a client script must never break on a bad value
    loadOffice(value.style)
    state.wantedCash = value.cash
    state.dirty = true            -- the watcher (recipe 3) re-applies when the player is near
end

AddStateBagChangeHandler('myres:office', 'global', function(_, _, value) apply(value) end)
CreateThread(function() apply(GlobalState['myres:office']) end)
```

Dettagli da copiare da DisDev IPL:

- **Il gestore riceve il nuovo `value` come argomento.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): non leggere `GlobalState[...]` dentro il gestore.
- **Leggi il valore corrente una volta all'avvio** (`GlobalState['...']`), poi segui le modifiche (`client/main.lua`).
- **Unisci le modifiche.** DisDev IPL scrive lo state bag al massimo una volta ogni 250 ms e il client richiede una sincronizzazione per tick, per quante cose siano cambiate (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Valida su entrambi i lati.** Il client controlla ogni id e scelta con il proprio catalogo, così uno state bag falsificato o non coerente non può romperlo (`client/apply.lua`, `validLayers`).
- **Salva sul server** se la scelta deve sopravvivere a un riavvio: DisDev IPL usa il key-value store della resource, una chiave per ogni interno modificato (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Vista per giocatore** (un visitatore vede l'arredo del proprietario): scrivi `Player(src).state:set('myres:view', value, true)` dal server e ascolta con il filtro dello state bag `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Non fidarti di una richiesta del client per cambiare lo stile.** Se un giocatore può attivarlo (un menu), valida, limita la frequenza e controlla la proprietà sul server prima di scrivere lo state bag.

## 3. Rilevare "il giocatore è dentro" a basso costo

Non serve un ciclo `Wait(0)`, e di rado serve un ciclo veloce.

**Opzione A: polling con un tick lento**, confrontando l'handle che ti interessa:

```lua
-- 500 ms is enough to know "inside / outside"; what you do at 60 fps is a separate decision
CreateThread(function()
    local last = 0
    while true do
        local current = GetInteriorFromEntity(PlayerPedId())   -- 0 outside
        if current ~= last then
            last = current
            TriggerEvent('myres:interiorChanged', current)
        end
        Wait(500)
    end
end)
```

È lo schema del loader usato dalla maggior parte dei server (`lib/observers/interiorIdObserver.lua`, 500 ms) e di `Apply.whileInside` di DisDev IPL (controllo ogni 500 ms, disegno a ogni frame solo mentre si è dentro).

**Opzione B: filtra prima per distanza** (la migliore quando hai molti interni). DisDev IPL mette ogni interno in una griglia da 256 m, dorme 1500 ms quando nessun interno si trova nelle 9 celle attorno al giocatore, e si sveglia a 250 ms solo mentre un interno vicino al giocatore è ancora in caricamento (`client/watcher.lua`). A riposo il costo è una lettura della posizione e nove ricerche di celle ogni 1,5 s.

**Se ti serve lavoro a ogni frame all'interno** (disegno, culling), eseguilo solo mentre si è dentro e lascia dormire il thread fuori:

```lua
local function whileInside(interior, state, frame)
    local inside, nextCheck = false, 0
    while not state.stop do
        local now = GetGameTimer()
        if now >= nextCheck then
            inside = GetInteriorFromEntity(PlayerPedId()) == interior
            nextCheck = now + 500
        end
        if inside then frame(); Wait(0) else Wait(500) end
    end
end
```

Crea quel thread quando il giocatore si avvicina, imposta `state.stop = true` quando se ne va.

## 4. Teletrasportarsi dentro un interno in sicurezza

Teletrasportarsi in un interno non ancora in streaming fa cadere il giocatore attraverso il pavimento o nel vuoto. Ecco cosa fa il teletrasporto di debug di DisDev IPL (`client/debug.lua`, `Debug.teleport`):

```lua
local function teleportIn(p)               -- p = vector4 (x, y, z, heading)
    local ped = PlayerPedId()
    DoScreenFadeOut(250)
    local t = GetGameTimer() + 1000
    while not IsScreenFadedOut() and GetGameTimer() < t do Wait(0) end   -- bounded wait

    RequestCollisionAtCoord(p.x, p.y, p.z)
    SetEntityCoordsNoOffset(ped, p.x, p.y, p.z, false, false, false)
    SetEntityHeading(ped, p.w)

    t = GetGameTimer() + 5000
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < t do
        RequestCollisionAtCoord(p.x, p.y, p.z)    -- ask again while waiting
        Wait(50)
    end
    DoScreenFadeIn(250)
end
```

Native: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Regole che lo rendono robusto:

- **Richiedi l'IPL prima del teletrasporto**, così l'interno ha la possibilità di caricarsi in streaming (ricetta 1).
- **Ogni attesa ha un timeout** (1 s per la dissolvenza, 5 s per la collisione). Un teletrasporto che aspetta all'infinito blocca il giocatore.
- **Continua a chiedere la collisione** mentre aspetti (la chiamata a `RequestCollisionAtCoord` dentro il ciclo).
- Dissolvenza in uscita e in entrata: nasconde il pop-in e l'"assestamento" dell'interno.
- Per un interno con entity set, applicali **dopo** l'arrivo, quando `IsInteriorReady(interior)` (pagina 3), non prima.

> **Non ancora verificato:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) sono indicate nella ricerca di DisDev IPL come utili per tenere un interno in memoria prima di applicare i set lontano dal giocatore (note di ricerca di DisDev IPL, §5), ma né la documentazione né il nostro codice mostrano il comportamento esatto. Oggi non sono usate in DisDev IPL.

## 5. Nomi di organizzazioni e club sulle insegne (render target, scaleform)

Gli uffici dei CEO mostrano il nome dell'organizzazione su uno schermo a parete; le sedi dei biker mostrano il nome del club su una lavagna. I nomi **non** sono entity set: il gioco disegna un filmato scaleform su un **render target con nome** collegato al modello di un prop. DisDev IPL lo fa come gli script del gioco (`client/signage.lua`, intestazione: "am_mp_property_int").

Definizioni controllate sul gioco (`shared/catalogue.lua`):

| Insegna | Render target | Modello | Filmato scaleform | Metodo e parametri |
|---|---|---|---|---|
| Ufficio CEO | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; render target grande; rettangolo di disegno `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Sede dei biker | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; render target grande; rettangolo di disegno `{0.0975, 0.105, 0.235, 0.35}` |

L'argomento `style` dell'insegna dell'ufficio è un intero per ogni stile di ufficio: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

La sequenza, una sola volta, quando il giocatore si avvicina a un interno che ha un testo di insegna:

```lua
RegisterNamedRendertarget('prop_ex_office_text', false)           -- only if not already registered
LinkNamedRendertarget(GetHashKey('ex_prop_ex_office_text'))       -- only if not already linked
local renderId = GetNamedRendertargetRenderId('prop_ex_office_text')

local movie = RequestScaleformMovie('ORGANISATION_NAME')
while not HasScaleformMovieLoaded(movie) do Wait(50) end          -- add a timeout in real code

BeginScaleformMovieMethod(movie, 'SET_ORGANISATION_NAME')
ScaleformMovieMethodAddParamLiteralString('My Company')           -- the text
ScaleformMovieMethodAddParamInt(8)                                -- style: polished
ScaleformMovieMethodAddParamInt(0)
ScaleformMovieMethodAddParamInt(0)
EndScaleformMovieMethod()
SetScaleformMovieToUseLargeRt(movie, true)
```

E **a ogni frame, solo mentre il giocatore è dentro** (usa `whileInside` dalla ricetta 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

All'uscita: `SetScaleformMovieAsNoLongerNeeded(movie)` e `ReleaseNamedRendertarget('prop_ex_office_text')` se l'hai registrato tu.

Cosa DisDev IPL ha imparato a proprie spese:

- **Un nome di render target esiste una sola volta in tutto il gioco.** Due uffici condividono `prop_ex_office_text`. Riservalo con un **contatore di utilizzo**, rilascialo solo quando l'ultimo utente smette, e fallo **subito** allo stop, mai da un thread che si sveglia più tardi: altrimenti l'insegna successiva (teletrasporto da un ufficio a un altro) disegna su un target appena rilasciato (`client/signage.lua`, `Signage.claim` / `unclaim`; registrato anche nelle lezioni dello studio, 13/12/2026).
- **Controlla prima di registrare**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; rilascia solo ciò che hai registrato (`owned`).
- **Carica il filmato una volta, disegna a ogni frame solo dentro.** DisDev IPL carica quando il giocatore è entro il raggio dell'interno e disegna solo quando `GetInteriorFromEntity` dice che è dentro (controllato ogni 500 ms). Non gira nulla quando non è impostato alcun testo di insegna.
- **Imposta un timeout al caricamento dello scaleform** (5 s) e registra un log una sola volta se fallisce.
- **Il testo dell'insegna è testo semplice.** DisDev IPL rifiuta `~`, `<` e `>` (codici di formattazione del gioco) così un nome scelto da un giocatore non può iniettare formattazione (README).
- **La versione di un altro loader** dell'insegna dell'ufficio cicla con `Wait(0)` finché il giocatore è nel luogo (note di ricerca di DisDev IPL, §2.6 punto 6). Evitala.

Native usate, tutte tra le native: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Non ancora verificato:** il significato degli ultimi due parametri interi di `SET_ORGANISATION_NAME` e dell'ultimo parametro di `DrawScaleformMovie` non è documentato nelle nostre fonti (DisDev IPL passa `0, 0` e `0`, come fa il gioco). I nomi dei nightclub sono entity set, non un'insegna (note di ricerca di DisDev IPL, §8).

## Errori comuni

- **Scrivere lo state bag dal client**, o da un evento di rete senza controllare chi l'ha richiesto.
- **Leggere `GlobalState[key]` dentro il gestore del cambiamento** (contiene ancora il vecchio valore).
- **Dimenticare la lettura iniziale**: un client che parte dopo che il valore è stato impostato mostra lo stile predefinito.
- **Un thread permanente con `Wait(0)` "per sapere se il giocatore è dentro".** Fai polling ogni 500 ms ed esegui il lavoro a ogni frame solo dentro.
- **Teletrasportarsi prima e richiedere la collisione dopo**, o aspettare la collisione senza timeout.
- **Registrare due volte un render target** o rilasciarne uno che un'altra insegna usa ancora.
- **Non restituire `SetTextRenderId` al target predefinito**: ogni altra chiamata di disegno va poi sull'insegna.
- **Caricare un filmato scaleform a ogni frame** invece che una volta.

## Fonti

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), native `kvp`
- native `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (file indicati sopra)
- Sorgente di DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, sola lettura): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
