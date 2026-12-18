---
title: "Narzędzia do assetów"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 10
permalink: "/pl/fivem/tutorials/asset-tools.html"
description: "Programy, których społeczność używa do otwierania, edycji i tworzenia zasobów GTA V, oraz do czego służy każdy z nich. Więcej linków w Narzędziach dewelopera."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Narzędzia do assetów

Programy, których społeczność używa do otwierania, edycji i tworzenia zasobów GTA V, oraz do czego służy każdy z nich. Więcej linków w [Narzędziach dewelopera](../tools.md).

| Narzędzie | Do czego | Cena, licencja |
|---|---|---|
| **CodeWalker** | Przeglądanie plików gry (RPF Explorer), podgląd i edycja mapy w 3D, rozmieszczanie propów, edycja `.ymap`/`.ytyp`, podgląd i edycja tekstur, eksport i import XML | Darmowy, open source (GitHub); wydania i nametables na jego Discordzie |
| **OpenIV** | Przeglądanie i wypakowywanie archiwów gry, podgląd modeli i tekstur, edycja `.ytd` i plików meta | Darmowe pobranie, zamknięty kod; ostatnie wydanie 4.1 (styczeń 2022) |
| **Blender + Sollumz** | Tworzenie lub modyfikowanie modeli (pojazdy, propy, MLO, ubrania), kolizji i LOD-ów oraz eksport do formatów GTA | Oba darmowe; Blender na GPL, Sollumz to open-source'owy dodatek do Blendera (GitHub) |
| **Alchemist** (Cfx) | Konwersja zasobów Legacy dla FiveM for GTAV Enhanced i naprawa ("refine") starych zasobów Legacy | Darmowy, Windows 11, z Cfx Portal |
| **Catalyst** (Cfx) | Tworzenie efektów cząsteczkowych (`.ypt`) jako grafów węzłów z podglądem na żywo, dla Legacy i Enhanced | Od Cfx |
| **Narzędzia do ubrań** (grzyClothTool, durty-cloth-tool) | Budowanie paczek ubrań add-on i ich `.ymt` | Narzędzia społeczności; przeczytaj licencję każdego |

## Przygotuj przestrzeń roboczą (podręcznik zasobów Cfx, część 1)

1. **CodeWalker:** pobierz najnowsze wydanie z jego Discorda (`#releases`), wypakuj, uruchom *CodeWalker RPF Explorer*, wskaż folder GTA V i włącz *Options → Start in Edit Mode*. Pobierz zaktualizowany `nametables.rpf`, do którego prowadzi link, żeby nazwy zasobów się rozwiązywały.
2. **Blender:** zainstaluj aktualne wydanie z [blender.org](https://www.blender.org/download/).
3. **Sollumz:** pobierz `Sollumz.zip` z [releases](https://github.com/Sollumz/Sollumz/releases), potem w Blenderze *Edit → Preferences → Get Extensions → Install from Disk*. Zaakceptuj opcjonalną bibliotekę natywną, gdy o to zapyta: włącza bezpośredni import i eksport binarny.

{: .warning }
**Uwaga:** Pracuj na kopiach. Nigdy nie edytuj archiwów RPF instalacji GTA V, na której grasz we FiveM: FiveM strumieniuje twoje zmiany z resource'ów, a zmodyfikowana instalacja gry może przestać działać lub zostać oznaczona. Wyeksportuj to, czego potrzebujesz, edytuj i umieść wynik w folderze `stream/` resource'a.

{: .note }
**Informacja:** OpenIV i CodeWalker czytają za ciebie pliki gry; zasoby, które wypakujesz, nadal należą do Rockstar Games. Udostępniaj własne dzieła, nie pliki gry.

## Które narzędzie do jakiej pracy

| Praca | Narzędzie |
|---|---|
| Znaleźć nazwę i pozycję propa | CodeWalker (widok świata, zaznaczanie) |
| Zmniejszyć zbyt dużą teksturę | Edytor tekstur CodeWalkera lub OpenIV (zob. [Streaming i limity zasobów](streaming.md)) |
| Przesunąć lub dodać obiekty na mapie | CodeWalker (edycja ymap), potem zapis `.ymap` do resource'a |
| Zbudować MLO lub nowy model | Blender + Sollumz, potem CodeWalker do rozmieszczenia |
| Zrobić paczkę ubrań | Blender + Sollumz do modeli, narzędzie do ubrań do paczki |
| Uruchomić zasoby Legacy na Enhanced | Alchemist |

## Następne kroki

- [Dodaj mapy i MLO](maps.md), [Dodaj pojazdy](vehicles.md), [Dodaj ubrania](clothing.md).

<small>Źródła: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Sprawdzono 2026-12-13.</small>
