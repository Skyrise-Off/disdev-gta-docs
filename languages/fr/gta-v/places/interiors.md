---
title: "Intérieurs"
parent: "Lieux"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Jeu de base"
    url: "/fr/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/fr/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/fr/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/fr/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/fr/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/fr/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Autres mises à jour"
    url: "/fr/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/fr/gta-v/places/interiors.html"
icon: "home"
description: "Les 296 intérieurs (MLO) des données du jeu, avec le pack DLC qui les ajoute et leur position. Un intérieur placé plusieurs fois montre sa première position…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Intérieurs

Les 296 intérieurs (MLO) des données du jeu, avec le pack DLC qui les ajoute et leur position. Un intérieur placé plusieurs fois montre sa première position et le nombre d’emplacements. Un IPL est un fichier de carte que le jeu charge avec RequestIpl. Un intérieur (MLO) est une pièce déjà présente dans la carte : on l’atteint par son identifiant d’intérieur et on l’habille avec des entity sets, sans RequestIpl.

Ce sont des intérieurs (MLO), pas des IPL : n’appelez jamais RequestIpl dessus. Trouvez l’identifiant d’intérieur (GetInteriorAtCoords) et changez ses entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), puis RefreshInterior.

## Parcourir les IPL

{% include cards.html items=page.cards size="small" %}

Sources : [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, mise à jour du jeu v3717) et la [documentation FiveM sur les zones](https://docs.fivem.net/docs/game-references/zones/).
