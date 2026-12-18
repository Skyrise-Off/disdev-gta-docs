---
title: "Wydajność i dobre praktyki"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 6
permalink: "/pl/gta-v/places/guide/performance.html"
description: "Skrypt interiorów nie powinien nic kosztować, gdy nikt nie jest blisko żadnego interioru, powinien kosztować niewiele, gdy ktoś jest, a po zatrzymaniu…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Wydajność i dobre praktyki

Skrypt interiorów nie powinien nic kosztować, gdy nikt nie jest blisko żadnego interioru, powinien kosztować niewiele, gdy ktoś jest, a po zatrzymaniu zostawić świat tak, jak go zastał. Ta strona wymienia zasady, każdą z wzorcem kodu, który ją realizuje.

> Liczby poniżej pochodzą z własnych założeń projektowych DisDev IPL i z offline'owego benchmarku taktu jego obserwatora, a nie z opublikowanego pomiaru w grze. Wartości `resmon` z gry nadal trzeba zebrać (**jeszcze niezweryfikowane**, wymienione w notatkach projektowych DisDev IPL). Potwierdź je przez `resmon` na własnym serwerze.

## Zasady

### 1. Zerowy koszt w bezczynności

Domyślny stan skryptu interiorów to uśpienie. Pętla budząca się w każdej klatce, by zapytać "czy jestem blisko czegoś?", to typowa przyczyna kosztownego resource'a.

- **Żadnego `Wait(0)`, chyba że w tej klatce coś się rysuje.** Rysowanie szyldu, wycinanie fasady i podobne natywki w każdej klatce są uzasadnione; sprawdzanie pozycji nie.
- **Śpij długo, gdy jesteś daleko.** DisDev IPL śpi 1500 ms, gdy żaden interior nie leży w 9 komórkach siatki (po 256 m) wokół gracza, i czyta tylko te komórki (`client/watcher.lua`). Offline'owy benchmark tego taktu zmierzył ok. 0,006 ms na takt, czyli ok. 0,00 ms w `resmon` (`AUDIT-PERF.md`).
- **Śpij krócej tylko wtedy, gdy coś się ładuje**: 250 ms przy interiorze, którego gra nie skończyła ładować, przez najwyżej 20 s, a potem z powrotem w bezczynność.
- **Żadnej pętli, gdy nic nie jest skonfigurowane.** Wątek szyldu startuje tylko wtedy, gdy ustawiono tekst szyldu; wątek wycinania istnieje tylko dla wpisów, które go potrzebują.

### 2. Praca w każdej klatce tylko w środku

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

Bez tego sprawdzenia pętla bramkowana samą odległością dalej rysuje, gdy gracz stoi na ulicy w promieniu (strona 4, przepis 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Stosuj różnicę, odświeżaj raz

- Porównuj stan docelowy z `IsInteriorEntitySetActive` i zmieniaj tylko to, co się różni (strona 3).
- Jedno `RefreshInterior(interior)` na serię i żadnego, gdy nic się nie zmieniło.
- Grupuj zapisy serwera: jeden zapis state bagu na takt lub co najwyżej na 250 ms, niezależnie od liczby zmian (strona 4, przepis 2).
- Wywołanie, które nic nie zmienia, powinno wrócić natychmiast i niczego nie publikować (API DisDev IPL ignoruje wywołanie, które nic nie zmienia; README).

### 4. Nie ładuj tego, czego gracz nie widzi

- Trzymaj odległe sceny wyłączone domyślnie (North Yankton, wyspa Cayo Perico: `northyankton = false`, `cayoperico = false` w `config.lua`).
- Żądaj entity setów, odcieni i timecycle **tylko wtedy, gdy gracz jest blisko** (same IPL-e są żądane wcześnie i strumieniowane przez grę według odległości; sety stosuje się przy zbliżaniu). Taki jest projekt `client/watcher.lua` i `client/apply.lua`.
- Pomijaj interiory, których build nie może pokazać (strona 1). Nigdy nie żądaj brakującego pakietu.

### 5. Wyładowuj i oddawaj

Wszystko, co zarejestrujesz, trzeba oddać przy wyjściu lub zatrzymaniu resource'a.

| Co wziąłeś | Czym oddać |
|---|---|
| Render target | `ReleaseNamedRendertarget(name)`, tylko jeśli go zarejestrowałeś i gdy przestanie go używać ostatni użytkownik (strona 4) |
| Film scaleform | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Model, który zażądałeś | `SetModelAsNoLongerNeeded(hash)` |
| Obiekt, który stworzyłeś | `DeleteObject` / usunięcie w `onResourceStop` |
| IPL, który usunąłeś ("stary stan") | Ponowne `RequestIpl(name)`, gdy twój stan zostanie wyłączony (`client/apply.lua`: `removedIpls`) |
| IPL, który zażądałeś | `RemoveIpl(name)`, gdy nie jest już potrzebny, i tylko nazwy, które zażądałeś |
| Wątek | Flaga `stop`, którą wątek czyta; ustaw ją przy wyjściu |
| Flaga świata ustawiona dla miejsca | Flaga odwrotna (minimapa wyspy i prologu w DisDev IPL jest włączana tylko wtedy, gdy gracz jest blisko, a potem wyłączana, `client/specials.lua`) |

Przy zatrzymaniu resource'a cofnij swoje zmiany (`onResourceStop`): DisDev IPL zatrzymuje swoje szyldy i oddaje to, co zmienił (`Watcher.stop`, `Signage.stopAll`).

> **Jeszcze niezweryfikowane:** czy sama gra wyładowuje i ładuje interior ponownie, gdy gracz odchodzi, nie jest udokumentowane w naszych źródłach. DisDev IPL zakłada, że może ("the game may unload it"), i stosuje ponownie po powrocie. Rób tak samo i nie buforuj stanu entity setów między wizytami.

### 6. Trwałość

**Serwer** jest właścicielem wybranego stanu, a **klient** tylko go wyświetla.

- Przechowuj wybór po stronie serwera: DisDev IPL używa magazynu klucz-wartość resource'a, jeden klucz na zmieniony interior, o ograniczonym rozmiarze (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Do małego stanu nie potrzeba SQL; użyj bazy danych, jeśli stan należy do gracza lub nieruchomości.
- Waliduj to, co odczytujesz z powrotem: nieznane identyfikatory i nieprawidłowe wartości są ignorowane, złe klucze usuwane (`Persist.readAll`).
- **Nie** zapisuj przy każdej zmianie w serii. Opóźniaj zapis (debounce) albo zapisuj tylko klucze różniące się od domyślnych.
- Klient nigdy nie decyduje o zapisanym stanie.

### 7. Bądź dobrym sąsiadem

- **Jeden loader IPL na serwer** (strona 5).
- **Nie dotykaj IPL-i, których nie zażądałeś.** Śledź własny zbiór.
- **Żadnych plików gry w twoim resource'ie.** DisDev IPL nie dostarcza żadnego pliku Rockstar: IPL-e, interiory i entity sety są ładowane po nazwie z własnej gry gracza.
- **Nie rób z testów części dostarczanego klienta**; trzymaj narzędzie debugowania domyślnie wyłączone i bezkosztowe, gdy jest wyłączone (DisDev IPL: żaden wątek nie działa, gdy `disdev_ipl_debug` jest wyłączone).
- **Opisz każdą używaną nazwę** (IPL, set, archetyp) razem z buildem, którego wymaga, żeby następny deweloper nie zgadywał.

## Pomiary

- `resmon true` w konsoli F8 otwiera monitor resource'ów (użycie `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); wymaga klienta w trybie developerskim). Patrz na kolumnę CPU twojego resource'a, gdy stoisz na ulicy, przy drzwiach i w środku.
- Przetestuj serię (40 zmian stylu pod rząd), żeby zobaczyć koszt zmian, a nie tylko stan ustalony. Taki plan przewiduje audyt wydajności DisDev IPL.

> **Jeszcze niezweryfikowane:** plan audytu używa też komendy `profiler` do widoku na poziomie funkcji. Tej komendy nie ma w naszej lokalnej dokumentacji FiveM, więc nie jest tu opisana; sprawdź oficjalną dokumentację, zanim ją dodasz.

## Częste błędy

- **`Wait(0)` do wykrywania pozycji.** Odpytuj wolno i bramkuj pracę w każdej klatce.
- **Sprawdzanie każdego interioru katalogu w każdym takcie** zamiast komórek wokół gracza.
- **Odświeżanie na każdy set** zamiast na serię.
- **Przeładowywanie pełnego stanu za każdym razem, gdy gracz się rusza.** Stosuj różnicę.
- **Wyciek render targetu, filmu, modelu lub wątku**, gdy gracz odchodzi lub resource się zatrzymuje.
- **Usuwanie IPL-i, których nie zażądałeś**, żeby "posprzątać".
- **Zapisywanie zapisanego stanu z klienta** lub zapis przy każdym naciśnięciu klawisza.
- **Trwałe zapisywanie wartości tylko z czasu działania** (uchwyty, identyfikatory wątków). Zapisuj tylko nazwy i wybory.

## Źródła

- Źródło DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Notatki projektowe DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
