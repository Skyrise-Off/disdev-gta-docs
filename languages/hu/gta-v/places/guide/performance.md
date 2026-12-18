---
title: "Teljesítmény és jó gyakorlat"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 6
permalink: "/hu/gta-v/places/guide/performance.html"
description: "Egy interior-scriptnek semmibe sem szabad kerülnie, amikor senki sincs interior közelében, keveset, amikor valaki igen, és ott kell hagynia a világot, ahogy…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Teljesítmény és jó gyakorlat

Egy interior-scriptnek semmibe sem szabad kerülnie, amikor senki sincs interior közelében, keveset, amikor valaki igen, és ott kell hagynia a világot, ahogy találta, amikor leáll. Ez az oldal a szabályokat sorolja fel, mindegyikhez a követő kódmintával.

> Az alábbi számok a DisDev IPL saját tervezési céljaiból és a watcher tickjének offline benchmarkjából származnak, nem közzétett játékbeli mérésből. A játékbeli `resmon` értékeket még le kell mérni (**még nem ellenőrzött**, a DisDev IPL tervezési jegyzetekben szerepel). A megerősítéshez használd a `resmon`-t a saját szervereden.

## A szabályok

### 1. Nulla költség üresjáratban

Egy interior-script alapállapota az alvás. Az a ciklus, amely minden frame-ben felébred, hogy megkérdezze, „közel vagyok-e valamihez?”, a költséges resource szokásos oka.

- **Nincs `Wait(0)`, hacsak nem rajzolsz valamit abban a frame-ben.** Egy felirat kirajzolása, egy homlokzat cullingja és hasonló frame-enkénti native-ok jogosak; a pozícióellenőrzések nem.
- **Aludj sokáig, ha messze vagy.** A DisDev IPL 1500 ms-ot alszik, ha a játékos körüli 9 rácscellában (egyenként 256 m) nincs interior, és csak ezeket a cellákat olvassa (`client/watcher.lua`). Ennek a tick-nek egy offline benchmarkja körülbelül 0,006 ms-ot mért tickenként, vagyis körülbelül 0,00 ms-ot a `resmon`-ban (`AUDIT-PERF.md`).
- **Csak akkor aludj rövidebben, amíg valami töltődik**: 250 ms egy olyan interior közelében, amelyet a játék még nem töltött be, legfeljebb 20 másodpercig, aztán vissza az üresjáratba.
- **Egyáltalán ne legyen ciklus, ha semmi sincs beállítva.** A feliratszál csak akkor indul, ha van felirat-szöveg; a culling szál csak azoknak a bejegyzéseknek létezik, amelyeknek kell.

### 2. Frame-enkénti munka csak bent

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Ez az ellenőrzés nélkül egy csak távolsággal szűrt ciklus tovább rajzol, miközben a játékos az utcán áll a sugáron belül (4. oldal, 3. recept; `client/apply.lua`, `Apply.whileInside`).

### 3. Alkalmazd a különbséget, egyszer frissíts

- Hasonlítsd össze a célállapotot az `IsInteriorEntitySetActive` értékével, és csak azt változtasd, ami eltér (3. oldal).
- Kötegenként egy `RefreshInterior(interior)`, és egy sem, ha semmi sem változott.
- Csoportosítsd a szerver írásait: tickenként vagy legfeljebb 250 ms-onként egy state bag írás, akárhány változás történt (4. oldal, 2. recept).
- Az a hívás, amely semmit sem változtat, azonnal térjen vissza, és ne tegyen közzé semmit (a DisDev IPL API-ja figyelmen kívül hagyja a semmit sem változtató hívást; README).

### 4. Ne tölts be, amit a játékos nem lát

- A távoli jeleneteket tartsd alapból kikapcsolva (North Yankton, a Cayo Perico sziget: `northyankton = false`, `cayoperico = false` a `config.lua`-ban).
- Entity seteket, árnyalatokat és timecycle-öket **csak akkor kérj, amikor a játékos közel van** (maguk az IPL-ek korán kérve vannak, és a játék távolság szerint streameli őket; a setek közeledéskor lesznek alkalmazva). Ez a `client/watcher.lua` és a `client/apply.lua` felépítése.
- Hagyd ki azokat az interioreket, amelyeket a build nem tud megjeleníteni (1. oldal). Soha ne kérj hiányzó csomagot.

### 5. Ürítsd ki és add vissza

Mindent, amit regisztrálsz, ki- vagy resource-leálláskor vissza kell adni.

| Amit elvettél | Hogyan add vissza |
|---|---|
| Egy render target | `ReleaseNamedRendertarget(name)`, csak ha te regisztráltad, és amikor az utolsó használója is leáll (4. oldal) |
| Egy scaleform film | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Egy modell, amelyet kértél | `SetModelAsNoLongerNeeded(hash)` |
| Egy objektum, amelyet létrehoztál | `DeleteObject` / törlés az `onResourceStop`-ban |
| Egy IPL, amelyet eltávolítottál (egy „régi állapot”) | `RequestIpl(name)` újra, amikor az állapotod ki van kapcsolva (`client/apply.lua`: `removedIpls`) |
| Egy IPL, amelyet kértél | `RemoveIpl(name)`, amikor már nem kell, és csak a te kért neveidre |
| Egy szál | Egy `stop` flag, amelyet a szál olvas; kilépéskor állítsd be |
| Egy helyhez beállított világflag | A fordított flag (a DisDev IPL sziget- és prológus-minitérképe csak addig van bekapcsolva, amíg a játékos közel van, utána kikapcsolja, `client/specials.lua`) |

Resource-leálláskor vond vissza a módosításaidat (`onResourceStop`): a DisDev IPL leállítja a feliratait, és visszaadja, amit megváltoztatott (`Watcher.stop`, `Signage.stopAll`).

> **Még nem ellenőrzött:** hogy a játék maga kiüríti-e és újratölti-e az interiort, amikor a játékos elhagyja, nincs dokumentálva forrásainkban. A DisDev IPL feltételezi, hogy megteheti („a játék kiürítheti”), és visszatéréskor újra alkalmaz. Te is így tegyél, és ne gyorsítótárazd az entity set állapotot látogatások között.

### 6. Tartósítás

Az **szerver** birtokolja a kiválasztott állapotot, a **kliens** csak megjeleníti.

- A választást a szerver oldalon tárold: a DisDev IPL a resource kulcs-érték tárát használja, változott interiorokonként egy kulccsal, korlátozott méretben (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Kis állapothoz nincs szükség SQL-re; használd az adatbázisodat, ha az állapot egy játékoshoz vagy ingatlanhoz tartozik.
- Validáld, amit visszaolvasol: az ismeretlen id-kat és az érvénytelen értékeket figyelmen kívül hagyja, a rossz kulcsokat törli (`Persist.readAll`).
- **Ne** mentsd minden változásnál egy sorozatban. Debounce-olj, vagy csak az alapértelmezettől eltérő kulcsokat mentsd.
- A kliens sosem dönt a mentett állapotról.

### 7. Légy jó szomszéd

- **Szerverenként egy IPL-loader** (5. oldal).
- **Ne nyúlj olyan IPL-ekhez, amelyeket nem te kértél.** Kövesd a saját halmazodat.
- **Nincs játékfájl a resource-odban.** A DisDev IPL nem szállít Rockstar-fájlt: az IPL-eket, interioreket és entity seteket név szerint tölti be a játékos saját játékából.
- **Ne tedd a teszteket a kiszállított kliens részévé**; a debug eszközt tartsd alapból kikapcsolva és kikapcsolva költség nélkül (DisDev IPL: nem fut szál, ha a `disdev_ipl_debug` ki van kapcsolva).
- **Dokumentálj minden használt nevet** (IPL, set, archetype) a szükséges builddel, hogy a következő fejlesztőnek ne kelljen találgatnia.

## Mérés

- A `resmon true` az F8 konzolban megnyitja a resource-monitort (használat: `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); a kliensnek fejlesztői módban kell lennie). Nézd a resource-od CPU oszlopát, amikor az utcán, az ajtónál és bent állsz.
- Teszteld egy sorozatot (40 stílusváltás egymás után), hogy lásd, mibe kerülnek a változások, ne csak az egyenletes állapotot. Ezt a tervet írja elő a DisDev IPL teljesítményaudit.

> **Még nem ellenőrzött:** az audit terve a `profiler` parancsot is használja függvényszintű nézethez. Ez a parancs nincs a helyi FiveM-dokumentációnkban, ezért itt nem írjuk le; a hozzáadása előtt ellenőrizd a hivatalos dokumentációt.

## Gyakori hibák

- **`Wait(0)` a pozíció felismeréséhez.** Lassan kérdezz le, és a frame-enkénti munkát szűrd.
- **A katalógus minden interiorjának ellenőrzése minden tickben** a játékos körüli cellák helyett.
- **Setenként egy frissítés** kötegenkénti helyett.
- **A teljes állapot újratöltése, valahányszor a játékos mozog.** Alkalmazd a különbséget.
- **Render target, film, modell vagy szál kiszivárogtatása**, amikor a játékos elmegy vagy a resource leáll.
- **Olyan IPL-ek eltávolítása, amelyeket nem te kértél**, „takarítás” címén.
- **A mentett állapot írása a kliensről**, vagy mentés minden billentyűleütésnél.
- **Csak futásidejű értékek tartósítása** (handle-ök, szálazonosítók). Csak neveket és választásokat tartósíts.

## Források

- DisDev IPL forrás: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- DisDev IPL tervezési jegyzetek (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
