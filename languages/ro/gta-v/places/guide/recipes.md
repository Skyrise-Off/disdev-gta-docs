---
title: "Rețete"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 4
permalink: "/ro/gta-v/places/guide/recipes.html"
description: "Cinci rețete scurte, cu modele testate: încarcă o proprietate cu un stil, schimbă stilul pentru toți de pe server, detectează „jucătorul este în interior\"…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Rețete

Cinci rețete scurte, cu modele testate: încarcă o proprietate cu un stil, schimbă stilul pentru toți de pe server, detectează „jucătorul este în interior" fără o buclă la fiecare cadru, teleportează în siguranță și desenează numele unei organizații sau al unui club pe panoul lui. Fragmentele sunt versiuni reduse ale celor făcute de DisDev IPL; ele presupun helper-ul `setActive` de pe pagina 3.

## 1. Încarcă o proprietate cu un stil (client)

Exemplu: biroul CEO Arcadius. Fiecare stil este un IPL (nume din `data/mpexecutive.json` al DisDev IPL).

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

Verifică întâi build-ul: acest birou cere build 1604 sau mai mare (`minBuild` în catalog).

## 2. Schimbă stilul în runtime, pentru toți

Vrei ca **serverul** să decidă (o comandă de admin, o achiziție, un eveniment de job), iar **fiecare** client, inclusiv cei care intră mai târziu, să îl afișeze.

### State bag sau eveniment?

| | State bag (`GlobalState`) | Eveniment de rețea |
|---|---|---|
| Cei care intră mai târziu | Citesc valoarea curentă (DisDev IPL o citește o dată la pornirea clientului) | O pierd dacă nu o retrimiți la intrare |
| Mai multe schimbări într-un tick | Tu alegi când scrii (DisDev IPL grupează scrierile, vezi mai jos) | Un eveniment pentru fiecare |
| `sv_stateBagStrictMode true` | Scrie doar serverul: exact ce vrei | Nu este afectat |

Pentru o **stare de lume partajată și persistentă**, un state bag se potrivește mai bine. Folosește un eveniment pentru efecte unice. Surse: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (starea globală este „setată de server, citită de client"; cu `sv_stateBagStrictMode` doar serverul poate modifica un state bag).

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

Detalii de copiat din DisDev IPL:

- **Handler-ul primește noua `value` ca argument.** „The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): nu citi `GlobalState[...]` în interiorul handler-ului.
- **Citește valoarea curentă o dată la pornire** (`GlobalState['...']`), apoi urmărește schimbările (`client/main.lua`).
- **Grupează schimbările.** DisDev IPL scrie bag-ul cel mult o dată la 250 ms, iar clientul cere o singură sincronizare pe tick, oricâte lucruri s-au schimbat (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Validează pe ambele părți.** Clientul verifică fiecare id și fiecare alegere față de propriul catalog, ca un bag falsificat sau nepotrivit să nu îl poată strica (`client/apply.lua`, `validLayers`).
- **Persistă pe server** dacă alegerea trebuie să supraviețuiască unui restart: DisDev IPL folosește key-value store-ul resursei, o cheie pentru fiecare interior schimbat (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Vedere per jucător** (un vizitator vede decorul proprietarului): scrie `Player(src).state:set('myres:view', value, true)` de pe server și ascultă cu filtrul de bag `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Nu avea încredere într-o cerere a clientului de a schimba stilul.** Dacă un jucător o poate declanșa (un meniu), validează, limitează frecvența și verifică proprietatea pe server înainte de a scrie bag-ul.

## 3. Detectează ieftin „jucătorul este în interior"

Nu ai nevoie de o buclă `Wait(0)` și rareori ai nevoie de o buclă rapidă.

**Opțiunea A: interoghează la un tick lent**, comparând handle-ul care te interesează:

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

Acesta este modelul loader-ului rulat de majoritatea serverelor (`lib/observers/interiorIdObserver.lua`, 500 ms) și al lui `Apply.whileInside` din DisDev IPL (verificare la fiecare 500 ms, desenare la fiecare cadru doar cât timp ești în interior).

**Opțiunea B: filtrează mai întâi după distanță** (cea mai bună când ai multe interioare). DisDev IPL pune fiecare interior într-o grilă de 256 m, doarme 1500 ms când niciun interior nu se află în cele 9 celule din jurul jucătorului și trece la 250 ms doar cât timp un interior apropiat de jucător încă se încarcă (`client/watcher.lua`). În repaus, costul este o citire de poziție și nouă căutări de celule la fiecare 1,5 s.

**Dacă ai nevoie de lucru la fiecare cadru în interior** (desenare, culling), rulează-l doar cât timp ești în interior și lasă thread-ul să doarmă în exterior:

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

Creează acel thread când jucătorul se apropie și setează `state.stop = true` când pleacă.

## 4. Teleportează în siguranță într-un interior

Teleportarea într-un interior încă neîncărcat prin streaming face jucătorul să cadă prin podea sau într-un gol. Ce face teleportarea de depanare din DisDev IPL (`client/debug.lua`, `Debug.teleport`):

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

Native-uri: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Reguli care o fac robustă:

- **Cere IPL-ul înainte de teleportare**, ca interiorul să aibă șansa de a se încărca (rețeta 1).
- **Fiecare așteptare are un timeout** (1 s pentru fade, 5 s pentru coliziune). O teleportare care așteaptă la nesfârșit blochează jucătorul.
- **Continuă să ceri coliziunea** cât timp aștepți (apelul `RequestCollisionAtCoord` din buclă).
- Fade out și fade in: ascunde apariția bruscă a obiectelor și „așezarea" interiorului.
- Pentru un interior cu entity sets, aplică-le **după** sosire, odată ce `IsInteriorReady(interior)` (pagina 3), nu înainte.

> **Încă neverificat:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) sunt listate în cercetarea DisDev IPL ca utile pentru a ține un interior în memorie înainte de a aplica seturi departe de jucător (note de cercetare DisDev IPL, §5), dar nici documentația, nici codul nostru nu arată comportamentul exact. Nu sunt folosite azi în DisDev IPL.

## 5. Numele organizațiilor și ale cluburilor pe panouri (render targets, scaleform)

Birourile CEO afișează numele organizației pe un ecran de perete; clubhouse-urile de motocicliști afișează numele clubului pe o tablă neagră. Numele **nu** sunt entity sets: jocul desenează un film scaleform pe un **render target cu nume**, legat de un model de prop. DisDev IPL o face cum o fac scripturile jocului (`client/signage.lua`, antet: „am_mp_property_int").

Definiții verificate în joc (`shared/catalogue.lua`):

| Panou | Render target | Model | Film scaleform | Metodă și parametri |
|---|---|---|---|---|
| Birou CEO | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; render target mare; dreptunghi de desen `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Clubhouse de motocicliști | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; render target mare; dreptunghi de desen `{0.0975, 0.105, 0.235, 0.35}` |

Argumentul `style` al panoului biroului este un întreg pentru fiecare stil de birou: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Secvența, o singură dată, când jucătorul se apropie de un interior care are text pe panou:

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

Și **la fiecare cadru, doar cât timp jucătorul este în interior** (folosește `whileInside` din rețeta 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

La plecare: `SetScaleformMovieAsNoLongerNeeded(movie)` și `ReleaseNamedRendertarget('prop_ex_office_text')` dacă tu l-ai înregistrat.

Ce a învățat DisDev IPL pe pielea lui:

- **Un nume de render target există o singură dată în tot jocul.** Două birouri împart `prop_ex_office_text`. Rezervă-l cu un **contor de utilizare**, eliberează-l doar când ultimul utilizator se oprește și fă-o **imediat** la oprire, niciodată dintr-un thread care se trezește mai târziu: altfel următorul panou (teleportare dintr-un birou în altul) desenează pe o țintă tocmai eliberată (`client/signage.lua`, `Signage.claim` / `unclaim`; consemnat și în lecțiile studioului, 13/12/2026).
- **Verifică înainte de înregistrare**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; eliberează doar ce ai înregistrat (`owned`).
- **Încarcă filmul o dată, desenează la fiecare cadru doar în interior.** DisDev IPL încarcă când jucătorul este în raza interiorului și desenează doar când `GetInteriorFromEntity` spune că este în interior (verificat la fiecare 500 ms). Nu rulează nimic când nu este setat niciun text pe panou.
- **Pune timeout la încărcarea scaleform** (5 s) și loghează o singură dată dacă eșuează.
- **Textul panoului este text simplu.** DisDev IPL refuză `~`, `<` și `>` (coduri de formatare ale jocului), ca un nume ales de jucător să nu poată injecta formatare (README).
- **Versiunea altui loader** a panoului biroului face buclă cu `Wait(0)` cât timp jucătorul este în loc (note de cercetare DisDev IPL, §2.6 punctul 6). Evit-o.

Native-uri folosite, toate în natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Încă neverificat:** semnificația ultimilor doi parametri întregi ai `SET_ORGANISATION_NAME` și a ultimului parametru al `DrawScaleformMovie` nu este documentată în sursele noastre (DisDev IPL transmite `0, 0` și `0`, ca jocul). Numele cluburilor de noapte sunt entity sets, nu un panou (note de cercetare DisDev IPL, §8).

## Greșeli frecvente

- **Scrierea state bag-ului de pe client**, sau dintr-un eveniment de rețea fără a verifica cine l-a cerut.
- **Citirea `GlobalState[key]` în handler-ul de schimbare** (conține încă valoarea veche).
- **Uitarea citirii inițiale**: un client care pornește după ce valoarea a fost setată afișează stilul implicit.
- **Un thread `Wait(0)` permanent „ca să știm dacă jucătorul este în interior".** Interoghează la fiecare 500 ms și rulează lucrul de la fiecare cadru doar în interior.
- **Teleportarea mai întâi, cererea coliziunii după**, sau așteptarea coliziunii fără timeout.
- **Înregistrarea unui render target de două ori** sau eliberarea unuia pe care îl mai folosește alt panou.
- **Nerestituirea lui `SetTextRenderId` către ținta implicită**: toate celelalte apeluri de desenare ajung atunci pe panou.
- **Încărcarea unui film scaleform la fiecare cadru** în loc de o singură dată.

## Surse

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (fișierele numite mai sus)
- Sursa DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, doar citit): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
