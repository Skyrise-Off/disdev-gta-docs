---
title: "Instalacja zasobu"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 5
permalink: "/pl/fivem/tutorials/resource.html"
description: "Resource to folder z plikiem fxmanifest.lua (zob. Struktura resource'a). Instalacja oznacza: umieść folder we właściwym miejscu, uruchom go po tym, czego…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalacja zasobu

Resource to folder z plikiem `fxmanifest.lua` (zob. [Struktura resource'a](../basics/resource-structure.md)). Instalacja oznacza: umieść folder we właściwym miejscu, uruchom go po tym, czego potrzebuje, i czytaj konsolę.

## 1. Umieść folder na miejscu

1. Pobierz resource. Weź zip z **release**, gdy autor go publikuje: kod źródłowy repozytorium może wymagać zbudowania (NUI) albo być nowszy niż dokumentacja.
2. Wypakuj go. Folder zawierający `fxmanifest.lua` to resource; jego nazwa to nazwa resource'a.
3. W razie potrzeby zmień nazwę folderu: `mything-main` musi stać się `mything`, gdy README lub inne resource'y odwołują się do `mything`.
4. Przenieś go do `resources/`, opcjonalnie do folderu kategorii w nawiasach kwadratowych:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Uwaga:** Nie zagnieżdżaj folderu dwa razy (`resources/mything/mything/fxmanifest.lua`): serwer nie widzi wtedy manifestu i resource nie istnieje.

## 2. Przeczytaj zależności

Otwórz `fxmanifest.lua` i README. Szukaj:

- `dependencies { ... }` lub `dependency '...'`: resource'y, które muszą działać najpierw (`ox_lib`, `oxmysql`, framework);
- `'@ox_lib/init.lua'` lub `'@oxmysql/lib/MySQL.lua'` na listach skryptów: to samo;
- pliku `.sql` do zaimportowania ([Konfiguracja bazy danych](database.md), krok 4);
- przedmiotów do dodania do ekwipunku, `config.lua` do uzupełnienia.

## 3. Dodaj go do server.cfg

Dodaj linię `ensure` **po** jego zależnościach:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` uruchamia wszystkie resource'y z folderu kategorii, w kolejności alfabetycznej. Gdy kolejność ma znaczenie, wymieniaj zależne od siebie resource'y jeden po drugim.

## 4. Uruchom go bez pełnego restartu

W konsoli serwera lub w txAdmin *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` każe serwerowi wczytać nowe lub zmienione manifesty; `ensure` uruchamia resource albo restartuje go, gdy już działa (`restart mything` robi to samo dla działającego, `stop mything` go zatrzymuje).

{: .tip }
**Wskazówka:** Zmiana `fxmanifest.lua`, dodanie plików lub strumieniowanych zasobów wymaga `refresh`, a potem restartu resource'a. Gracze mogą musieć połączyć się ponownie, żeby zobaczyć nowe strumieniowane modele.

## 5. Czytaj błędy

- **Konsola serwera** (lub txAdmin): błędy skryptów serwera, błędy SQL, brakujące zależności.
- **Konsola klienta**: naciśnij **F8** w grze, by zobaczyć błędy skryptów klienta i NUI.
- Błędy podają plik i linię: `@mything/client/main.lua:42: attempt to index a nil value`.

## Rozwiązywanie problemów

| Komunikat w konsoli | Znaczenie | Rozwiązanie |
|---|---|---|
| `Couldn't find resource mything` | Brak folderu z `fxmanifest.lua` pod tą nazwą | Sprawdź nazwę i zagnieżdżenie folderu, potem `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Zależność jest nieobecna lub nie wystartowała | Zainstaluj ją i uruchom `ensure` wcześniej. |
| `attempt to index a nil value (global 'ESX')` (lub `QBCore`, `lib`) | Framework lub ox_lib załadował się po resource'ie albo nie jest zadeklarowany w jego manifeście | Popraw kolejność startu; sprawdź, czy resource jest zrobiony pod twój framework. |
| `No such export ... in resource ...` | Zła nazwa resource'a lub wersja | Zainstaluj wersję, o którą prosi README. |
| `Table ... doesn't exist` | SQL nie został zaimportowany | Zaimportuj `.sql` resource'a. |
| NUI pozostaje puste | Pliki NUI niezbudowane lub brakują w `files` | Użyj zipu z release, nie surowego kodu źródłowego. |

## Następne kroki

- [Dodaj pojazdy](vehicles.md), [mapy](maps.md) lub [ubrania](clothing.md).

<small>Źródła: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Sprawdzono 2026-12-13.</small>
