---
title: "Entity sety, odcienie i style"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 3
permalink: "/pl/gta-v/places/guide/entity-sets-and-styles.html"
description: "Gdy interior już istnieje, jego wygląd to głównie lista entity setów, które włączasz i wyłączasz, plus odcień dla niektórych z nich. Ta strona opisuje…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sety, odcienie i style

Gdy interior już istnieje, jego wygląd to głównie lista **entity setów**, które włączasz i wyłączasz, plus **odcień** dla niektórych z nich. Ta strona opisuje znajdowanie uchwytu interioru, przełączanie setów, kolorowanie ich, kiedy potrzebny jest `RefreshInterior` oraz wzorzec numerowanych setów (`cash_set_01` do `cash_set_24`).

## Znajdź uchwyt interioru

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Natywka | Sygnatura | Uwagi | Plik |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Użyj punktu **wewnątrz** interioru. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | To samo, ale podajesz nazwę typu interioru. Dokumentacja zaznacza, że `GetInteriorAtCoords` zwraca ten sam wynik bez typu. Używaj tylko do wskazania jednego konkretnego archetypu we wspólnym miejscu. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0`, gdy encja jest na zewnątrz. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Zabezpieczenie przed nieaktualnymi uchwytami. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Interior jest załadowany na tyle, by można go zmieniać. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Pozycja i hash nazwy archetypu; użyj, by sprawdzić, który interior dostałeś (strona 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Uwagi z działającego kodu:

- W Lua ostatnia natywka zwraca dwie wartości: `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` w DisDev IPL).
- `GetInteriorAtCoords` może zwrócić `0`, gdy interior jeszcze się strumieniuje. Obserwator DisDev IPL po prostu ponawia próbę co 250 ms, gdy gracz jest blisko, przez najwyżej 20 s, a potem wraca do bezczynnego taktu (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Wybierz współrzędną **na środku pomieszczenia**, a nie na ścianie czy przy drzwiach. Katalog DisDev używa dla każdego wpisu "punktu wewnątrz interioru" (notatki badawcze DisDev IPL, §7).

> **Jeszcze niezweryfikowane:** strony natywek powyżej nic nie mówią o semantyce ciągu `interiorType`. Komentarz w dokumentacji podaje przykłady (`"V_Michael"`, `"V_Franklins"`...), ale kod DisDev IPL unika tej natywki i używa `GetInteriorAtCoords` plus sprawdzenia archetypu.

## Przełączanie entity setów

| Natywka | Sygnatura | Plik |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Wszystkie po stronie klienta. Nazwy setów to zwykłe ciągi należące do jednego interioru (`walls_01`, `furnishings_02`, `cash_set_03`). Nazwy nie są współdzielone między interiorami; ta sama nazwa może istnieć w kilku.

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

Dlaczego najpierw sprawdzać `IsInteriorEntitySetActive`: dzięki temu twój kod jest **idempotentny**. Zastosowanie tego samego stanu dwa razy nie kosztuje wtedy żadnej zmiany i, co ważniejsze, pozwala zdecydować, czy odświeżenie jest w ogóle potrzebne.

### Style to zwykle "grupy wyłączne"

"Styl" interioru (ściany ceglane lub gładkie, trzy zestawy mebli) to w praktyce grupa entity setów, z których **jeden** musi być włączony. Zawsze wyłączaj pozostałe:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Pominięcie połowy "wyłącz" to najczęstsza przyczyna dwóch stylów ścian narysowanych jeden na drugim.

## Odcienie

Niektóre entity sety przyjmują indeks koloru.

| Natywka | Sygnatura | Plik |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Plik w dokumentacji nosi starszą nazwę natywki (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Ta sama natywka występuje w bazie natywek pod nazwą `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (baza natywek); badania DisDev IPL notują, że pod tą nazwą wprowadzono ją w buildzie FiveM 877, i zaznaczają, że dokumentacja natywek citizenfx nadal podaje nazwę `_COLOR` (notatki badawcze DisDev IPL, §5). **W Lua oba loadery, które czytaliśmy, wołają `SetInteriorEntitySetColor`** i to działa. Jeśli twój linter lub edytor zna tylko `SetInteriorEntitySetTintIndex`, sygnatura jest taka sama.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

O czym pamiętać:

- Indeks koloru to **indeks palety specyficzny dla interioru**, a nie wartość RGB. Prawidłowy zakres zależy od interioru: DisDev IPL zapisuje `max` dla każdego wpisu (3 dla willi na Vinewood w `data/mp2025_02.json`, 9 dla ścian klubu motocyklowego).
- **Najpierw aktywuj set, potem go koloruj.** Oba loadery, które czytaliśmy, robią to w tej kolejności. Czy pokolorowanie nieaktywnego setu się utrzyma, nie jest udokumentowane (**jeszcze niezweryfikowane**; badania DisDev IPL oznaczają to jako "do sprawdzenia w grze" dla stylów willi).
- **Nie ma natywki, która odczytuje odcień z powrotem.** Trzymaj ustawioną wartość we własnej tabeli (notatki badawcze DisDev IPL, §5).
- Podanie złego typu przechodzi po cichu: jeden loader przekazał boolean tam, gdzie powinna być nazwa setu, i odcień nigdy nie został zastosowany (notatki badawcze DisDev IPL, §2.6 punkt 2).

## Kiedy potrzebny jest `RefreshInterior`?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) nie ma opisu. Co konsekwentnie robi kod, który czytaliśmy:

- Po **serii** aktywacji, dezaktywacji i zmian koloru wywołaj go **raz** dla interioru.
- Po `SetInteriorRoomTimecycle` też go wywołaj ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) pokazuje to w swoim przykładzie).
- Nie wywołuj go, gdy nic się nie zmieniło. DisDev IPL porównuje stan docelowy z aktywnym i woła `RefreshInterior` tylko wtedy, gdy coś się zmieniło (`client/apply.lua`, `Apply.interior`).
- Nie wywołuj go w każdej klatce ani w pętli pojedynczych zmian.

> **Jeszcze niezweryfikowane:** dokładny mechanizm (co odświeżenie przebudowuje) i jego koszt. Jedna z notatek badawczych DisDev oznacza koszt wizualny `RefreshInterior` jako niezmierzony: usunięcie i przywrócenie dużego setu może powodować migotanie interioru (dokumentacja FiveM, "do sprawdzenia w grze"). Jeśli animujesz dekorację, lepiej twórz małe ruchome obiekty, niż przełączaj duży entity set.

## Numerowane sety: wzorzec `cash_set_01` do `cash_set_24`

Kilka interiorów udostępnia rodzinę setów różniących się tylko numerem. Biura CEO mają `cash_set_01` do `cash_set_24`; propy "swag" występują w trzech poziomach wypełnienia (`swag_art`, `swag_art2`, `swag_art3`). Generuj nazwy, nigdy nie wpisuj ich ręcznie:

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

Czy sety gotówki są **kumulatywne** (set 03 zawiera sety 01 i 02), czy każdy to osobny stos, **nie jest potwierdzone** w naszych źródłach (DisDev IPL modeluje każdy jako niezależną opcję i mówi, że logika poziomów wymaga potwierdzenia ze skryptów gry: **jeszcze niezweryfikowane**). Powyższy kod traktuje `n <= level` jako "pokaż stosy do poziomu", co jest wyborem wyświetlania, a nie twierdzeniem o grze.

Gdzie zachowanie kumulatywne **jest** zweryfikowane:

- Skrytki klubu motocyklistów: trzy poziomy, kumulatywne: poziom 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, wariant `stash_meth`; dokumentacja FiveM, §3).
- Etapy plantacji konopi: etap 1, potem 1 i 2, potem 1 do 3 (notatki badawcze DisDev IPL, §6.1).
- Laboratorium kokainy: gra włącza `table_equipment` **i** `table_equipment_upgrade` razem dla ulepszonego laboratorium; inny loader zastępuje jedno drugim (notatki badawcze DisDev IPL, §6.1).

## Timecycle pomieszczeń (opcjonalnie)

Aby zabarwić światło jednego pomieszczenia (DisDev IPL robi to w niektórych laboratoriach):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Wszystkie trzy są w natywkach. Sprawdź nazwy modyfikatorów timecycle w danych gry, zanim ich użyjesz (dane gry).

## Częste błędy

- **Użycie współrzędnej na ulicy** obok interioru: `GetInteriorAtCoords` zwraca `0`.
- **Stosowanie setów przed `IsInteriorReady`.** Oba loadery, które czytaliśmy, najpierw czekają na prawidłowy, gotowy uchwyt; skutek zbyt wczesnego wywołania nie jest udokumentowany (**jeszcze niezweryfikowane**), więc na nim nie polegaj.
- **Niewyłączanie pozostałych członków grupy wyłącznej**, co daje dwa style naraz.
- **Ręczne wpisywanie 24 nazw setów** i literówka w jednej. Generuj je.
- **Jeden `RefreshInterior` na każdy set**: zgrupuj, a potem odśwież raz.
- **Ponowne stosowanie wszystkiego za każdym razem**, gdy gracz się rusza. Stosuj **różnicę** i tylko wtedy, gdy coś się zmieniło.
- **Stosowanie setów do interioru, który nie jest twój** (własne MLO w tym samym miejscu): najpierw sprawdź archetyp (strona 5).
- **Oczekiwanie, że stan się utrzyma.** Entity sety to stan czasu działania po stronie klienta. DisDev IPL zapomina, co zastosował, gdy gracz odchodzi, "the game may unload it", i stosuje ponownie po powrocie (`client/apply.lua`, `Apply.forget`). Rób tak samo (strona 6).

## Źródła

- natywki `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natywki (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- baza natywek
- Źródło DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Notatki projektowe DisDev IPL, `bob74_ipl` (MIT, tylko do odczytu): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
