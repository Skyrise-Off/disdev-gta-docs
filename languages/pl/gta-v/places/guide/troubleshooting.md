---
title: "Rozwiązywanie problemów"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 5
permalink: "/pl/gta-v/places/guide/troubleshooting.html"
description: "Gdy interior jest czarny, pusty, bez podłogi, migocze lub jest \"pomieszany\", przyczyna to prawie zawsze jedna z krótkiej listy. Ta strona podaje najpierw…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Rozwiązywanie problemów

Gdy interior jest czarny, pusty, bez podłogi, migocze lub jest "pomieszany", przyczyna to prawie zawsze jedna z krótkiej listy. Ta strona podaje najpierw tabelę objawów, a potem kontrole w kolejności, która najszybciej znajduje przyczynę.

> Jako fakt podajemy tylko przyczyny zweryfikowane w danych gry, dokumentacji FiveM lub działającym kodzie. Przyczyny prawdopodobne, ale niepotwierdzone, są opisane słowem **prawdopodobnie**. Luki są oznaczone jako **jeszcze niezweryfikowane**.

## Tabela objawów

| Objaw | Zweryfikowana lub prawdopodobna przyczyna | Kontrola | Naprawa |
|---|---|---|---|
| Interior jest **czarny lub pusty**, bez propów | Build gry zbyt stary dla tego pakietu | Klient `GetGameBuildNumber()` względem tabeli pakietów (strona 1) | Podnieś `sv_enforceGameBuild` co najmniej do buildu pakietu albo ukryj interior na starszych buildach |
| To samo | IPL nigdy nie został zażądany lub został usunięty przez inny skrypt | `IsIplActive(name)` w konsoli F8 | Zażądaj go; znajdź, kto go usuwa (zob. "dwa resource'y IPL") |
| To samo | Interior wciąż się strumieniuje | `IsInteriorReady(interior)` zwraca `false` | Poczekaj i spróbuj ponownie. DisDev IPL ponawia co 250 ms przez maks. 20 s, gdy gracz jest blisko |
| To samo | Szukano interioru w złej współrzędnej | `GetInteriorAtCoords` zwraca `0` | Użyj punktu na środku pomieszczenia |
| To samo, tylko po **aktualizacji gry** | Wpisany na sztywno identyfikator interioru już nie pasuje | Przeszukaj kod pod kątem liczbowych identyfikatorów | Szukaj identyfikatora w czasie działania (prawdopodobna przyczyna tych samych zgłoszeń w innym loaderze, notatki badawcze DisDev IPL, §2.6 punkt 1; prawdopodobna, nie udowodniona) |
| **Brakuje** propów lub mebli, gołe ściany | Entity sety nie zostały zastosowane lub zastosowano je, zanim interior był gotowy | `IsInteriorEntitySetActive(interior, set)` | Stosuj po `IsInteriorReady`, a potem raz `RefreshInterior` |
| **Dwa style jeden na drugim** | Grupa wyłączna zostawiona w połowie włączona | Wypisz aktywne sety grupy | Wyłącz pozostałe (strona 3) |
| **Zły kolor** lub brak odcienia | Set nie był aktywny przy kolorowaniu, przekazano zły typ albo indeks poza zakresem | Nazwa setu jest ciągiem; indeks mieści się w zakresie interioru | Aktywuj, potem `SetInteriorEntitySetColor`, potem odśwież |
| **Dziura w mapie**, brak podłogi, budynki w połowie | IPL-e poprawek mapy podstawowej nie są załadowane albo zastosowano IPL "remove" bez jego zamiennika | Porównaj z listą poprawek bazowych znanego loadera (`gtav/base.lua`, którego komentarz w manifeście mówi "Base IPLs to fix holes") | Załaduj IPL-e poprawek i LOD pakietu; trzymaj remove i zamiennik razem (strona 2) |
| **Podwójny budynek**, zduplikowane propy, stara fasada przez nową | IPL-e stanu oryginalnego nadal są załadowane | `IsIplActive` dla każdego IPL-a starego stanu | Usuń IPL-e starego stanu (strona 2, "IPL-e remove") |
| Zepsute LOD-y koło willi | "Generyczny" IPL willi nadal jest załadowany, gdy jesteś blisko | Odległość do willi | Usuń go w promieniu ok. 200 m, żądaj z powrotem dalej (strona 2) |
| **Fasada migocze** lub zasłania interior (agencje The Contract) | Model fasady zakrywa interior i trzeba go wyciąć | Jesteś w środku, a fasada nadal się rysuje | `EnableExteriorCullModelThisFrame(model)` i `DisableOcclusionThisFrame()` w każdej klatce, tylko w środku (zob. niżej) |
| Migotanie po zmianie stylu | **Prawdopodobnie:** `RefreshInterior` wywołany wiele razy albo nadal załadowany stary stan | Policz wywołania `RefreshInterior` | Jedno odświeżenie na serię; najpierw usuń stary IPL |
| **Brakujące tekstury**, białe lub nieteksturowane propy | **Jeszcze niezweryfikowane:** za mało zweryfikowanych dowodów, by wskazać jedną przyczynę. Zgłoszenia w trackerze jednego loadera dotyczą LOD-ów i tekstur po nowych buildach (zgłoszenia 123, 185, 187, 189, 192 tego projektu, notatki badawcze DisDev IPL, §2.7) | Czy jest IPL `*_lod` / `*_legacy_fixes` pakietu? **Prawdopodobnie** | Załaduj IPL-e LOD i poprawek pakietu; testuj na dokładnym buildzie |
| Szyld lub ekran z nazwą jest **pusty** | Render target nie jest zarejestrowany/powiązany, film nie jest załadowany albo rysowanie odbywa się poza interiorem | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Postępuj według przepisu 5 ze strony 4 |
| Archetyp **DIFFERENT** w panelu debugowania DisDev IPL | W tym samym miejscu strumieniowane jest własne MLO (zob. niżej) | Linia panelu `archetype <name> - DIFFERENT (custom MLO?)` | Pozwól jednemu z nich zarządzać miejscem; DisDev IPL zostawia interior nietknięty |
| Działają **dwa resource'y IPL** | Oba ładują i stylizują te same interiory i cofają się nawzajem | Konsola serwera, lista resource'ów | Zatrzymaj wszystkie poza jednym (zob. niżej) |
| Działa na Legacy, nic na **Enhanced** | Zawartości nie ma w buildzie Enhanced albo plik leży w `stream` | Wykryj platformę (strona 1) | Dostarczaj pliki tylko dla Enhanced w `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetyp "DIFFERENT": własne MLO na interiorze z gry

Paczka map może strumieniować własny interior dokładnie tam, gdzie jest interior z gry. Wtedy `GetInteriorAtCoords` zwraca **ich** uchwyt, a stosowanie do niego entity setów z gry nic nie daje (albo go psuje).

DisDev IPL sprawdza archetyp znalezionego interioru względem oczekiwanego:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Gdy sprawdzenie zawodzi, resource **zostawia ten interior nietknięty** i oddaje to, co tam załadował (`client/apply.lua`: `isOurs`, `markConflict`). Jeśli archetyp wpisu jest nieznany, sprawdzenie jest pomijane, więc nigdy nie ma fałszywego alarmu.

Jak to zobaczyć: panel debugowania DisDev IPL (domyślnie wyłączony; `setr disdev_ipl_debug true` w `server.cfg`, potem komenda `/ipldebug`, która wymaga ACE `command.ipldebug`) wypisuje identyfikator, archetyp, hash, aktywne sety i build, a gdy archetyp nie jest oczekiwanym, dopisuje `DIFFERENT (custom MLO?)`.

Aby zrobić to samo we własnym skrypcie, zapisz raz hash archetypu interioru z gry (wypisz `GetInteriorLocationAndNamehash` wewnątrz niego na niezmodyfikowanym serwerze) i porównuj w czasie działania. Możesz też pominąć interior po identyfikatorze przez `Config.Disabled` w DisDev IPL.

Typowe układy, w których to się zdarza: MLO komisariatu, salonu samochodowego lub szpitala zastępujące to z gry podstawowej. Tracker jednego loadera ma wiele takich zgłoszeń (notatki badawcze DisDev IPL, §2.7, "Conflits avec des MLO").

## Dwa resource'y IPL naraz

Dwa resource'y, które oba żądają i usuwają IPL-e oraz przełączają entity sety dla tych samych interiorów, cofają nawzajem swoją pracę w kolejności zależnej od czasu startu: wyniki zmieniają się z restartu na restart.

- DisDev IPL sprawdza przy starcie i gdy startuje jakikolwiek resource, czy działają resource'y o tych dokładnych nazwach: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, i wypisuje ostrzeżenie `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). **Nie** zatrzymuje ich, a zmieniona nazwa folderu nie jest wykrywana. Tylko nazwa `bob74_ipl` została zweryfikowana jako resource; pozostałe nazwy zapisano z list społeczności i wymagają ponownego sprawdzenia (notatki badawcze DisDev IPL, §2.8).
- **Zrób tak:** uruchom dokładnie jeden loader IPL. Usuń drugi z `server.cfg` (`ensure`) i zrestartuj.
- Resource, który **zależy** od drugiego loadera (jeden z listy jest opisany jako rozszerzenie `bob74_ipl`), nie może być po prostu zatrzymany; najpierw przeczytaj jego własne notatki.
- To nie jest loader IPL, ale pokrewne: każdy skrypt, który woła `RemoveIpl` dla nazw, których żądasz także ty.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) mówi, czy inny resource działa (`started`, `starting`).

## Build zbyt stary

Na kliencie ze starszym buildem interior nowszego pakietu może w ogóle nie istnieć. DisDev IPL porównuje `minBuild` interioru z buildem (klient: `GetGameBuildNumber()`, serwer: `sv_enforceGameBuild`) i:

- nic nie robi dla tego interioru (bez częściowo załadowanego stanu, bez błędu Lua);
- raz zgłasza w konsoli serwera: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- wymienia go jako niedostępny z powodem `needs_build` (zwracają go `ListInteriors` i `GetInterior`).

Naprawa: ustaw `sv_enforceGameBuild <build>` w `server.cfg` (tylko przy starcie, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) i zrestartuj.

## Wycinanie fasady (agencje The Contract i podobne)

Gdy model fasady zakrywa interior, powiedz rendererowi, w każdej klatce, gdy gracz jest w środku:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Uruchom to w wątku, który istnieje **tylko wtedy, gdy gracz jest w środku** tego interioru (strona 4, przepis 3). DisDev IPL używa do tego tagu `exteriorCull:<model>` dla każdego wpisu katalogu. Inny loader uruchamia tę samą pętlę z `Wait(0)`, dopóki gracz jest w miejscu, i właśnie tego należy unikać.

> **Jeszcze niezweryfikowane:** nazwy modeli fasad dla poszczególnych agencji są w `data/mpsecurity.json` w DisDev IPL; nie wymieniliśmy ich tutaj, bo są ważne tylko dla tego DLC.

## Szybka kolejność diagnozy

1. Czy build jest wystarczająco wysoki? (klient `GetGameBuildNumber()`)
2. Czy IPL jest aktywny? (`IsIplActive`)
3. Czy dostajesz interior? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Czy to właściwy interior? (`GetInteriorLocationAndNamehash`, porównaj hash)
5. Czy sety są włączone? (`IsInteriorEntitySetActive`)
6. Czy inny resource go zmienia? (lista resource'ów; tylko jeden loader)

## Częste błędy

- **Debugowanie setów przed sprawdzeniem, że to właściwy interior.**
- **Zakładanie, że problem jest taki sam u każdego klienta.** Klienci Legacy i Enhanced oraz klienci na różnych buildach mogą się różnić.
- **"Naprawianie" konfliktu przez załadowanie wszystkiego dwa razy.** Zatrzymaj zamiast tego jeden z dwóch resource'ów.
- **Wyciszanie błędu zamiast sprawdzenia buildu.** Brakujący pakiet to fakt konfiguracji, a nie błąd skryptu.
- **Zostawienie narzędzia debugowania włączonego** na produkcji; to w DisDev IPL jest domyślnie wyłączone i nic nie kosztuje, gdy jest wyłączone.

## Źródła

- natywki `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Źródło DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Notatki projektowe DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, tylko do odczytu): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
