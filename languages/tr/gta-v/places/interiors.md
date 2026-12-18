---
title: "İç mekânlar"
parent: "Yerler"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "Temel oyun"
    url: "/tr/gta-v/places/interiors/base-game.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709"
    fit: "logo"
    logo_w: 46
    badge: "203"
  - title: "The Chop Shop"
    url: "/tr/gta-v/places/interiors/mp2023_02.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/c/c5/TheChopShop-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "6"
  - title: "Bikers"
    url: "/tr/gta-v/places/interiors/mpbiker.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "The Doomsday Heist"
    url: "/tr/gta-v/places/interiors/mpchristmas2017.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/a/a3/TheDoomsdayHeist-GTAO-Artwork.png/revision/latest/scale-to-width-down/480"
    badge: "18"
  - title: "Heists"
    url: "/tr/gta-v/places/interiors/mpheist.html"
    image: "https://static.wikia.nocookie.net/gtawiki/images/0/02/HeistsUpdate-GTAO-Artwork.jpg/revision/latest/scale-to-width-down/480"
    badge: "10"
  - title: "The Diamond Casino Heist"
    url: "/tr/gta-v/places/interiors/mpheist3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Diğer güncellemeler"
    url: "/tr/gta-v/places/interiors/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "42"
permalink: "/tr/gta-v/places/interiors.html"
icon: "home"
description: "Oyun verilerindeki 296 iç mekân (MLO), onları ekleyen DLC paketi ve konumlarıyla. Birden çok kez yerleştirilen iç mekân ilk konumunu ve yer sayısını…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# İç mekânlar

Oyun verilerindeki 296 iç mekân (MLO), onları ekleyen DLC paketi ve konumlarıyla. Birden çok kez yerleştirilen iç mekân ilk konumunu ve yer sayısını gösterir. IPL, oyunun RequestIpl ile yüklediği bir harita dosyasıdır. İç mekân (MLO) haritada zaten bulunan bir odadır: iç mekân kimliğiyle erişilir ve entity set’lerle donatılır, RequestIpl gerekmez.

Bunlar iç mekânlardır (MLO), IPL değildir: onlar için asla RequestIpl çağırmayın. İç mekân kimliğini (GetInteriorAtCoords) bulun ve entity set’lerini (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive) değiştirin, ardından RefreshInterior.

## IPL’lere göz atın

{% include cards.html items=page.cards size="small" %}

Kaynaklar: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`zones.json`, `mloInteriors.json`, oyun güncellemesi v3717) ve [bölgeler hakkında FiveM belgeleri](https://docs.fivem.net/docs/game-references/zones/).
