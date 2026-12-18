---
title: "Przepisy"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 4
permalink: "/pl/gta-v/places/guide/recipes.html"
description: "Pięć krótkich przepisów opartych na sprawdzonych wzorcach: załadowanie nieruchomości ze stylem, przełączenie stylu dla wszystkich z serwera, wykrycie \"gracz…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Przepisy

Pięć krótkich przepisów opartych na sprawdzonych wzorcach: załadowanie nieruchomości ze stylem, przełączenie stylu dla wszystkich z serwera, wykrycie "gracz jest w środku" bez pętli w każdej klatce, bezpieczna teleportacja do środka oraz narysowanie nazwy organizacji lub klubu na szyldzie. Fragmenty to skrócone wersje tego, co robi DisDev IPL; zakładają helpery `setActive` ze strony 3.

## 1. Załaduj nieruchomość ze stylem (klient)

Przykład: biuro CEO Arcadius. Każdy styl to jeden IPL (nazwy z `data/mpexecutive.json` w DisDev IPL).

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

Najpierw sprawdź build: to biuro wymaga buildu 1604 lub wyższego (`minBuild` w katalogu).

## 2. Przełącz styl w czasie działania, dla wszystkich

Chcesz, żeby decydował **serwer** (komenda admina, zakup, event pracy), a **każdy** klient, także ten, który dołączy później, to pokazał.

### State bag czy event?

| | State bag (`GlobalState`) | Event sieciowy |
|---|---|---|
| Gracze dołączający później | Odczytują bieżącą wartość (DisDev IPL odczytuje ją raz przy starcie klienta) | Nie dostaną jej, jeśli nie wyślesz ponownie przy dołączeniu |
| Kilka zmian w jednym takcie | Sam wybierasz, kiedy zapisać (DisDev IPL grupuje zapisy, zob. niżej) | Jeden event na każdą |
| `sv_stateBagStrictMode true` | Zapisuje tylko serwer: tego właśnie chcesz | Bez wpływu |

Dla **współdzielonego, trwałego stanu świata** lepszy jest state bag. Eventu używaj do efektów jednorazowych. Źródła: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (stan globalny jest "server-set, client-read"; przy `sv_stateBagStrictMode` tylko serwer może modyfikować state bag).

### Serwer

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

Szczegóły warte skopiowania z DisDev IPL:

- **Handler dostaje nową `value` jako argument.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): nie czytaj `GlobalState[...]` wewnątrz handlera.
- **Odczytaj bieżącą wartość raz przy starcie** (`GlobalState['...']`), a potem śledź zmiany (`client/main.lua`).
- **Łącz zmiany.** DisDev IPL zapisuje bag najwyżej raz na 250 ms, a klient żąda jednej synchronizacji na takt, niezależnie od liczby zmian (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Waliduj po obu stronach.** Klient sprawdza każdy identyfikator i wybór względem własnego katalogu, więc sfałszowany lub niedopasowany bag nie może go zepsuć (`client/apply.lua`, `validLayers`).
- **Zapisuj trwale na serwerze**, jeśli wybór ma przetrwać restart: DisDev IPL używa magazynu klucz-wartość resource'a, jeden klucz na zmieniony interior (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Widok dla pojedynczego gracza** (odwiedzający widzi wystrój właściciela): zapisz z serwera `Player(src).state:set('myres:view', value, true)` i nasłuchuj z filtrem bagu `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Nie ufaj żądaniu klienta zmiany stylu.** Jeśli gracz może to wywołać (menu), zwaliduj, ogranicz częstotliwość i sprawdź własność na serwerze, zanim zapiszesz bag.

## 3. Wykryj tanio, że "gracz jest w środku"

Nie potrzebujesz pętli `Wait(0)` i rzadko potrzebujesz jakiejkolwiek szybkiej pętli.

**Opcja A: odpytywanie w wolnym takcie**, porównując interesujący cię uchwyt:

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

To wzorzec loadera, którego używa większość serwerów (`lib/observers/interiorIdObserver.lua`, 500 ms) oraz `Apply.whileInside` w DisDev IPL (sprawdzanie co 500 ms, rysowanie w każdej klatce tylko w środku).

**Opcja B: najpierw bramkuj odległością** (najlepsza przy wielu interiorach). DisDev IPL umieszcza każdy interior w siatce 256 m, śpi 1500 ms, gdy w 9 komórkach wokół gracza nie ma żadnego interioru, i budzi się do 250 ms tylko wtedy, gdy interior blisko gracza wciąż się ładuje (`client/watcher.lua`). W spoczynku koszt to jeden odczyt pozycji i dziewięć sprawdzeń komórek co 1,5 s.

**Jeśli potrzebujesz pracy w każdej klatce w środku** (rysowanie, culling), uruchamiaj ją tylko wtedy, gdy jesteś w środku, a na zewnątrz pozwól wątkowi spać:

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

Utwórz ten wątek, gdy gracz się zbliży, i ustaw `state.stop = true`, gdy odejdzie.

## 4. Bezpiecznie teleportuj do interioru

Teleportacja do jeszcze niewystrumieniowanego interioru wrzuca gracza pod podłogę lub w pustkę. Co robi debugowa teleportacja DisDev IPL (`client/debug.lua`, `Debug.teleport`):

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

Natywki: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Zasady, które to uodparniają:

- **Zażądaj IPL-a przed teleportacją**, żeby interior miał szansę się wystrumieniować (przepis 1).
- **Każde oczekiwanie ma limit czasu** (1 s dla wygaszenia, 5 s dla kolizji). Teleportacja, która czeka w nieskończoność, zawiesza gracza.
- **Ciągle żądaj kolizji** podczas oczekiwania (wywołanie `RequestCollisionAtCoord` wewnątrz pętli).
- Wygaszaj i rozjaśniaj ekran: ukrywa to pojawianie się obiektów i "osiadanie" interioru.
- Dla interioru z entity setami stosuj je **po** przybyciu, gdy `IsInteriorReady(interior)` (strona 3), a nie wcześniej.

> **Jeszcze niezweryfikowane:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) są wymienione w badaniach DisDev IPL jako przydatne do trzymania interioru w pamięci przed zastosowaniem setów z dala od gracza (notatki badawcze DisDev IPL, §5), ale ani dokumentacja, ani nasz kod nie pokazują dokładnego zachowania. Obecnie nieużywane w DisDev IPL.

## 5. Nazwy organizacji i klubów na szyldach (render targety, scaleform)

Biura CEO pokazują nazwę organizacji na ściennym ekranie; kluby motocyklistów pokazują nazwę klubu na tablicy. Nazwy **nie** są entity setami: gra rysuje film scaleform na **nazwanym render targecie** powiązanym z modelem propa. DisDev IPL robi to tak jak skrypty gry (`client/signage.lua`, nagłówek: "am_mp_property_int").

Definicje sprawdzone w grze (`shared/catalogue.lua`):

| Szyld | Render target | Model | Film scaleform | Metoda i parametry |
|---|---|---|---|---|
| Biuro CEO | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; duży render target; prostokąt rysowania `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Klub motocyklistów | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; duży render target; prostokąt rysowania `{0.0975, 0.105, 0.235, 0.35}` |

Argument `style` szyldu biura to liczba całkowita przypisana stylowi biura: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Sekwencja, raz, gdy gracz zbliża się do interioru z tekstem szyldu:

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

Oraz **w każdej klatce, tylko gdy gracz jest w środku** (użyj `whileInside` z przepisu 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Przy wyjściu: `SetScaleformMovieAsNoLongerNeeded(movie)` i `ReleaseNamedRendertarget('prop_ex_office_text')`, jeśli go zarejestrowałeś.

Czego DisDev IPL nauczył się na własnej skórze:

- **Nazwa render targetu istnieje w całej grze tylko raz.** Dwa biura dzielą `prop_ex_office_text`. Rezerwuj go **licznikiem użyć**, zwalniaj dopiero, gdy przestanie go używać ostatni, i rób to **natychmiast** przy zatrzymaniu, nigdy z wątku, który obudzi się później: inaczej następny szyld (teleportacja z jednego biura do drugiego) rysuje na właśnie zwolnionym targecie (`client/signage.lua`, `Signage.claim` / `unclaim`; zapisane też w lekcjach studia, 13/12/2026).
- **Sprawdzaj przed rejestracją**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; zwalniaj tylko to, co zarejestrowałeś (`owned`).
- **Ładuj film raz, rysuj w każdej klatce tylko w środku.** DisDev IPL ładuje, gdy gracz jest w promieniu interioru, i rysuje tylko wtedy, gdy `GetInteriorFromEntity` mówi, że jest w środku (sprawdzane co 500 ms). Nic nie działa, gdy tekst szyldu nie jest ustawiony.
- **Ustaw limit czasu ładowania scaleform** (5 s) i zaloguj raz, jeśli się nie uda.
- **Tekst szyldu to zwykły tekst.** DisDev IPL odrzuca `~`, `<` i `>` (kody formatowania gry), żeby nazwa wybrana przez gracza nie mogła wstrzyknąć formatowania (README).
- **Wersja szyldu biura z innego loadera** kręci się w pętli `Wait(0)`, dopóki gracz jest w miejscu (notatki badawcze DisDev IPL, §2.6 punkt 6). Unikaj tego.

Użyte natywki, wszystkie w natywkach: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Jeszcze niezweryfikowane:** znaczenie dwóch ostatnich parametrów całkowitych `SET_ORGANISATION_NAME` i ostatniego parametru `DrawScaleformMovie` nie jest udokumentowane w naszych źródłach (DisDev IPL przekazuje `0, 0` i `0`, tak jak gra). Nazwy klubów nocnych to entity sety, a nie szyld (notatki badawcze DisDev IPL, §8).

## Częste błędy

- **Zapisywanie state bagu z klienta** lub z net eventu bez sprawdzenia, kto o to poprosił.
- **Odczytywanie `GlobalState[key]` wewnątrz handlera zmiany** (nadal trzyma starą wartość).
- **Pominięcie początkowego odczytu**: klient, który wystartuje po ustawieniu wartości, pokazuje styl domyślny.
- **Stały wątek `Wait(0)` "żeby wiedzieć, czy gracz jest w środku".** Odpytuj co 500 ms, a pracę w każdej klatce uruchamiaj tylko w środku.
- **Najpierw teleportacja, potem żądanie kolizji**, albo czekanie na kolizję bez limitu czasu.
- **Dwukrotna rejestracja render targetu** lub zwolnienie takiego, którego jeszcze używa inny szyld.
- **Niezwrócenie `SetTextRenderId` na domyślny target**: wtedy każde inne rysowanie trafia na szyld.
- **Ładowanie filmu scaleform w każdej klatce** zamiast raz.

## Źródła

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natywki `kvp`
- natywki `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (pliki wymienione wyżej)
- Źródło DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, tylko do odczytu): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
