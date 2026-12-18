---
title: "Innenräume"
parent: "Orte"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Basisspiel"
    url: "/de/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/de/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/de/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/de/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/de/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/de/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Weitere Updates"
    url: "/de/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/de/gta-v/places/interiors.html"
icon: "home"
description: "Die 296 Innenräume (MLO) der Spieldaten, mit dem DLC-Paket, das sie hinzufügt, und ihrer Position. Mehrfach platzierte Innenräume zeigen die erste Position…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Innenräume

Die 296 Innenräume (MLO) der Spieldaten, mit dem DLC-Paket, das sie hinzufügt, und ihrer Position. Mehrfach platzierte Innenräume zeigen die erste Position und die Anzahl der Orte. Ein IPL ist eine Kartendatei, die das Spiel mit RequestIpl lädt. Ein Innenraum (MLO) ist ein Raum, der schon in der Karte liegt: Man erreicht ihn über seine Innenraum-ID und stattet ihn mit Entity-Sets aus, ohne RequestIpl.

Das sind Innenräume (MLO), keine IPLs: Rufen Sie nie RequestIpl dafür auf. Ermitteln Sie die Innenraum-ID (GetInteriorAtCoords) und schalten Sie ihre Entity-Sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), dann RefreshInterior.

## IPLs durchsuchen

{% include cards.html items=page.cards size="small" %}

Quellen: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, Spielupdate v3717) und die [FiveM-Dokumentation zu Zonen](https://docs.fivem.net/docs/game-references/zones/).
