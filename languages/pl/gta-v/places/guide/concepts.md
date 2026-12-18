---
title: "Pojęcia"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 1
permalink: "/pl/gta-v/places/guide/concepts.html"
description: "W każdym wątku o IPL-ach lub interiorach spotkasz sześć słów: IPL, interior, entity set, MLO, ytyp i archetyp. Mylenie ich to pierwsza przyczyna \"u mnie…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Pojęcia

W każdym wątku o IPL-ach lub interiorach spotkasz sześć słów: IPL, interior, entity set, MLO, ytyp i archetyp. Mylenie ich to pierwsza przyczyna "u mnie działa, a u ciebie nie". Ta strona nadaje każdemu słowu jedno precyzyjne znaczenie, pokazuje, jak się łączą, i kończy się zasadami buildów gry, które decydują, czy dany interior w ogóle istnieje.

> Tylko zweryfikowane fakty. Wszystko, czego nie dało się potwierdzić w danych gry, dokumentacji FiveM lub działającym kodzie, jest oznaczone jako **jeszcze niezweryfikowane**.

## Słownik

| Słowo | Co to jest | Jak dotknąć tego z Lua |
|---|---|---|
| **IPL** | Nazwany plik mapy, który gra strumieniuje. Jego załadowanie dodaje (a dla IPL-i "remove" usuwa) zawartość mapy: umiejscowienie interioru, fasadę, propy, poprawkę LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (klient) |
| **Interior** | Obiekt czasu działania, który gra buduje z definicji interioru mapy. Odwołujesz się do niego liczbą całkowitą, **identyfikatorem interioru** (uchwytem). `0` oznacza "brak / na zewnątrz". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (klient) |
| **Pomieszczenie** | Podział interioru (salon, łazienka). Pomieszczenia mają indeks i hash nazwy w obrębie jednego interioru. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Nazwana grupa propów, ścian lub mebli należąca do jednego interioru, którą można włączać i wyłączać w czasie działania (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | Interior "Map LOcation": format pliku interioru z pomieszczeniami, portalami i własną kolizją. Interiory Rockstar to MLO; tak samo te kupowane od twórców map. | Nie wywołujesz go; strumieniujesz go (folder `stream/` resource'a) |
| **ytyp / archetyp** | Plik `.ytyp` deklaruje **archetypy**: definicje (nazwa, model, flagi), których gra używa do budowy obiektów mapy, w tym MLO. Umiejscowienie na mapie (`.ymap` lub IPL) wskazuje potem archetyp po nazwie. | `GetInteriorLocationAndNamehash` zwraca hash nazwy archetypu interioru |

Podręcznik zasobów FiveM opisuje tę samą relację ytyp i archetypu od strony twórcy map: ytyp tworzy się w narzędziu, dodaje do niego archetypy, a umieszczone encje wybierają archetyp po nazwie ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Jak się łączą

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

Powyższa para "nazwa IPL + nazwa archetypu" pochodzi z wpisu katalogu DisDev IPL `biker.clubhouse.1` (`mpbiker.json`: `ipls.base` i `archetype`), który został sprawdzony w grze. Dane listy IPL zawierają też nazwę MLO każdego IPL-a umiejscowienia (notatki projektowe DisDev IPL, §1, źródło D1).

## Identyfikator interioru a pomieszczenie

**Identyfikator interioru** wskazuje cały interior. **Pomieszczenie** istnieje tylko względem interioru:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Na podstawie przykładu z [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) i `GetInteriorRoomName.md`.)

Pomieszczenia mają znaczenie dla efektów na poziomie pomieszczenia, takich jak modyfikator timecycle: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)`, a potem `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Nigdy nie wpisuj identyfikatora interioru na sztywno.** Badanie DisDev IPL przeczytało kod najczęściej używanego loadera i znalazło identyfikatory zapisane jako literały (`interiorId = 246273`). Identyfikatory zależą od buildu i od kolejności ładowania, a w trackerze zgłoszeń loadera są zgłoszenia zepsutych interiorów po nowych buildach gry (zgłoszenia 183 i 186 tego projektu). Prawdopodobną przyczyną są właśnie te literały (notatki projektowe DisDev IPL, §2.6 punkt 1 i §2.7; "prawdopodobna", nie udowodniona). Szukaj identyfikatora w czasie działania przez `GetInteriorAtCoords(x, y, z)` ze współrzędną leżącą wewnątrz interioru (zob. strona 3).

## Dlaczego niektóre interiory istnieją bez żadnego IPL-a

Nie każdy interior jest włączany przez IPL. Zweryfikowano dwa przypadki:

1. **Interiory będące częścią mapy podstawowej.** Domy trzech bohaterów, garaż pierwszego z nich i inne nie mają IPL-a do zażądania. W katalogu DisDev to wpisy z pustą listą IPL (`"ipls": { "base": [], "byStyle": {} }`) i samym archetypem (`v_michael`, `v_franklinshouse`, `v_trevors`...) w `data/basegame.json`. Istnieją, gdy tylko świat się wystrumieniuje; entity sety w środku nadal można przełączać.
2. **Interiory dodane przez resource własnego MLO.** Resource mapy, który strumieniuje `.ytyp` i `.ymap`, tworzy swój interior bez żadnego IPL-a (nie ma go na liście IPL gry). Co się dzieje, gdy takie MLO stoi tam, gdzie byłby interior z gry, opisuje strona 5.

I odwrotnie: wpis katalogu może mieć **w ogóle żadnego entity setu** i być samymi IPL-ami (fasada, szyld, poprawka mapy). Kod DisDev radzi sobie z tym, nie pytając wtedy o uchwyt interioru.

> **Jeszcze niezweryfikowane:** dokładna wewnętrzna reguła, według której gra tworzy interior z umiejscowienia (odległość, priorytet strumieniowania). Nie jest udokumentowana w naszych źródłach; zaobserwowane zachowanie opisuje strona 2.

## Wymagania buildu: `minBuild`, Legacy i Enhanced

Każde DLC dodaje interiory. Serwer FiveM wybiera build gry, na którym działają klienci, przez `sv_enforceGameBuild`, a "każdy build zawiera całą zawartość i zmiany z wcześniejszych buildów" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Interior wprowadzony przez pakiet wymaga więc **co najmniej** buildu tego pakietu:

| `sv_enforceGameBuild` | Pakiet | Nazwa handlowa |
|---|---|---|
| 1 | base | Gra podstawowa bez żadnego DLC |
| 1604 | mpchristmas2018 | Arena War (i każdy wcześniejszy pakiet) |
| 2060 | mpsum | Summer Special (w tym kasyno i skok na kasyno) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (brak nazwy w tabeli FiveM) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Źródło: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` wymienia też 3323 i 3788 wśród możliwych wartości FiveM ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), ale nie są one wyborami `sv_enforceGameBuild` w tej tabeli. Wartość 3717, widoczna w niektórych zrzutach danych i w komentarzu manifestu jednego loadera, nie jest opcją serwera (notatki projektowe DisDev IPL, §3).

Jak odczytać build w skrypcie:

| Strona | Wywołanie | Wynik |
|---|---|---|
| Klient | `GetGameBuildNumber()` | Działający build. Porównuj przez `>=`: istnieją buildy wewnętrzne wyższe niż publiczne (notatki badawcze DisDev IPL, §3). |
| Serwer | `GetGameBuildNumber()` | Zawsze `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Odczytaj zamiast tego convar: `GetConvarInt('sv_enforceGameBuild', 0)`, gdzie `0` lub brak oznacza domyślny build FiveM (1604 w `shared/build.lua` DisDev IPL). |

`GetConvarInt` jest opisany w [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy a Enhanced

FiveM dla GTA V Enhanced obsługuje tylko najnowszy build (w chwili pisania The Kortz Center Heist); ten build ładuje się domyślnie, a `sv_enforceGameBuild 1` ładuje grę podstawową bez DLC. Starsze buildy z tabeli dotyczą tylko Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Dla interiorów oznacza to: w Enhanced dostępne są wszystkie interiory najnowszego buildu, a resource może dostarczać pliki strumieniowane tylko dla Enhanced w folderze `stream_enhanced`, który zastępuje `stream` u klientów Enhanced (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**W naszych źródłach nie ma oficjalnej natywki "czy ten klient to Enhanced?".** DisDev IPL wykrywa to po stronie klienta, pytając, czy w danych gry jest model istniejący tylko w pakiecie Enhanced:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` jest opisany w [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Serwer nie widzi plików gry klienta, więc zakłada Legacy i pozwala każdemu klientowi pominąć to, czego nie może pokazać.

> **Jeszcze niezweryfikowane:** potwierdzić na prawdziwym kliencie Enhanced, że `s95` nadal jest najlepszą sondą w najnowszym buildzie; DisDev IPL nie zgłosił jeszcze interioru tylko dla Enhanced (notatki badawcze DisDev IPL, §4).

## Częste błędy

- **Traktowanie "interioru" i "IPL-a" jako tego samego.** IPL może być tylko fasadą lub poprawką; interior może istnieć bez IPL-a.
- **Wpisanie na sztywno identyfikatora interioru** skopiowanego z listy współrzędnych lub innego skryptu. Szukaj go ze współrzędnych w czasie działania.
- **Żądanie interioru z DLC na buildzie, który go nie ma.** Najpierw sprawdź build. `GetInteriorAtCoords` zwraca `0`, gdy w tych współrzędnych nie ma interioru ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); zawsze sprawdź `0` przed użyciem uchwytu.
- **Wywoływanie `GetGameBuildNumber()` na serwerze** i wniosek "build 0".
- **Porównywanie buildu przez `==`.** Użyj `>=`.
- **Założenie, że własne MLO i interior z gry mogą dzielić miejsce.** Nie mogą; zob. strona 5.

## Źródła

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Źródło DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) i notatki projektowe DisDev IPL
