---
title: "Interieurs"
parent: "Locaties"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Basisgame"
    url: "/nl/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/nl/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/nl/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/nl/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/nl/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/nl/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Andere updates"
    url: "/nl/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/nl/gta-v/places/interiors.html"
icon: "home"
description: "De 296 interieurs (MLO) van de speldata, met het DLC-pakket dat ze toevoegt en hun positie. Een interieur dat vaker geplaatst is toont de eerste positie en…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interieurs

De 296 interieurs (MLO) van de speldata, met het DLC-pakket dat ze toevoegt en hun positie. Een interieur dat vaker geplaatst is toont de eerste positie en het aantal plaatsen. Een IPL is een kaartbestand dat het spel laadt met RequestIpl. Een interieur (MLO) is een ruimte die al in de kaart zit: je bereikt het via de interieur-id en richt het in met entity sets, zonder RequestIpl.

Dit zijn interieurs (MLO), geen IPL’s: roep er nooit RequestIpl voor aan. Zoek de interieur-id (GetInteriorAtCoords) en schakel de entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), daarna RefreshInterior.

## IPL's bekijken

{% include cards.html items=page.cards size="small" %}

Bronnen: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, spelupdate v3717) en de [FiveM-documentatie over zones](https://docs.fivem.net/docs/game-references/zones/).
