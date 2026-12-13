---
title: "IPL"
parent: "Miejsca"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "IPL o znanym przeznaczeniu"
    url: "/pl/gta-v/places/ipls/named.html"
    image: "/assets/images/cards/places.webp"
    badge: "279"
  - title: "Gra podstawowa"
    url: "/pl/gta-v/places/ipls/base-game.html"
    image: "/assets/images/cards/places.webp"
    badge: "84"
  - title: "Aktualizacje gry podstawowej"
    url: "/pl/gta-v/places/ipls/title-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "215"
  - title: "Executives and Other Criminals"
    url: "/pl/gta-v/places/ipls/mpapartment.html"
    image: "/assets/images/cards/places.webp"
    badge: "121"
  - title: "Heists"
    url: "/pl/gta-v/places/ipls/mpheist.html"
    image: "/assets/images/cards/places.webp"
    badge: "78"
  - title: "The Chop Shop"
    url: "/pl/gta-v/places/ipls/mp2023_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Bottom Dollar Bounties"
    url: "/pl/gta-v/places/ipls/mp2024_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Agents of Sabotage"
    url: "/pl/gta-v/places/ipls/mp2024_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "Money Fronts"
    url: "/pl/gta-v/places/ipls/mp2025_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "9"
  - title: "A Safehouse in the Hills"
    url: "/pl/gta-v/places/ipls/mp2025_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "20"
  - title: "The Diamond Casino & Resort"
    url: "/pl/gta-v/places/ipls/mpvinewood.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "After Hours"
    url: "/pl/gta-v/places/ipls/mpbattle.html"
    image: "/assets/images/cards/places.webp"
    badge: "61"
  - title: "The Doomsday Heist"
    url: "/pl/gta-v/places/ipls/mpchristmas2017.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
  - title: "Arena War"
    url: "/pl/gta-v/places/ipls/mpchristmas2018.html"
    image: "/assets/images/cards/places.webp"
    badge: "5"
  - title: "Los Santos Drug Wars"
    url: "/pl/gta-v/places/ipls/mpchristmas3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Further Adventures in Finance and Felony"
    url: "/pl/gta-v/places/ipls/mpexecutive.html"
    image: "/assets/images/cards/places.webp"
    badge: "36"
  - title: "Gunrunning"
    url: "/pl/gta-v/places/ipls/mpgunrunning.html"
    image: "/assets/images/cards/places.webp"
    badge: "17"
  - title: "Cayo Perico Heist"
    url: "/pl/gta-v/places/ipls/mpheist4.html"
    image: "/assets/images/cards/places.webp"
    badge: "125"
  - title: "Import/Export"
    url: "/pl/gta-v/places/ipls/mpimportexport.html"
    image: "/assets/images/cards/places.webp"
    badge: "16"
  - title: "The Contract"
    url: "/pl/gta-v/places/ipls/mpsecurity.html"
    image: "/assets/images/cards/places.webp"
    badge: "19"
  - title: "Los Santos Tuners"
    url: "/pl/gta-v/places/ipls/mptuner.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "Inne aktualizacje"
    url: "/pl/gta-v/places/ipls/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
permalink: "/pl/gta-v/places/ipls/"
icon: "list-details"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPL

IPL (item placement list) to blok mapy, który gra ładuje lub usuwa w całości: stany budynków, wnętrza, rekwizyty misji, obszary DLC. Oto 895 IPL z danych gry, z pozycją, wnętrzem (MLO), które zawierają, i pakietem DLC, który je dodaje.

## Ładowanie i usuwanie IPL

`RequestIpl(name)` (`REQUEST_IPL`, `0x41B4893843BBDB74`), `RemoveIpl(name)` (`REMOVE_IPL`, `0xEE6C5AD3ECE0A82D`), `IsIplActive(name)` (`IS_IPL_ACTIVE`, `0x88A741E44A2B3495`). Pierwsza native ładuje IPL, druga go usuwa, a trzecia mówi, czy jest załadowany. Wszystkie trzy przyjmują nazwę IPL jako tekst. Przykład po stronie klienta:

```lua
-- Trevor's trailer: swap the tidy state for the trashed one
if IsIplActive('trevorstrailertidy') then
  RemoveIpl('trevorstrailertidy')
end
RequestIpl('trevorstrailertrash')
```

- Dane gry nie mówią, które IPL gra ładuje na starcie: sprawdź `IsIplActive`, zanim na którymś polegasz.
- Wiele IPL to stany tego samego miejsca (normalny, zniszczony, zabity deskami…): załaduj jeden i usuń pozostałe.
- IPL z aktualizacji wymagają tego pakietu DLC na serwerze (w FiveM: odpowiedniego `sv_enforceGameBuild`).
- *Pozycja* to środek IPL według danych gry, zaokrąglony do dwóch miejsc po przecinku.

## Przeglądaj IPL

{% include cards.html items=page.cards size="small" %}

Źródła: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`ipls.json`, v3717); nazwy aktualizacji ustalone przez pakiety DLC pojazdów; natives: [FiveM native reference](https://docs.fivem.net/natives/). Sprawdzono 2026-12-13.
