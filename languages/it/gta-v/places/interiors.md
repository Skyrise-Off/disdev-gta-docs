---
title: "Interni"
parent: "Luoghi"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Gioco base"
    url: "/it/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/it/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/it/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/it/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/it/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/it/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Altri aggiornamenti"
    url: "/it/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/it/gta-v/places/interiors.html"
icon: "home"
description: "I 296 interni (MLO) dei dati del gioco, con il pacchetto DLC che li aggiunge e la loro posizione. Un interno piazzato più volte mostra la prima posizione e…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interni

I 296 interni (MLO) dei dati del gioco, con il pacchetto DLC che li aggiunge e la loro posizione. Un interno piazzato più volte mostra la prima posizione e il numero di luoghi. Un IPL è un file della mappa che il gioco carica con RequestIpl. Un interno (MLO) è una stanza già presente nella mappa: vi si accede con il suo id e lo si arreda con gli entity set, senza RequestIpl.

Sono interni (MLO), non IPL: non chiamare mai RequestIpl su di essi. Trova l’id dell’interno (GetInteriorAtCoords) e cambia i suoi entity set (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), poi RefreshInterior.

## Sfoglia gli IPL

{% include cards.html items=page.cards size="small" %}

Fonti: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, aggiornamento del gioco v3717) e la [documentazione FiveM sulle zone](https://docs.fivem.net/docs/game-references/zones/).
