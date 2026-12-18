---
title: "Entity set-ek, árnyalatok és stílusok"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 3
permalink: "/hu/gta-v/places/guide/entity-sets-and-styles.html"
description: "Amint egy interior létezik, a kinézete főként entity setek listája, amelyeket be- és kikapcsolsz, némelyikhez pedig egy árnyalat (tint) is tartozik. Ez az…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity set-ek, árnyalatok és stílusok

Amint egy interior létezik, a kinézete főként **entity setek** listája, amelyeket be- és kikapcsolsz, némelyikhez pedig egy **árnyalat** (tint) is tartozik. Ez az oldal az interior handle megkeresését, a setek kapcsolását, színezését, azt, mikor kell a `RefreshInterior`, és a számozott setek mintáját (`cash_set_01`-től `cash_set_24`-ig) tárgyalja.

## Az interior handle megkeresése

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Szignatúra | Megjegyzés | Fájl |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | „Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0.” Az interioron **belüli** pontot használj. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Ugyanaz, de megadod az interior típusnevét. A dokumentáció megjegyzi, hogy a `GetInteriorAtCoords` típus nélkül ugyanezt az eredményt adja. Csak akkor használd, ha egy közös helyen egy konkrét archetype-ot akarsz megcélozni. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0`, ha az entitás kint van. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Védelem az elavult handle-ök ellen. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Az interior eléggé betöltődött ahhoz, hogy módosítani lehessen. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Pozíció és archetype-névhash; ezzel ellenőrizheted, melyik interiort kaptad (5. oldal). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Megjegyzések futó kódból:

- Luában az utolsó native két értéket ad vissza: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- A `GetInteriorAtCoords` `0`-t adhat, amíg az interior még streamelődik. A DisDev IPL watchere egyszerűen 250 ms-onként újra próbálja, amíg a játékos a közelben van, legfeljebb 20 másodpercig, majd visszatér az üresjárati tickhez (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Koordinátát egy **szoba közepén** válassz, ne falon vagy az ajtóban. A DisDev katalógusa minden bejegyzéshez „az interioron belüli pontot” használ (DisDev IPL kutatási jegyzetek, §7).

> **Még nem ellenőrzött:** a fenti native-oldalak semmit sem mondanak az `interiorType` string szemantikájáról. A dokumentációs megjegyzés példákat sorol (`"V_Michael"`, `"V_Franklins"`...), de a DisDev IPL kódja elkerüli ezt a native-ot, és a `GetInteriorAtCoords`-ot használja archetype-ellenőrzéssel.

## Entity setek kapcsolása

| Native | Szignatúra | Fájl |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Mind kliensoldali. A set nevek egyszerű stringek, amelyek egy interiorhoz tartoznak (`walls_01`, `furnishings_02`, `cash_set_03`). A nevek nincsenek megosztva az interiorok között; ugyanaz a név több interiorban is létezhet.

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

Miért ellenőrizzük előbb az `IsInteriorEntitySetActive` értékét: így a kódod **idempotens**. Ugyanannak az állapotnak a kétszeri alkalmazása nem jelent változást, és ami még fontosabb, eldöntheted, kell-e egyáltalán frissítés.

### A stílusok általában „kizárólagos csoportok”

Egy interior „stílusa” (téglafal vagy sima fal, három berendezési csomag) a gyakorlatban entity setek olyan csoportja, amelyből **egynek** be kell lennie kapcsolva. A többit mindig kapcsold ki:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

A „kikapcsolós” fél kihagyása a leggyakoribb oka annak, hogy két falstílus rajzolódik egymásra.

## Árnyalatok (tint)

Néhány entity set színindexet fogad el.

| Native | Szignatúra | Fájl |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

A dokumentációs fájl a régebbi native-névről kapta a nevét (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Ugyanez a native a native-adatbázisban `SET_INTERIOR_ENTITY_SET_TINT_INDEX` néven szerepel (a native-adatbázis); a DisDev IPL kutatás szerint ezen a néven a FiveM 877-es buildjében került bevezetésre, és megjegyzi, hogy a citizenfx native-dokumentáció még a `_COLOR` nevet listázza (DisDev IPL kutatási jegyzetek, §5). **Luában mindkét általunk olvasott loader a `SetInteriorEntitySetColor`-t hívja**, és működik. Ha a linted vagy a szerkesztőd csak a `SetInteriorEntitySetTintIndex`-et ismeri, a szignatúra ugyanaz.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Amit érdemes megjegyezni:

- A színindex egy **interiorspecifikus palettaindex**, nem RGB-érték. Az érvényes tartomány az interiortól függ: a DisDev IPL bejegyzésenként `max` értéket tárol (3 a Vinewood villához a `data/mp2025_02.json`-ban, 9 a motoros klubház falaihoz).
- **Előbb aktiváld a setet, aztán színezd.** Mindkét általunk olvasott loader ebben a sorrendben csinálja. Hogy egy inaktív set színezése megmarad-e, nincs dokumentálva (**még nem ellenőrzött**; a DisDev IPL saját kutatása a villa stílusainál „játékban ellenőrizendő” jelzést ad).
- **Nincs olyan native, amely visszaolvasná az árnyalatot.** Az általad beállított értéket tartsd a saját táblázatodban (DisDev IPL kutatási jegyzetek, §5).
- A rossz típus átadása néma: az egyik loader a set neve helyére egy boolean-t adott át, és az árnyalat sosem lett alkalmazva (DisDev IPL kutatási jegyzetek, §2.6 2. pont).

## Mikor kell a `RefreshInterior`?

A [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0)-hez nincs leírás. Amit az általunk olvasott kód következetesen csinál:

- Az aktiválások, deaktiválások és színváltások **egy köteg** után **egyszer** hívd meg az interiorra.
- A `SetInteriorRoomTimecycle` után is hívd meg ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) a példájában mutatja).
- Ne hívd, ha semmi sem változott. A DisDev IPL összehasonlítja a célállapotot az aktívval, és csak akkor hívja a `RefreshInterior`-t, ha valami megváltozott (`client/apply.lua`, `Apply.interior`).
- Ne hívd minden frame-ben, és ne egyedi változtatások ciklusában.

> **Még nem ellenőrzött:** a pontos működés (mit épít újra a frissítés) és a költsége. Egy DisDev kutatási jegyzet a `RefreshInterior` vizuális költségét mérés nélkülinek jelöli: egy nagy set eltávolítása és visszaállítása villogtathatja az interiort (a FiveM-dokumentáció, „játékban ellenőrizendő”). Ha egy dekort animálsz, inkább kis mozgatható objektumokat spawnolj, mint hogy egy nagy entity setet kapcsolgass.

## Számozott setek: a `cash_set_01`-től `cash_set_24`-ig minta

Több interior olyan setcsaládot kínál, amelyek csak egy számban különböznek. A CEO irodákban van `cash_set_01`-től `cash_set_24`-ig; a „swag” propok három töltöttségi szinten jönnek (`swag_art`, `swag_art2`, `swag_art3`). A neveket generáld, ne gépeld be:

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

Hogy a cash setek **kumulatívak-e** (a 03-as set tartalmazza a 01-est és a 02-est), vagy mind külön kupac, azt forrásaink **nem erősítik meg** (a DisDev IPL mindegyiket független opcióként modellezi, és azt mondja, hogy a szintenkénti logika megerősítéséhez a játékscriptek kellenek: **még nem ellenőrzött**). A fenti kód az `n <= level` feltételt „kupacok mutatása a szintig” értelemben kezeli, ami megjelenítési döntés, nem állítás a játékról.

Ahol a kumulatív viselkedés **ellenőrzött**:

- Motoros klubház rejtekhelyek: három szint, kumulatív: a 2. szint = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, `stash_meth` variáns; a FiveM-dokumentáció, §3).
- Kannabiszfarm növényfázisai: 1. fázis, majd 1 és 2, majd 1-től 3-ig (DisDev IPL kutatási jegyzetek, §6.1).
- Kokainlabor: a játék a fejlesztett laborhoz a `table_equipment` **és** a `table_equipment_upgrade` setet együtt kapcsolja be; egy másik loader az egyiket a másikkal váltja fel (DisDev IPL kutatási jegyzetek, §6.1).

## Room timecycle-ök (opcionális)

Egy szoba fényének árnyalásához (a DisDev IPL ezt néhány labornál megteszi):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Mind a három a native-ok között van. A timecycle modifierek nevét használat előtt ellenőrizd a játékadatokban (a játékadatok).

## Gyakori hibák

- **Az utcán lévő koordináta használata** az interior mellett: a `GetInteriorAtCoords` `0`-t ad vissza.
- **Setek alkalmazása az `IsInteriorReady` előtt.** Mindkét általunk olvasott loader előbb érvényes, kész handle-re vár; a túl korai hívás hatása nincs dokumentálva (**még nem ellenőrzött**), ezért ne támaszkodj rá.
- **Egy kizárólagos csoport többi tagjának ki nem kapcsolása**, ami két stílust eredményez egyszerre.
- **24 setnév kézzel gépelése** és egy elírása. Generáld őket.
- **Setenként egy `RefreshInterior`**: kötegelj, aztán egyszer frissíts.
- **Mindent újra alkalmazni, valahányszor a játékos mozog.** A **különbséget** alkalmazd, és csak ha valami megváltozott.
- **Setek alkalmazása olyan interiorra, amely nem a tiéd** (egy egyedi MLO ugyanazon a helyen): előbb ellenőrizd az archetype-ot (5. oldal).
- **Az állapot tartósságának várása.** Az entity setek futásidejű állapotok a kliensen. A DisDev IPL elfelejti, amit alkalmazott, amikor a játékos elmegy („a játék kiürítheti”), és visszatéréskor újra alkalmazza (`client/apply.lua`, `Apply.forget`). Te is így tegyél (6. oldal).

## Források

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- a native-adatbázis
- DisDev IPL forrás: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- DisDev IPL tervezési jegyzetek, `bob74_ipl` (MIT, csak olvasva): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
