---
title: "Receptek"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 4
permalink: "/hu/gta-v/places/guide/recipes.html"
description: "Öt rövid, kipróbált mintájú recept: ingatlan betöltése stílussal, a stílus váltása mindenkinek a szerverről, a „a játékos bent van” felismerése…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Receptek

Öt rövid, kipróbált mintájú recept: ingatlan betöltése stílussal, a stílus váltása mindenkinek a szerverről, a „a játékos bent van” felismerése képkockánkénti ciklus nélkül, biztonságos teleportálás, valamint szervezet- vagy klubnév kirajzolása a feliratra. A kódrészletek a DisDev IPL által csináltak lerövidített változatai; feltételezik a 3. oldal `setActive` segédfüggvényét.

## 1. Ingatlan betöltése stílussal (kliens)

Példa: az Arcadius CEO iroda. Minden stílus egy IPL (a nevek a DisDev IPL `data/mpexecutive.json` fájljából).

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

Előbb a build ellenőrzése: ehhez az irodához 1604-es vagy magasabb build kell (`minBuild` a katalógusban).

## 2. A stílus váltása futásidőben, mindenkinek

Azt akarod, hogy a **szerver** döntsön (admin parancs, vásárlás, job esemény), és **minden** kliens, a későn csatlakozók is, ezt mutassa.

### State bag vagy esemény?

| | State bag (`GlobalState`) | Hálózati esemény |
|---|---|---|
| Későn csatlakozók | Kiolvassák az aktuális értéket (a DisDev IPL egyszer olvassa a kliens indulásakor) | Lemaradnak róla, hacsak nem küldöd újra csatlakozáskor |
| Több változás egy tickben | Te választod meg, mikor írsz (a DisDev IPL csoportosítja az írásokat, lásd alább) | Mindegyikhez egy esemény |
| `sv_stateBagStrictMode true` | Csak a szerver ír: ez az, amit akarsz | Nem érinti |

Egy **megosztott, tartós világállapotra** a state bag illik jobban. Esemény egyszeri hatásokra való. Források: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (a global state „server-set, client-read”; `sv_stateBagStrictMode` esetén csak a szerver módosíthat egy state bagot).

### Szerver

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

### Kliens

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

A DisDev IPL-ből érdemes átvenni:

- **A handler az új `value`-t argumentumként kapja.** „The old value is still stored in the state bag at the time this callback executes” ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): ne olvasd a `GlobalState[...]`-t a handleren belül.
- **Az aktuális értéket egyszer olvasd ki induláskor** (`GlobalState['...']`), aztán kövesd a változásokat (`client/main.lua`).
- **Vonj össze változásokat.** A DisDev IPL legfeljebb 250 ms-onként ír a bagbe, a kliens pedig tickenként egy szinkront kér, akárhány dolog változott (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Mindkét oldalon validálj.** A kliens minden id-t és választást a saját katalógusa ellen ellenőriz, hogy egy hamisított vagy eltérő bag ne törhesse el (`client/apply.lua`, `validLayers`).
- **Tartósítsd a szerveren**, ha a választásnak túl kell élnie egy újraindítást: a DisDev IPL a resource kulcs-érték tárát használja, változott interiorokonként egy kulccsal (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Játékosonkénti nézet** (egy látogató a tulajdonos dekorját látja): a szerverről írd a `Player(src).state:set('myres:view', value, true)` hívást, és a `('player:%d'):format(GetPlayerServerId(PlayerId()))` bag-szűrővel figyelj (`client/main.lua`).
- **Ne bízz egy kliens stílusváltási kérésében.** Ha egy játékos kiválthatja (menü), a bag írása előtt a szerveren validálj, korlátozd a gyakoriságot, és ellenőrizd a tulajdonjogot.

## 3. A „a játékos bent van” olcsó felismerése

Nincs szükséged `Wait(0)` ciklusra, és gyors ciklusra is ritkán van szükség.

**A opció: lekérdezés lassú tickben**, a számodra fontos handle összehasonlításával:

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

Ez a legtöbb szerver által futtatott loader mintája (`lib/observers/interiorIdObserver.lua`, 500 ms), valamint a DisDev IPL `Apply.whileInside` függvényéé (500 ms-onként ellenőriz, frame-enként csak bent rajzol).

**B opció: előbb távolság szerinti szűrés** (a legjobb, ha sok interiorod van). A DisDev IPL minden interiort egy 256 m-es rácsba tesz, 1500 ms-ot alszik, ha a játékos körüli 9 cellában nincs interior, és csak akkor ébred 250 ms-ra, amíg a játékos közelében lévő interior még töltődik (`client/watcher.lua`). Nyugalmi állapotban a költség egy pozícióolvasás és kilenc cellakeresés 1,5 másodpercenként.

**Ha frame-enkénti munka kell bent** (rajzolás, culling), csak bent futtasd, és kint hagyd aludni a szálat:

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

Ezt a szálat akkor hozd létre, amikor a játékos közel ér, és állítsd `state.stop = true`-ra, amikor távozik.

## 4. Biztonságos teleportálás egy interiorba

Egy még nem streamelt interiorba teleportálva a játékos átesik a padlón vagy egy ürességbe kerül. Amit a DisDev IPL debug teleportja csinál (`client/debug.lua`, `Debug.teleport`):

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

Native-ok: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Szabályok, amelyek robusztussá teszik:

- **Az IPL-t a teleport előtt kérd**, hogy az interiornak legyen esélye streamelődni (1. recept).
- **Minden várakozásnak van időkorlátja** (1 mp a elhalványításra, 5 mp az ütközésre). Az örökké váró teleport lefagyasztja a játékost.
- **Várakozás közben folyamatosan kérj ütközést** (a `RequestCollisionAtCoord` hívás a cikluson belül).
- Elhalványítás és visszahalványítás: elrejti a megjelenő elemeket és az interior „beállását”.
- Entity setekkel rendelkező interiornál **érkezés után** alkalmazd őket, amint az `IsInteriorReady(interior)` igaz (3. oldal), ne előtte.

> **Még nem ellenőrzött:** a `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) a DisDev IPL kutatásában hasznosként szerepel egy interior memóriában tartására, mielőtt a játékostól távol alkalmazol seteket (DisDev IPL kutatási jegyzetek, §5), de sem a dokumentáció, sem a kódunk nem mutatja a pontos viselkedést. A DisDev IPL ma nem használja.

## 5. Szervezet- és klubnevek a feliratokon (render targetek, scaleform)

A CEO irodák a szervezet nevét egy falképernyőn mutatják; a motoros klubházak a klub nevét egy táblán. A nevek **nem** entity setek: a játék egy scaleform filmet rajzol egy **elnevezett render targetre**, amely egy prop modellhez van kötve. A DisDev IPL úgy csinálja, ahogy a játékscriptek (`client/signage.lua`, fejléc: „am_mp_property_int”).

A játékkal ellenőrzött definíciók (`shared/catalogue.lua`):

| Felirat | Render target | Modell | Scaleform film | Metódus és paraméterek |
|---|---|---|---|---|
| CEO iroda | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; nagy render target; rajzolási téglalap `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Motoros klubház | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; nagy render target; rajzolási téglalap `{0.0975, 0.105, 0.235, 0.35}` |

Az irodafelirat `style` argumentuma irodastílusonként egy egész szám: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

A sorrend, egyszer, amikor a játékos olyan interior közelébe ér, amelynek van felirat-szövege:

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

És **minden frame-ben, csak amíg a játékos bent van** (használd a 3. recept `whileInside` függvényét):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Távozáskor: `SetScaleformMovieAsNoLongerNeeded(movie)` és `ReleaseNamedRendertarget('prop_ex_office_text')`, ha te regisztráltad.

Amit a DisDev IPL a nehezebb úton tanult meg:

- **Egy render target neve a teljes játékban egyszer létezik.** Két iroda osztozik a `prop_ex_office_text`-en. Foglald le **használatszámlálóval**, csak akkor engedd el, amikor az utolsó használó is leáll, és **azonnal** állj le, soha ne egy később ébredő szálból: különben a következő felirat (teleport egyik irodából a másikba) egy éppen elengedett targetre rajzol (`client/signage.lua`, `Signage.claim` / `unclaim`; a stúdió tanulságai között is rögzítve, 2026. 12. 13.).
- **Regisztrálás előtt ellenőrizz**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; csak azt engedd el, amit te regisztráltál (`owned`).
- **A filmet egyszer töltsd be, frame-enként csak bent rajzolj.** A DisDev IPL akkor tölt, amikor a játékos az interior sugarán belül van, és csak akkor rajzol, ha a `GetInteriorFromEntity` szerint bent van (500 ms-onként ellenőrizve). Semmi sem fut, ha nincs beállítva felirat-szöveg.
- **A scaleform betöltésnek legyen időkorlátja** (5 mp), és hiba esetén egyszer naplózz.
- **A felirat szövege egyszerű szöveg.** A DisDev IPL elutasítja a `~`, `<` és `>` karaktereket (játékbeli formázókódok), így egy játékos által választott név nem injektálhat formázást (README).
- **Egy másik loader változata** az irodafeliratból `Wait(0)`-val ciklizál, amíg a játékos a helyen van (DisDev IPL kutatási jegyzetek, §2.6 6. pont). Kerüld.

Használt native-ok, mind a native-ok között: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Még nem ellenőrzött:** a `SET_ORGANISATION_NAME` utolsó két egész paraméterének és a `DrawScaleformMovie` utolsó paraméterének jelentése nincs dokumentálva forrásainkban (a DisDev IPL `0, 0`-t és `0`-t ad át, ahogy a játék). Az éjszakai klubok nevei entity setek, nem felirat (DisDev IPL kutatási jegyzetek, §8).

## Gyakori hibák

- **A state bag írása a kliensről**, vagy egy net eseményből anélkül, hogy ellenőriznéd, ki kérte.
- **A `GlobalState[key]` olvasása a változáskezelőn belül** (még a régi értéket tartja).
- **A kezdeti olvasás elfelejtése**: az a kliens, amely az érték beállítása után indul, az alapértelmezett stílust mutatja.
- **Állandó `Wait(0)` szál a „bent van-e a játékos” megtudásához.** 500 ms-onként kérdezz le, és a frame-enkénti munkát csak bent futtasd.
- **Előbb teleportálni, utána kérni az ütközést**, vagy időkorlát nélkül várni az ütközésre.
- **Egy render target kétszeri regisztrálása**, vagy olyan elengedése, amelyet egy másik felirat még használ.
- **A `SetTextRenderId` alapértelmezett targetre vissza nem adása**: ekkor minden más rajzolási hívás a feliratra kerül.
- **Egy scaleform film betöltése minden frame-ben** egyszeri helyett.

## Források

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (a fent megnevezett fájlok)
- DisDev IPL forrás: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, csak olvasva): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
