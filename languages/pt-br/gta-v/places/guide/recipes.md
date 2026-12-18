---
title: "Receitas"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 4
permalink: "/pt-br/gta-v/places/guide/recipes.html"
description: "Four short, tested-pattern recipes: load a property with a style, switch the style for everyone from the server, detect \"player is inside\" without a…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Receitas

Four short, tested-pattern recipes: load a property with a style, switch the style for everyone from the server, detect "player is inside" without a per-frame loop, teleport in safely, and draw an organisation or club name on its sign. The snippets are trimmed versions of what DisDev IPL does; they assume the helpers `setActive` from page 3.

## 1. Load a property with a style (client)

Example: the Arcadius CEO office. Each style is one IPL (names from DisDev IPL's `data/mpexecutive.json`).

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

Build check first: this office needs build 1604 or higher (`minBuild` in the catalogue).

## 2. Switch the style at runtime, for everyone

You want the **server** to decide (an admin command, a purchase, a job event) and **every** client, including late joiners, to show it.

### State bag or event?

| | State bag (`GlobalState`) | Network event |
|---|---|---|
| Late joiners | Read the current value (DisDev IPL reads it once at client start) | Miss it unless you resend on join |
| Several changes in a tick | You choose when to write (DisDev IPL groups writes, see below) | One event each |
| `sv_stateBagStrictMode true` | Only the server writes: this is what you want | Not affected |

For a **shared, persistent world state** a state bag is the better fit. Use an event for one-shot effects. Sources: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (global state is "server-set, client-read"; with `sv_stateBagStrictMode` only the server can modify a state bag).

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

Details worth copying from DisDev IPL:

- **The handler receives the new `value` as an argument.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): do not read `GlobalState[...]` inside the handler.
- **Read the current value once at start** (`GlobalState['...']`), then follow changes (`client/main.lua`).
- **Coalesce changes.** DisDev IPL writes the bag at most once every 250 ms and the client requests one sync per tick, however many things changed (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Validate on both sides.** The client checks every id and choice against its own catalogue so a forged or mismatched bag cannot break it (`client/apply.lua`, `validLayers`).
- **Persist on the server** if the choice must survive a restart: DisDev IPL uses the resource key-value store, one key per changed interior (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Per-player view** (a visitor sees the owner's decor): write `Player(src).state:set('myres:view', value, true)` from the server and listen with the bag filter `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Do not trust a client request to change the style.** If a player can trigger it (a menu), validate, rate-limit and check ownership on the server before writing the bag.

## 3. Detect "the player is inside" cheaply

You do not need a `Wait(0)` loop, and you rarely need a fast loop at all.

**Option A: poll on a slow tick**, comparing the handle you care about:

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

This is the pattern of the loader most servers run (`lib/observers/interiorIdObserver.lua`, 500 ms) and of DisDev IPL's `Apply.whileInside` (check every 500 ms, draw per frame only while inside).

**Option B: gate by distance first** (best when you have many interiors). DisDev IPL puts every interior in a 256 m grid, sleeps 1500 ms when no interior is within the 9 cells around the player, and wakes to 250 ms only while an interior near the player is still loading (`client/watcher.lua`). At rest the cost is one position read and nine cell lookups every 1.5 s.

**If you need per-frame work inside** (drawing, culling), run it only while inside and let the thread sleep outside:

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

Create that thread when the player gets near, set `state.stop = true` when he leaves.

## 4. Teleport into an interior safely

Teleporting into a not-yet-streamed interior drops the player through the floor or into a void. What DisDev IPL's debug teleport does (`client/debug.lua`, `Debug.teleport`):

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

Natives: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Rules that make it robust:

- **Request the IPL before the teleport**, so the interior has a chance to stream (recipe 1).
- **Every wait has a timeout** (1 s for the fade, 5 s for collision). A teleport that waits forever hangs the player.
- **Keep asking for collision** while you wait (the `RequestCollisionAtCoord` call inside the loop).
- Fade out and in: it hides the pop-in and the interior "settling".
- For an interior with entity sets, apply them **after** arrival, once `IsInteriorReady(interior)` (page 3), not before.

> **Not verified yet:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) are listed in DisDev IPL's research as useful to hold an interior in memory before applying sets away from the player (DisDev IPL research notes, §5), but neither the docs nor our code show exact behavior. Not used in DisDev IPL today.

## 5. Organisation and club names on signs (render targets, scaleform)

The CEO offices show the organisation name on a wall screen; the biker clubhouses show the club name on a blackboard. The names are **not** entity sets: the game draws a scaleform movie onto a **named render target** that is linked to a prop model. DisDev IPL does it the way the game scripts do (`client/signage.lua`, header: "am_mp_property_int").

Definitions checked against the game (`shared/catalogue.lua`):

| Sign | Render target | Model | Scaleform movie | Method and params |
|---|---|---|---|---|
| CEO office | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; large render target; draw rect `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Biker clubhouse | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; large render target; draw rect `{0.0975, 0.105, 0.235, 0.35}` |

The `style` argument of the office sign is an integer per office style: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

The sequence, once, when the player gets near an interior that has a sign text:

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

And **every frame, only while the player is inside** (use `whileInside` from recipe 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

On leaving: `SetScaleformMovieAsNoLongerNeeded(movie)` and `ReleaseNamedRendertarget('prop_ex_office_text')` if you registered it.

What DisDev IPL learned the hard way:

- **A render target name exists once in the whole game.** Two offices share `prop_ex_office_text`. Reserve it with a **use counter**, release it only when the last user stops, and do it **immediately** on stop, never from a thread that wakes later: otherwise the next sign (teleport from one office to another) draws on a target that was just released (`client/signage.lua`, `Signage.claim` / `unclaim`; also recorded in the studio lessons, 13/12/2026).
- **Check before registering**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; only release what you registered (`owned`).
- **Load the movie once, draw per frame only inside.** DisDev IPL loads when the player is within the interior's radius and draws only when `GetInteriorFromEntity` says he is inside (checked every 500 ms). Nothing runs when no sign text is set.
- **Timeout the scaleform load** (5 s) and log once if it fails.
- **Sign text is plain text.** DisDev IPL refuses `~`, `<` and `>` (game formatting codes) so a player-chosen name cannot inject formatting (README).
- **Another loader's version** of the office sign loops with `Wait(0)` as long as the player is in the place (DisDev IPL research notes, §2.6 item 6). Avoid it.

Natives used, all in natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Not verified yet:** the meaning of the last two integer parameters of `SET_ORGANISATION_NAME` and of the last parameter of `DrawScaleformMovie` is not documented in our sources (DisDev IPL passes `0, 0` and `0`, as the game does). The nightclub names are entity sets, not a sign (DisDev IPL research notes, §8).

## Common mistakes

- **Writing the state bag from the client**, or from a net event without checking who asked.
- **Reading `GlobalState[key]` inside the change handler** (it still holds the old value).
- **Forgetting the initial read**: a client that starts after the value was set shows the default style.
- **A permanent `Wait(0)` thread "to know if the player is inside".** Poll every 500 ms and run per-frame work only inside.
- **Teleporting first, requesting collision after**, or waiting for collision without a timeout.
- **Registering a render target twice** or releasing one another sign still uses.
- **Not giving `SetTextRenderId` back to the default target**: every other draw call then goes to the sign.
- **Loading a scaleform movie every frame** instead of once.

## Sources

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (files named above)
- DisDev IPL source: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, read only): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`

<small>As descrições técnicas estão em inglês.</small>
