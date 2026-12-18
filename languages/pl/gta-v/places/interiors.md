---
title: "Wnętrza"
parent: "Miejsca"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Gra podstawowa"
    url: "/pl/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/pl/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/pl/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/pl/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/pl/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/pl/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Inne aktualizacje"
    url: "/pl/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/pl/gta-v/places/interiors.html"
icon: "home"
description: "Wnętrza (MLO) z danych gry (296), z pakietem DLC, który je dodaje, i pozycją. Wnętrze umieszczone kilka razy pokazuje pierwszą pozycję i liczbę miejsc. IPL…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Wnętrza

Wnętrza (MLO) z danych gry (296), z pakietem DLC, który je dodaje, i pozycją. Wnętrze umieszczone kilka razy pokazuje pierwszą pozycję i liczbę miejsc. IPL to plik mapy, który gra ładuje przez RequestIpl. Wnętrze (MLO) to pomieszczenie już obecne na mapie: docierasz do niego przez identyfikator wnętrza i urządzasz entity setami, bez RequestIpl.

To wnętrza (MLO), nie IPL-e: nigdy nie wywołuj dla nich RequestIpl. Znajdź identyfikator wnętrza (GetInteriorAtCoords) i przełączaj jego entity sety (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), potem RefreshInterior.

## Przeglądaj IPL

{% include cards.html items=page.cards size="small" %}

Źródła: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, aktualizacja gry v3717) i [dokumentacja FiveM o strefach](https://docs.fivem.net/docs/game-references/zones/).
