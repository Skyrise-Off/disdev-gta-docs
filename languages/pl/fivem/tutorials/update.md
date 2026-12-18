---
title: "Aktualizacja serwera"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 11
permalink: "/pl/fivem/tutorials/update.html"
description: "Aktualizowanie serwera to trzy rzeczy: program serwera (artifacts, z txAdmin w środku), twoje resource'y i build gry, który ładują gracze."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aktualizacja serwera

Aktualizowanie serwera to trzy rzeczy: program serwera (artifacts, z txAdmin w środku), twoje resource'y i build gry, który ładują gracze.

## Dlaczego to ważne

- Cfx wspiera artifact **recommended** do sześciu tygodni po wydaniu następnego, a **latest** do dwóch tygodni po następnym.
- Nieaktualne serwery pokazują graczom ostrzeżenie o końcu wsparcia (szare) lub końcu życia (czerwone). Niewspierane artifacts starsze niż trzy miesiące nie pozwalają już dołączyć z przeglądarki serwerów.

## 1. Zaktualizuj artifacts (i txAdmin)

txAdmin jest w środku FXServer: aktualizacja artifacts aktualizuje też txAdmin.

1. Ogłoś restart i zatrzymaj serwer (txAdmin → *Stop*).
2. Zrób **kopię zapasową** folderu artifacts (`server/`), swojego `txData/` i bazy danych.
3. Pobierz nowy build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) lub [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Usuń **zawartość** `server/` i wypakuj do niego nowy build. Na Linuksie: `rm -rf alpine run.sh` w tym folderze, potem `tar xf fx.tar.xz`.
5. Uruchom serwer jak wcześniej i sprawdź konsolę oraz wersję pokazaną w txAdmin.

{: .warning }
**Uwaga:** Wymieniaj tylko folder artifacts. Twoje resource'y, `server.cfg` i dane txAdmin są w `txData/` (lub w folderze danych serwera) i nie wolno ich usuwać.

{: .tip }
**Wskazówka:** Najpierw wypróbuj nowy artifact na kopii testowej, zwłaszcza *Latest Optional*. Jeśli coś się zepsuje, przywróć kopię `server/`: powrót to tylko podmiana folderów.

## 2. Zaktualizuj swoje resource'y

1. Przeczytaj changelog lub notatki wydania każdego resource'a przed aktualizacją: szukaj **zmian niekompatybilnych**, nowych zależności i migracji SQL.
2. Trzymaj swoje zmiany poza oryginalnymi plikami, gdy to możliwe (pliki konfiguracji, pliki `editable`), żeby aktualizacja ich nie nadpisała.
3. Zastąp folder nowym wydaniem, zachowaj swoją konfigurację, uruchom migrację SQL, jeśli jest.
4. Najpierw aktualizuj rdzeń, w kolejności: oxmysql → ox_lib → framework → ox_inventory/ox_target → reszta.
5. Zrestartuj serwer i przeczytaj konsolę.

{: .note }
**Informacja:** Resource'y zainstalowane przez Git można aktualizować przez `git pull` w ich folderze; najpierw sprawdź konflikty z lokalnymi zmianami.

## 3. Wybierz build gry

Build gry decyduje, jaka zawartość DLC (pojazdy, ubrania, interiory) istnieje na twoim serwerze. Jest odczytywany tylko przy starcie:

```cfg
sv_enforceGameBuild 3889
```

1. Sprawdź, czy twoje resource'y wspierają build, który chcesz (mapy i paczki ubrań często podają minimum).
2. Zmień linię, zrestartuj cały serwer, połącz się raz: gracze przełączają build automatycznie.
3. Po zmianie buildu sprawdź ubrania add-on i wszystko, co przechowuje indeksy ubrań.

Wszystkie buildy, aliasy i to, co każdy dodaje: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| Serwer nie startuje po aktualizacji | Przywróć poprzedni folder `server/`, potem zaktualizuj resource, który zawodzi (często stary, używający usuniętej funkcji). |
| txAdmin prosi o ponowną konfigurację | Usunąłeś `txData/` lub zmieniłeś jego lokalizację: przywróć go albo uruchom z tym samym `txDataPath`. |
| Błędy SQL po aktualizacji resource'a | Nie uruchomiono migracji: zastosuj aktualizację SQL resource'a. |
| Nowe pojazdy z DLC się nie pojawiają | Build gry jest zbyt niski: podnieś `sv_enforceGameBuild`. |
| Gracze widzą ostrzeżenie o końcu życia | Artifacts są zbyt stare: zaktualizuj je (krok 1). |

<small>Źródła: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Sprawdzono 2026-12-13.</small>
