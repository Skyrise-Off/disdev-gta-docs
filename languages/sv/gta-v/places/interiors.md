---
title: "Interiörer"
parent: "Platser"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Grundspelet"
    url: "/sv/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/sv/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/sv/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/sv/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/sv/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/sv/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Andra uppdateringar"
    url: "/sv/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/sv/gta-v/places/interiors.html"
icon: "home"
description: "Speldatans 296 interiörer (MLO), med DLC-paketet som lägger till dem och deras position. En interiör som placerats flera gånger visar första positionen och…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interiörer

Speldatans 296 interiörer (MLO), med DLC-paketet som lägger till dem och deras position. En interiör som placerats flera gånger visar första positionen och antalet platser. En IPL är en kartfil som spelet laddar med RequestIpl. En interiör (MLO) är ett rum som redan finns i kartan: man når den via dess interiör-id och inreder den med entity sets, utan RequestIpl.

Det här är interiörer (MLO), inte IPL: anropa aldrig RequestIpl för dem. Hitta interiörens id (GetInteriorAtCoords) och växla dess entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), sedan RefreshInterior.

## Bläddra bland IPL

{% include cards.html items=page.cards size="small" %}

Källor: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, speluppdatering v3717) och [FiveM-dokumentationen om zoner](https://docs.fivem.net/docs/game-references/zones/).
