---
title: "Interioare"
parent: "Locuri"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Jocul de bază"
    url: "/ro/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/ro/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/ro/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/ro/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/ro/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/ro/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Alte actualizări"
    url: "/ro/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/ro/gta-v/places/interiors.html"
icon: "home"
description: "Cele 296 interioare (MLO) din datele jocului, cu pachetul DLC care le adaugă și poziția lor. Un interior plasat de mai multe ori arată prima poziție și…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interioare

Cele 296 interioare (MLO) din datele jocului, cu pachetul DLC care le adaugă și poziția lor. Un interior plasat de mai multe ori arată prima poziție și numărul de locuri. Un IPL este un fișier de hartă pe care jocul îl încarcă cu RequestIpl. Un interior (MLO) este o încăpere care se află deja în hartă: ajungi la ea prin id-ul interiorului și o amenajezi cu entity set-uri, fără RequestIpl.

Acestea sunt interioare (MLO), nu IPL-uri: nu apela niciodată RequestIpl pentru ele. Găsește id-ul interiorului (GetInteriorAtCoords) și schimbă entity set-urile lui (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), apoi RefreshInterior.

## Răsfoiește IPL-urile

{% include cards.html items=page.cards size="small" %}

Surse: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, actualizarea jocului v3717) și [documentația FiveM despre zone](https://docs.fivem.net/docs/game-references/zones/).
