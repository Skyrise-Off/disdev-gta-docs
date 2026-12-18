---
title: "Interiører"
parent: "Steder"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Grundspillet"
    url: "/da/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/da/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/da/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/da/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/da/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/da/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Andre opdateringer"
    url: "/da/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/da/gta-v/places/interiors.html"
icon: "home"
description: "Spildataenes 296 interiører (MLO), med DLC-pakken der tilføjer dem, og deres position. En interiør placeret flere gange viser første position og antallet af…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interiører

Spildataenes 296 interiører (MLO), med DLC-pakken der tilføjer dem, og deres position. En interiør placeret flere gange viser første position og antallet af steder. En IPL er en kortfil, som spillet indlæser med RequestIpl. En interiør (MLO) er et rum, der allerede ligger i kortet: man når det via dets interiør-id og indretter det med entity sets, uden RequestIpl.

Det er interiører (MLO), ikke IPL’er: kald aldrig RequestIpl på dem. Find interiørets id (GetInteriorAtCoords) og skift dets entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), derefter RefreshInterior.

## Gennemse IPL

{% include cards.html items=page.cards size="small" %}

Kilder: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, spilopdatering v3717) og [FiveM-dokumentationen om zoner](https://docs.fivem.net/docs/game-references/zones/).
