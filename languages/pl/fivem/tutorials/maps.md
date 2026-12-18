---
title: "Dodawanie map i MLO"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 7
permalink: "/pl/fivem/tutorials/maps.html"
description: "Mapy zmieniają świat: nowe budynki, propy, drogi lub MLO (własne interiory, do których można wejść). Podobnie jak pojazdy, to resource'y z folderem stream."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Dodawanie map i MLO

Mapy zmieniają świat: nowe budynki, propy, drogi lub **MLO** (własne interiory, do których można wejść). Podobnie jak pojazdy, to resource'y z folderem `stream`.

## Pliki

| Plik | Rola |
|---|---|
| `.ymap` | Rozmieszczenie: które obiekty gdzie trafiają, encje, odległości LOD, strefy timecycle |
| `.ytyp` | Archetypy: definicje obiektów oraz interioru (pomieszczenia, portale) w przypadku MLO |
| `.ydr` / `.ydd` / `.yft` | Modele |
| `.ytd` | Tekstury |
| `.ybn` | Kolizje (bez nich przepadasz pod podłogą) |
| `.ymf` (opcjonalny) | Manifest zależności mapy, zwykle `_manifest.ymf` |

{: .note }
**Informacja:** FiveM czyta też pliki `.ymap` i `.ytyp` zapisane jako surowy XML, o ile plik nazywa się `name.ymap` (bez `.xml` na końcu). Czyta je parser gry, więc zachowanie może się nieznacznie różnić od CodeWalkera.

## 1. Zbuduj resource

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

Większość map nie potrzebuje niczego więcej: pliki `.ytyp` w `stream/` są ładowane automatycznie. Niektóre paczki wymagają jawnej linii, np. `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: trzymaj się manifestu autora.

## 2. Uruchom go

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Resource'y map wystarczy uruchomić; gracze muszą połączyć się ponownie, żeby zobaczyć zmiany wprowadzone, gdy byli na serwerze.

## 3. IPL-e i interiory gry

Wiele interiorów GTA V (apartamenty, biura, bunkry, kluby nocne, North Yankton...) nie jest ładowanych domyślnie. To **IPL-e**, ładowane przez `RequestIpl` (lista i kod loadera na naszych [stronach o IPL-ach](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) ładuje brakujące części mapy i pozwala stylizować wiele interiorów z trybu fabularnego i Online z twoich własnych resource'ów:

1. Pobierz najnowszy release i skopiuj folder `bob74_ipl` do `resources/`.
2. Dodaj `ensure bob74_ipl` do `server.cfg`, przed mapami zmieniającymi te same miejsca.

{: .warning }
**Uwaga:** Własne MLO umieszczone tam, gdzie stoi już interior gry lub IPL, daje dziury, migotanie lub podwojone ściany. Przeczytaj README tego MLO: często mówi, który IPL wyłączyć (przez `RemoveIpl`) albo którą opcję bob74_ipl wyłączyć.

## 4. Sprawdź w grze

1. Idź w to miejsce (`/tp x y z` z narzędziami admina albo znacznik na mapie).
2. Wejdź do środka: ściany powinny być stałe, a światła i dźwięki spójne.
3. Obserwuj F8 pod kątem ostrzeżeń o streamingu.

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| Mapa niewidoczna | Resource nie wystartował, pliki poza `stream/` albo brak `this_is_a_map` w mapie, która go potrzebuje. |
| Przepadasz pod podłogą | Brakuje kolizji `.ybn` lub nie została załadowana; pobierz pełną paczkę. |
| Migotanie lub podwojone budynki | Dwie mapy edytują to samo miejsce albo oryginalny budynek nadal stoi: usuń jedną z nich albo konfliktujący IPL. |
| Interior ciemny lub pusty | Interior gry potrzebuje swojego IPL-a lub entity setów: załaduj je przez bob74_ipl lub `RequestIpl`. |
| Tekstury rozmyte lub brakujące przy mapie | Zbyt duże tekstury: zob. [Streaming i limity zasobów](streaming.md). |
| Brakuje mapy z niedawnej aktualizacji | [Build gry](../basics/sv-enforcegamebuild.md) jest zbyt niski. |

## Następne kroki

- [Narzędzia do zasobów](asset-tools.md) do edycji i tworzenia map (CodeWalker, Blender z Sollumz).

<small>Źródła: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Sprawdzono 2026-12-13.</small>
