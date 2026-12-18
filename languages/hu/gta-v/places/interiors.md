---
title: "Belső terek"
parent: "Helyszínek"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Alapjáték"
    url: "/hu/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/hu/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/hu/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/hu/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/hu/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/hu/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Egyéb frissítések"
    url: "/hu/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/hu/gta-v/places/interiors.html"
icon: "home"
description: "A játék adatainak 296 belső tere (MLO), az őket hozzáadó DLC-csomaggal és a pozíciójukkal. A többször elhelyezett belső tér az első pozíciót és a helyek…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Belső terek

A játék adatainak 296 belső tere (MLO), az őket hozzáadó DLC-csomaggal és a pozíciójukkal. A többször elhelyezett belső tér az első pozíciót és a helyek számát mutatja. Az IPL egy térképfájl, amelyet a játék a RequestIpl-lel tölt be. A belső tér (MLO) egy már a térképen lévő helyiség: a belső tér azonosítójával érhető el, entity set-ekkel rendezhető be, RequestIpl nélkül.

Ezek belső terek (MLO), nem IPL-ek: soha ne hívd rájuk a RequestIpl-t. Keresd meg a belső tér azonosítóját (GetInteriorAtCoords) és kapcsold az entity set-jeit (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), majd RefreshInterior.

## IPL-ek böngészése

{% include cards.html items=page.cards size="small" %}

Források: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, v3717-es játékfrissítés) és a [FiveM dokumentáció a zónákról](https://docs.fivem.net/docs/game-references/zones/).
