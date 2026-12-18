---
title: "Silahlar"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Yakın dövüş"
    url: "/tr/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 silah"
    icon: "sword"
  - title: "Tabancalar"
    url: "/tr/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 silah"
    icon: "crosshair"
  - title: "Hafif makineli tüfekler"
    url: "/tr/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 silah"
    icon: "bolt"
  - title: "Saldırı tüfekleri"
    url: "/tr/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 silah"
    icon: "target"
  - title: "Pompalı tüfekler"
    url: "/tr/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 silah"
    icon: "circle-dot"
  - title: "Keskin nişancı tüfekleri"
    url: "/tr/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 silah"
    icon: "focus-2"
  - title: "Makineli tüfekler"
    url: "/tr/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 silah"
    icon: "dots"
  - title: "Ağır silahlar"
    url: "/tr/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 silah"
    icon: "rocket"
  - title: "Atılabilir"
    url: "/tr/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 silah"
    icon: "bomb"
  - title: "Çeşitli"
    url: "/tr/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 silah"
    icon: "tool"
permalink: "/tr/gta-v/weapons/"
icon: "crosshair"
description: "Oyunun 113 silahının tamamı, kategorilere göre, üreticileriyle birlikte."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Silahlar

Oyunun 113 silahının tamamı, kategorilere göre, üreticileriyle birlikte.

{% include cards.html items=page.cards %}

## Üreticiler

{% include cards.html items=site.data.weapon_manufacturers_tr size="small" %}

Bir silaha doğrudan bağlantı: `<category>.md#<hash in lower case>` (ör. [Pistol](pistols.md#weapon_pistol)). Paraşüt, FiveM belgelerinin silah listesinde yoktur.

[Tüm parçalar →](components.md)

Kaynaklar: [FiveM belgeleri, silahlar](https://docs.fivem.net/docs/game-references/weapon-models/) (adlar, hash’ler, modeller, DLC’ler, resimler; Rockstar Games); üreticiler: [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers)’nin “Weapons manufactured by …” kategorileri. Erişim tarihi: 2026-12-12.
