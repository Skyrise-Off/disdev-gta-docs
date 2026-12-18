---
title: "Ładowanie i usuwanie IPL-i"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 2
permalink: "/pl/gta-v/places/guide/loading-ipls.html"
description: "IPL ładuje się po nazwie, po stronie klienta, trzema natywkami. Trudne nie są same wywołania, tylko wiedza, które IPL-e pasują do siebie, które trzeba…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ładowanie i usuwanie IPL-i

IPL ładuje się po nazwie, po stronie klienta, trzema natywkami. Trudne nie są same wywołania, tylko wiedza, które IPL-e pasują do siebie, które trzeba usunąć i jak zapobiec temu, by kilka skryptów nie cofało nawzajem swoich zmian. Ta strona opisuje natywki, kolejność, IPL-e "remove", które nie pozwalają starym budynkom prześwitywać, oraz to, co mówią nam skrypty samej gry.

## Trzy natywki

| Natywka | Sygnatura | Strona | Plik |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | klient | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | klient | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | klient | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Strona (tylko klient) pochodzi z tabeli natywek z badań DisDev IPL, sprawdzonej w bazie natywek (notatki projektowe DisDev IPL, §5; baza natywek). Strony w `natives-gta` podają tylko nazwy i jeden przykład, więc zachowanie opisane niżej to to, co robią działające loadery.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Powyższa nazwa IPL-a to "bogaty" styl biura Arcadius z `data/mpexecutive.json` w DisDev IPL.

Czego natywki **nie** robią za ciebie:

- Listy IPL-i nie ma w dokumentacji: nazwy bierzesz ze zrzutów danych. DisDev IPL dostarcza w katalogu 895 adresowalnych nazw IPL (notatki projektowe DisDev IPL, §7.6).
- IPL istnieje tylko wtedy, gdy gra gracza ma dane DLC. Na starszym buildzie żądanie nic użytecznego nie robi, więc bramkuj je buildem (strona 1).
- Oba loadery, które czytaliśmy, wołają `RequestIpl` dla każdego potrzebnego IPL-a przy starcie klienta i pozwalają grze strumieniować go według odległości. Komentarz DisDev IPL: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Kolejność i zależności

Natywki przyjmują jedną nazwę naraz i nie gwarantują kolejności między umiejscowieniem interioru a fasadą. Co robi kod, który czytaliśmy:

1. **Żądaj wszystkich IPL-i żądanego stanu jednym przebiegiem** (tabela nazw), a potem pozwól grze strumieniować. Żaden z loaderów nie potrzebował `Wait` między wywołaniami.
2. **Najpierw zażądaj stanu, potem dotykaj interioru.** Entity sety i odcienie można ustawiać tylko w interiorze, który istnieje i jest gotowy. Przed ich zastosowaniem sprawdź `IsInteriorReady(interior)` (strona 3).
3. **Najpierw usuń, potem zażądaj zamiennika**, gdy dwa stany się wykluczają (zob. niżej), żeby stare umiejscowienie nigdy nie było widoczne razem z nowym.

> **Jeszcze niezweryfikowane:** żadne nasze źródło nie mówi, czy `RequestIpl` wywołane tuż przed natywką interioru w tej samej klatce może zawieść. Oba loadery tego unikają, czekając na `IsInteriorReady`. Rób tak samo.

### Bezstanowość: śledź, co załadowałeś

`IsIplActive` jest tanie, a typowy helper wygląda tak:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

To helper loadera używanego przez większość serwerów (`lib/common.lua`, funkcja `EnableIpl`). DisDev IPL prowadzi własną tabelę tego, co zażądał, i woła `RemoveIpl` tylko dla nazw, które sam zażądał, oraz dla jawnych list "remove" opisanych dalej. Powód: jeśli dwa resource'y dzielą świat, "usuń wszystko, co wygląda na moje" psuje ten drugi.

> **Jeszcze niezweryfikowane:** czy powtarzane `RequestIpl` dla już załadowanego IPL-a jest nieszkodliwe, nie jest udokumentowane. Unikaj tego.

## IPL-e remove: stare budynki, duplikaty i dziury

Niektóre aktualizacje mapy zastępują budynek. Nowy stan to jeden IPL, a stary stan to inne IPL-e, które trzeba **usunąć**, inaczej dostaniesz nakładającą się geometrię (duplikaty), migotanie lub stary interior widoczny przez nowy.

Zweryfikowany przykład z katalogu DisDev (`data/basegame.json`, wpis `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Znaczenie: zażądaj umiejscowienia "remove" i usuń dwa IPL-e placu budowy. Większy przykład (`data/mp2025_02.json`, wpis `mansions.villa.vinewood`) żąda nowej willi i jej LOD-ów, a usuwa oryginalną rezydencję, oryginalne propy, oryginalne balustrady, okiennice i oryginalne drogi:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Zasady stosowane przez DisDev IPL (`client/apply.lua`, `Apply.iplPlan` i `Apply.syncIpls`):

- IPL chciany przez jakikolwiek aktywny stan nigdy nie jest usuwany przez inny (wygrywa "chciany");
- IPL z listy `remove` jest usuwany tylko wtedy, gdy jego interior jest aktywny, i **żądany z powrotem**, gdy interior zostaje wyłączony;
- IPL-e pozostałych stanów wyłącznych tego samego miejsca są usuwane, jeśli są załadowane (`exclusiveWith`), więc miejsce nigdy nie ma dwóch stanów naraz.

### "Generyczna" zamiana IPL-a (dziury w LOD)

Niektóre wille mają "generyczny" IPL, który trzeba usunąć, gdy gracz jest blisko, inaczej LOD-y się psują. Loader usuwa go, gdy gracz jest w odległości 200 m, i żąda z powrotem dalej. To ręcznie napisana reguła (`client/specials.lua`, tag `mansionGenericSwap`; drugi loader ma tę samą regułę w `lib/observers/mansionCullHandler.lua`, odpytując co 1000 ms). Sprawdza się ją tylko w wolnym takcie, a nie w każdej klatce.

## Co robią skrypty samej gry

Zdekompilowane skrypty gry czytaliśmy tylko dla faktów (żaden kod nie jest kopiowany). Zweryfikowane fakty istotne dla ładowania:

- Skrypty gry obsługujące interiory (na przykład `am_mp_biker_warehouse` dla laboratoriów motocyklistów) przełączają **entity sety** w interiorze i dodają timecycle pomieszczeń; etapy plantacji konopi są **kumulatywne** (etap 1, potem 1 i 2, potem 1 do 3) (notatki projektowe DisDev IPL, §6.1, z dokumentacji FiveM).
- Gra rysuje nazwy organizacji i klubów filmami scaleform na render targetach (strona 4), w skryptach takich jak `am_mp_property_int` (nagłówek `client/signage.lua`).

> **Jeszcze niezweryfikowane:** które IPL-e skrypt freemode żąda lub usuwa na starcie sesji i w jakiej kolejności. Nie wyodrębniliśmy tej listy ze zdekompilowanych skryptów (pliki są bardzo duże; zob. notatki badawcze DisDev IPL, §1 "Limite de cette session"). Nie polegaj na żadnym twierdzeniu o tym, dopóki nie zostanie to przeczytane.

## Częste błędy

- **Dwa resource'y ładujące te same IPL-e** (klasyczny loader plus twój własny). Walczą ze sobą: jeden usuwa to, czego żąda drugi. Używaj jednego resource'a IPL (strona 5).
- **Usuwanie IPL-a, którego nie zażądałeś**, co psuje inny resource lub własne IPL-e poprawek mapy.
- **Zapomnienie listy remove dla zamiennika**, a potem podwójny budynek lub oryginalna fasada widoczna przez nową.
- **Żądanie IPL-a na buildzie, który go nie ma**, a potem debugowanie "pustego" interioru (strona 5).
- **Niezwrócenie stanu wyłącznego**: zmiana stylu biura przez samo zażądanie nowego IPL-a zostawia załadowany stary. Najpierw usuń IPL starego stylu.
- **Ładowanie wszystkiego dla każdego gracza**, w tym odległych scen (North Yankton, wyspa Cayo Perico). DisDev IPL domyślnie je wyłącza (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Źródła

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Notatki projektowe DisDev IPL
- Źródło DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, format katalogu DisDev IPL
- `bob74_ipl` (MIT, tylko do odczytu): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- dokumentacja FiveM
