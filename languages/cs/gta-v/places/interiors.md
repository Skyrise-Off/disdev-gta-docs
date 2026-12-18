---
title: "Interiéry"
parent: "Místa"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Základní hra"
    url: "/cs/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/cs/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/cs/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/cs/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/cs/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/cs/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Další aktualizace"
    url: "/cs/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/cs/gta-v/places/interiors.html"
icon: "home"
description: "Interiéry (MLO) z dat hry (296), s balíčkem DLC, který je přidává, a jejich pozicí. Interiér umístěný vícekrát ukazuje první pozici a počet míst. IPL je…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interiéry

Interiéry (MLO) z dat hry (296), s balíčkem DLC, který je přidává, a jejich pozicí. Interiér umístěný vícekrát ukazuje první pozici a počet míst. IPL je soubor mapy, který hra načítá pomocí RequestIpl. Interiér (MLO) je místnost, která už v mapě je: dostanete se k ní přes id interiéru a zařídíte ji entity sety, bez RequestIpl.

Jsou to interiéry (MLO), ne IPL: nikdy pro ně nevolejte RequestIpl. Zjistěte id interiéru (GetInteriorAtCoords) a přepínejte jeho entity sety (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), poté RefreshInterior.

## Procházet IPL

{% include cards.html items=page.cards size="small" %}

Zdroje: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, aktualizace hry v3717) a [dokumentace FiveM o zónách](https://docs.fivem.net/docs/game-references/zones/).
