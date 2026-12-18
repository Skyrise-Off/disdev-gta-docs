---
title: "IPL-ek betöltése és eltávolítása"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 2
permalink: "/hu/gta-v/places/guide/loading-ipls.html"
description: "Egy IPL-t név szerint, a kliensről, három native-dal töltünk be. A nehéz rész nem a hívás: hanem annak tudása, mely IPL-ek tartoznak össze, melyeket kell…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPL-ek betöltése és eltávolítása

Egy IPL-t név szerint, a kliensről, három native-dal töltünk be. A nehéz rész nem a hívás: hanem annak tudása, mely IPL-ek tartoznak össze, melyeket kell eltávolítanod, és hogyan akadályozd meg, hogy több script visszacsinálja egymás munkáját. Ez az oldal a native-okat, a sorrendet, a régi épületek átlátszását megakadályozó „eltávolító” IPL-eket, és azt tárgyalja, mit árulnak el a játék saját scriptjei.

## A három native

| Native | Szignatúra | Oldal | Fájl |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | kliens | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | kliens | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | kliens | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Az oldal (csak kliens) a DisDev IPL kutatás native-táblájából származik, amelyet a native-adatbázissal vetettünk össze (DisDev IPL tervezési jegyzetek, §5; a native-adatbázis). A `natives-gta` oldalak csak a neveket és egy példát adnak, ezért az alábbi viselkedés az, amit a futó loaderek csinálnak.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

A fenti IPL-név az Arcadius iroda „gazdag” stílusa a DisDev IPL `data/mpexecutive.json` fájljából.

Amit a native-ok **nem** csinálnak meg helyetted:

- Az IPL-lista nincs a dokumentációban: a neveket adatexportokból szerzed. A DisDev IPL a katalógusában 895 címezhető IPL-nevet szállít (DisDev IPL tervezési jegyzetek, §7.6).
- Az IPL csak akkor létezik, ha a játékos játékában megvan a DLC. Régebbi buildnél a kérés semmi hasznosat nem tesz, ezért buildhez kösd (1. oldal).
- Mindkét általunk olvasott loader a kliens indulásakor minden szükséges IPL-re meghívja a `RequestIpl`-t, és hagyja, hogy a játék távolság szerint streamelje. A DisDev IPL megjegyzése: „requested for every enabled interior at start and after each change (the game streams them by distance)” (`client/apply.lua`).

## Sorrend és függőségek

A native-ok egyszerre egy nevet fogadnak, és nincs sorrendi garancia az interior-elhelyezés és a homlokzat között. Amit az általunk olvasott kód csinál:

1. **A kívánt állapot minden IPL-jét egy menetben kéri** (névtáblázat), majd hagyja a játékot streamelni. Egyik loadernél sem kellett `Wait` a hívások közé.
2. **Állapotot kér, aztán nyúl az interiorhoz.** Az entity setek és az árnyalatok csak olyan interioron állíthatók be, amely létezik és kész. Alkalmazásuk előtt ellenőrizd az `IsInteriorReady(interior)` értékét (3. oldal).
3. **Előbb eltávolít, aztán kéri a cserét**, ha két állapot kizárja egymást (lásd alább), így a régi elhelyezés sosem látszik az újjal együtt.

> **Még nem ellenőrzött:** egyik forrásunk sem mondja meg, hogy meghibásodhat-e a `RequestIpl` közvetlenül követő interior-native ugyanabban a frame-ben. Mindkét loader úgy kerüli el, hogy megvárja az `IsInteriorReady`-t. Tedd te is ugyanezt.

### Állapotmentesség: kövesd, mit töltöttél be

Az `IsIplActive` olcsó, és a gyakori segédfüggvény ez:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Ez a legtöbb szerver által használt loader segédfüggvénye (`lib/common.lua`, `EnableIpl` függvény). A DisDev IPL saját táblát vezet arról, mit kért, és a `RemoveIpl`-t csak a kért nevekre hívja, valamint az alább leírt kifejezett „remove” listákra. Az ok: ha két resource osztozik a világon, a „távolíts el mindent, ami az enyémnek látszik” eltöri a másikat.

> **Még nem ellenőrzött:** hogy ártalmatlan-e a `RequestIpl` ismételt hívása egy már betöltött IPL-re, nincs dokumentálva. Kerüld.

## Eltávolító IPL-ek: régi épületek, duplikátumok és lyukak

Néhány térképfrissítés lecserél egy épületet. Az új állapot egy IPL, a régi állapot pedig más IPL-ek, amelyeket **el kell távolítani**, különben átfedő geometriát (duplikátumokat), villogást kapsz, vagy az új interioron át látszik a régi.

Ellenőrzött példa a DisDev katalógusból (`data/basegame.json`, `world.fix.fibfountain` bejegyzés):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Jelentése: kérd az „eltávolító” elhelyezést, és vedd el a két építkezési IPL-t. Egy nagyobb példa (`data/mp2025_02.json`, `mansions.villa.vinewood` bejegyzés) kéri az új villát és a LOD-jait, és eltávolítja az eredeti kastélyt, az eredeti propokat, az eredeti korlátokat, a redőnyöket és az eredeti utakat:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

A DisDev IPL által alkalmazott szabályok (`client/apply.lua`, `Apply.iplPlan` és `Apply.syncIpls`):

- egy IPL-t, amelyet bármely aktív állapot kíván, soha nem távolít el egy másik (a kívánt nyer);
- a `remove`-ban szereplő IPL-t csak addig távolítja el, amíg az interiorja aktív, és **visszakéri**, amikor az interiort kikapcsolják;
- ugyanazon hely többi kizárólagos állapotának IPL-jeit eltávolítja, ha be vannak töltve (`exclusiveWith`), így egy helynek sosem lesz egyszerre két állapota.

### A „generic” IPL-csere (LOD-lyukak)

Néhány villának van egy „generic” IPL-je, amelyet el kell távolítani, amíg a játékos közel van, különben a LOD-ok elromlanak. Egy loader 200 m-en belül eltávolítja, azon túl pedig visszakéri. Ez kézzel írt szabály (`client/specials.lua`, `mansionGenericSwap` címke; a másik loadernek ugyanez a szabálya a `lib/observers/mansionCullHandler.lua` fájlban van, 1000 ms-os lekérdezéssel). Csak lassú tickben ellenőrzik, nem minden frame-ben.

## Mit csinálnak a játék saját scriptjei

A dekompilált játékscripteket csak tényekért olvastuk (kódot nem másolunk). A betöltésre vonatkozó ellenőrzött tények:

- Az interioreket futtató játékscriptek (például az `am_mp_biker_warehouse` a motoros laborokhoz) **entity seteket** kapcsolnak az interioron, és room timecycle-öket adnak hozzá; a kannabisznövény fázisai **kumulatívak** (1. fázis, majd 1 és 2, majd 1-től 3-ig) (DisDev IPL tervezési jegyzetek, §6.1, a FiveM-dokumentációból).
- A játék a szervezetek és klubok nevét scaleform filmekkel rajzolja render targetekre (4. oldal), olyan scriptekben, mint az `am_mp_property_int` (`client/signage.lua` fejléc).

> **Még nem ellenőrzött:** melyik IPL-eket kéri vagy távolítja el a freemode script a munkamenet indulásakor, és milyen sorrendben. Ezt a listát nem nyertük ki a dekompilált scriptekből (a fájlok nagyon nagyok; lásd a DisDev IPL kutatási jegyzetek §1 „Limite de cette session” részét). Ne támaszkodj erre vonatkozó állításra, amíg el nem olvasták.

## Gyakori hibák

- **Két resource ugyanazokat az IPL-eket tölti be** (egy klasszikus loader és a sajátod). Összeütköznek: az egyik eltávolítja, amit a másik kér. Egyetlen IPL-resource-ot futtass (5. oldal).
- **Olyan IPL eltávolítása, amelyet nem te kértél**, ami eltöri egy másik resource-ot vagy a térkép saját javító IPL-jeit.
- **Egy csere remove listájának elfelejtése**, majd dupla épület vagy az eredeti homlokzat átlátszása az új mögül.
- **IPL kérése olyan buildre, amelyen nincs meg**, majd „üres” interior debuggolása (5. oldal).
- **Egy kizárólagos állapot vissza nem adása**: egy irodastílus váltása pusztán az új IPL kérésével betöltve hagyja a régit. Előbb a régi stílus IPL-jét távolítsd el.
- **Mindent betölteni minden játékosnak**, a távoli jeleneteket is (North Yankton, Cayo Perico sziget). A DisDev IPL ezeket alapból kikapcsolva tartja (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Források

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- DisDev IPL tervezési jegyzetek
- DisDev IPL forrás: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, a DisDev IPL katalógusformátum
- `bob74_ipl` (MIT, csak olvasva): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- a FiveM-dokumentáció
