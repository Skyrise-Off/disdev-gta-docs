---
title: "Interiores"
parent: "Lugares"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Jogo base"
    url: "/pt-br/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/pt-br/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/pt-br/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/pt-br/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/pt-br/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/pt-br/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Outras atualizações"
    url: "/pt-br/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/pt-br/gta-v/places/interiors.html"
icon: "home"
description: "Os 296 interiores (MLO) dos dados do jogo, com o pacote DLC que os adiciona e sua posição. Um interior colocado várias vezes mostra a primeira posição e o…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Interiores

Os 296 interiores (MLO) dos dados do jogo, com o pacote DLC que os adiciona e sua posição. Um interior colocado várias vezes mostra a primeira posição e o número de locais. Um IPL é um arquivo de mapa que o jogo carrega com RequestIpl. Um interior (MLO) é uma sala que já está no mapa: acessa-se pelo id do interior e decora-se com entity sets, sem RequestIpl.

São interiores (MLO), não IPLs: nunca chame RequestIpl para eles. Encontre o id do interior (GetInteriorAtCoords) e troque seus entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), depois RefreshInterior.

## Navegar pelos IPLs

{% include cards.html items=page.cards size="small" %}

Fontes: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, atualização do jogo v3717) e a [documentação do FiveM sobre zonas](https://docs.fivem.net/docs/game-references/zones/).
