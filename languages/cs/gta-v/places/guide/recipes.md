---
title: "Recepty"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 4
permalink: "/cs/gta-v/places/guide/recipes.html"
description: "Pět krátkých receptů ve vzorech, které jsme vyzkoušeli: načtení nemovitosti se stylem, přepnutí stylu pro všechny ze serveru, detekce „hráč je uvnitř“ bez…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Recepty

Pět krátkých receptů ve vzorech, které jsme vyzkoušeli: načtení nemovitosti se stylem, přepnutí stylu pro všechny ze serveru, detekce „hráč je uvnitř“ bez smyčky na každý snímek, bezpečný teleport dovnitř a vykreslení názvu organizace nebo klubu na jeho ceduli. Úryvky jsou zkrácené verze toho, co dělá DisDev IPL; předpokládají pomocníka `setActive` ze stránky 3.

## 1. Načtení nemovitosti se stylem (klient)

Příklad: kancelář CEO Arcadius. Každý styl je jedno IPL (názvy z `data/mpexecutive.json` DisDev IPL).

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

Nejdřív kontrola buildu: tato kancelář vyžaduje build 1604 nebo vyšší (`minBuild` v katalogu).

## 2. Přepnutí stylu za běhu, pro všechny

Chceš, aby rozhodoval **server** (admin příkaz, nákup, událost jobu) a **každý** klient, včetně těch, kdo se připojí později, to zobrazil.

### State bag, nebo event?

| | State bag (`GlobalState`) | Síťový event |
|---|---|---|
| Později připojení | Přečtou aktuální hodnotu (DisDev IPL ji čte jednou při startu klienta) | Minou ho, pokud ho při připojení neposíláš znovu |
| Několik změn v jednom ticku | Sám volíš, kdy zapsat (DisDev IPL zapisy seskupuje, viz níže) | Jeden event na každou |
| `sv_stateBagStrictMode true` | Zapisuje jen server: přesně to chceš | Nedotčeno |

Pro **sdílený, trvalý stav světa** se state bag hodí lépe. Event použij pro jednorázové efekty. Zdroje: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (globální stav je „nastavuje server, čte klient“; se `sv_stateBagStrictMode` může state bag měnit jen server).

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

### Klient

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

Podrobnosti, které stojí za převzetí z DisDev IPL:

- **Handler dostává novou `value` jako argument.** „Stará hodnota je v okamžiku provedení tohoto callbacku stále uložena ve state bagu“ ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): uvnitř handleru nečti `GlobalState[...]`.
- **Aktuální hodnotu přečti jednou při startu** (`GlobalState['...']`), pak sleduj změny (`client/main.lua`).
- **Slučuj změny.** DisDev IPL zapisuje bag nejvýše jednou za 250 ms a klient žádá o jednu synchronizaci za tick, bez ohledu na počet změn (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Validuj na obou stranách.** Klient kontroluje každé id a volbu proti vlastnímu katalogu, aby ho padělaný nebo nesouhlasný bag nemohl rozbít (`client/apply.lua`, `validLayers`).
- **Persistuj na serveru**, pokud má volba přežít restart: DisDev IPL používá key-value store resourcu, jeden klíč na každý změněný interiér (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Pohled na hráče** (návštěvník vidí výzdobu majitele): zapiš ze serveru `Player(src).state:set('myres:view', value, true)` a poslouchej s filtrem bagu `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Nevěř žádosti klienta o změnu stylu.** Pokud ji může hráč vyvolat (menu), před zápisem do bagu na serveru validuj, omez frekvenci a ověř vlastnictví.

## 3. Levná detekce „hráč je uvnitř“

Smyčku `Wait(0)` nepotřebuješ a rychlou smyčku obvykle nepotřebuješ vůbec.

**Varianta A: dotazuj se v pomalém ticku** a porovnávej handle, který tě zajímá:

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

Takto to dělá loader, který provozuje většina serverů (`lib/observers/interiorIdObserver.lua`, 500 ms), a `Apply.whileInside` v DisDev IPL (kontrola každých 500 ms, kreslení na každý snímek jen uvnitř).

**Varianta B: nejdřív filtruj podle vzdálenosti** (nejlepší, když máš mnoho interiérů). DisDev IPL vkládá každý interiér do mřížky 256 m, spí 1500 ms, když v 9 buňkách kolem hráče není žádný interiér, a probudí se na 250 ms jen tehdy, když se interiér poblíž hráče stále načítá (`client/watcher.lua`). V klidu je cena jedno přečtení pozice a devět vyhledání buněk každých 1,5 s.

**Pokud potřebuješ práci na každý snímek uvnitř** (kreslení, culling), spouštěj ji jen uvnitř a nech vlákno venku spát:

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

Toto vlákno vytvoř, když se hráč přiblíží, a nastav `state.stop = true`, když odejde.

## 4. Bezpečný teleport do interiéru

Teleport do dosud nenastreamovaného interiéru shodí hráče podlahou nebo do prázdna. Co dělá debug teleport DisDev IPL (`client/debug.lua`, `Debug.teleport`):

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

Nativy: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Pravidla, díky nimž je to robustní:

- **Vyžádej IPL před teleportem**, aby měl interiér šanci se nastreamovat (recept 1).
- **Každé čekání má timeout** (1 s pro zatmění, 5 s pro kolize). Teleport, který čeká donekonečna, hráče zasekne.
- **Při čekání pořád žádej o kolize** (volání `RequestCollisionAtCoord` uvnitř smyčky).
- Zatmívej a rozjasňuj: skryje to pop-in a „usazování“ interiéru.
- U interiéru s entity sety je aplikuj **po** příchodu, až bude `IsInteriorReady(interior)` (stránka 3), ne dříve.

> **Zatím neověřeno:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) jsou ve výzkumu DisDev IPL uvedeny jako užitečné k držení interiéru v paměti před aplikací setů daleko od hráče (výzkumné poznámky DisDev IPL, §5), ale ani dokumentace, ani náš kód neukazují přesné chování. DisDev IPL je dnes nepoužívá.

## 5. Názvy organizací a klubů na cedulích (render targety, scaleform)

Kanceláře CEO ukazují název organizace na nástěnné obrazovce; klubovny motorkářů ukazují název klubu na tabuli. Názvy **nejsou** entity sety: hra kreslí scaleform film na **pojmenovaný render target**, který je propojen s modelem rekvizity. DisDev IPL to dělá stejně jako herní skripty (`client/signage.lua`, hlavička: „am_mp_property_int“).

Definice ověřené proti hře (`shared/catalogue.lua`):

| Cedule | Render target | Model | Scaleform film | Metoda a parametry |
|---|---|---|---|---|
| Kancelář CEO | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; velký render target; kreslicí obdélník `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Klubovna motorkářů | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; velký render target; kreslicí obdélník `{0.0975, 0.105, 0.235, 0.35}` |

Argument `style` cedule kanceláře je celé číslo podle stylu kanceláře: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Posloupnost, jednou, když se hráč přiblíží k interiéru, který má text cedule:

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

A **každý snímek, jen když je hráč uvnitř** (použij `whileInside` z receptu 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Při odchodu: `SetScaleformMovieAsNoLongerNeeded(movie)` a `ReleaseNamedRendertarget('prop_ex_office_text')`, pokud jsi ho registroval.

Co se DisDev IPL naučilo na vlastní kůži:

- **Název render targetu existuje v celé hře jen jednou.** Dvě kanceláře sdílejí `prop_ex_office_text`. Rezervuj ho **počítadlem použití**, uvolni ho, až přestane poslední uživatel, a udělej to **okamžitě** při zastavení, nikdy z vlákna, které se probudí později: jinak se další cedule (teleport z jedné kanceláře do druhé) kreslí na právě uvolněný target (`client/signage.lua`, `Signage.claim` / `unclaim`; zapsáno také v poučeních studia, 13. 12. 2026).
- **Před registrací zkontroluj**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; uvolňuj jen to, co jsi registroval (`owned`).
- **Film načti jednou, kresli na každý snímek jen uvnitř.** DisDev IPL načítá, když je hráč v poloměru interiéru, a kreslí jen když `GetInteriorFromEntity` říká, že je uvnitř (kontrola každých 500 ms). Když není nastaven žádný text cedule, neběží nic.
- **Načítání scaleformu ošetři timeoutem** (5 s) a při selhání zaloguj jednou.
- **Text cedule je prostý text.** DisDev IPL odmítá `~`, `<` a `>` (formátovací kódy hry), aby název zvolený hráčem nemohl vložit formátování (README).
- **Verze cedule kanceláře v jiném loaderu** běží ve smyčce s `Wait(0)`, dokud je hráč v místě (výzkumné poznámky DisDev IPL, §2.6 bod 6). Vyhni se tomu.

Použité nativy, všechny v nativech: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Zatím neověřeno:** význam posledních dvou celočíselných parametrů `SET_ORGANISATION_NAME` a posledního parametru `DrawScaleformMovie` není v našich zdrojích zdokumentován (DisDev IPL předává `0, 0` a `0`, stejně jako hra). Názvy nočních klubů jsou entity sety, nikoli cedule (výzkumné poznámky DisDev IPL, §8).

## Časté chyby

- **Zápis state bagu z klienta**, nebo ze síťového eventu bez kontroly, kdo o to požádal.
- **Čtení `GlobalState[key]` uvnitř handleru změny** (stále drží starou hodnotu).
- **Zapomenuté počáteční čtení**: klient, který nastartuje po nastavení hodnoty, ukáže výchozí styl.
- **Trvalé vlákno `Wait(0)` „abych věděl, jestli je hráč uvnitř“.** Dotazuj se každých 500 ms a práci na každý snímek spouštěj jen uvnitř.
- **Nejdřív teleport, kolize až potom**, nebo čekání na kolize bez timeoutu.
- **Dvojí registrace render targetu** nebo uvolnění takového, který jiná cedule stále používá.
- **Nevrácení `SetTextRenderId` na výchozí target**: každé další volání kreslení pak jde na ceduli.
- **Načítání scaleform filmu každý snímek** místo jednou.

## Zdroje

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), nativy `kvp`
- nativy `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (soubory uvedené výše)
- Zdroj DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, jen ke čtení): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
