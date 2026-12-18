---
title: "Dodawanie ubrań"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 8
permalink: "/pl/fivem/tutorials/clothing.html"
description: "Ubrania add-on dodają nowe elementy do postaci multiplayer (mp_m_freemode_01 dla mężczyzn, mp_f_freemode_01 dla kobiet), nie zastępując ubrań z gry. Tak…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Dodawanie ubrań

Ubrania add-on dodają nowe elementy do postaci multiplayer (`mp_m_freemode_01` dla mężczyzn, `mp_f_freemode_01` dla kobiet), nie zastępując ubrań z gry. Tak działają paczki mundurów (często zwane paczkami w stylu EUP).

{: .warning }
**Uwaga:** Używaj tylko paczek, do których masz prawo. Wiele paczek mundurów podlega warunkom ich autorów; nie strumieniuj zawartości wyciągniętej z płatnych lub wyciekłych paczek.

## Jak nazywa się paczka add-on

Każda paczka ma **nazwę kolekcji**, na przykład `mp_m_freemode_01_mypack`. Każdy plik paczki zaczyna się od niej:

| Plik | Rola |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Lista drawables i tekstur paczki dla modelu męskiego |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 komponentu `jbib` (góry) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Tekstura `a` tego drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Prop (czapki: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (opcjonalny) | Dane sklepu (`SHOP_PED_APPAREL_META_FILE`) |

Ten sam zestaw istnieje z `mp_f_freemode_01` dla modelu żeńskiego. Wszystkie nazwy są pisane małymi literami.

## 1. Zbuduj resource

Narzędzia takie jak grzyClothTool lub durty-cloth-tool generują cały resource z twoich modeli. Typowy wynik:

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← subfolders are allowed in stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**Informacja:** Pliki `.meta` są potrzebne tylko do danych sklepu (nazwy, ceny, stroje używane przez sklepy z gry). Bez nich elementy nadal są strumieniowane i można je wybierać po indeksie.

## 2. Uruchom go

```cfg
ensure mypack
```

Uruchamiaj paczki ubrań przed resource'em twojego menu ubrań. Połącz się ponownie, żeby je załadować.

## 3. Poznaj limity

| Limit | Wartość (sprawdzona przez społeczność, zależy od buildu) |
|---|---|
| Drawables na komponent, na `.ymt` | 128 (`000` do `127`); większe zestawy podziel na kilka paczek |
| Tekstur na drawable | 26 (`a` do `z`) |
| Plików `.ymt` na płeć | łącznie ok. 80 do 100, razem z grą; zbyt wiele powoduje crash `SetPlayerModel` |
| Propów w całej grze, na płeć | ok. 255 (gra i add-ony razem) |

{: .tip }
**Wskazówka:** Połącz małe paczki w kilka większych narzędziem do ubrań: liczba plików `.ymt` to limit, do którego serwery dochodzą najpierw.

## 4. Zapisuj ubrania we właściwy sposób w skryptach

Każda aktualizacja gry dodaje oficjalne kolekcje **przed** własnymi, więc globalny indeks elementu add-on zmienia się po zmianie [buildu](../basics/sv-enforcegamebuild.md). Zapisuj element jako **nazwa kolekcji + indeks lokalny** za pomocą natywek kolekcji (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), a stroje będą działać po aktualizacjach.

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| Elementy nie pojawiają się w menu | Paczka nie wystartowała, nazwy nie zgadzają się z nazwą kolekcji w `.ymt` albo menu buforuje stare liczby: zrestartuj je. |
| Crash przy zmianie modelu gracza | Za dużo plików `.ymt` na płeć: połącz paczki. |
| Niewidoczne części ciała lub dziury | Element ukrywa skórę, której nie powinien, albo zły wariant `_u`/`_r`; popraw w narzędziu do ubrań. |
| Złe elementy po zmianie buildu gry | Indeksy globalne się przesunęły: użyj zapisu opartego na kolekcji (krok 4). |
| Tekstury rozmyte lub brakujące | Zbyt duży `.ytd`: zob. [Streaming i limity zasobów](streaming.md). |

## Następne kroki

- [Streaming i limity zasobów](streaming.md).

<small>Źródła: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Sprawdzono 2026-12-13.</small>
