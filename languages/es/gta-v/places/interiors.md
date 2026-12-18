---
title: "Interiores"
parent: "Lugares"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Juego base"
    url: "/es/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/es/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/es/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/es/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/es/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/es/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Otras actualizaciones"
    url: "/es/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/es/gta-v/places/interiors.html"
icon: "home"
description: "Los 296 interiores (MLO) de los datos del juego, con el paquete DLC que los añade y su posición. Un interior colocado varias veces muestra su primera…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interiores

Los 296 interiores (MLO) de los datos del juego, con el paquete DLC que los añade y su posición. Un interior colocado varias veces muestra su primera posición y el número de lugares. Un IPL es un archivo de mapa que el juego carga con RequestIpl. Un interior (MLO) es una sala que ya está en el mapa: se accede con su id de interior y se decora con entity sets, sin RequestIpl.

Son interiores (MLO), no IPL: nunca llames a RequestIpl con ellos. Busca el id del interior (GetInteriorAtCoords) y cambia sus entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), luego RefreshInterior.

## Explorar los IPL

{% include cards.html items=page.cards size="small" %}

Fuentes: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, actualización del juego v3717) y la [documentación de FiveM sobre zonas](https://docs.fivem.net/docs/game-references/zones/).
