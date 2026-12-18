---
title: "Fegyverek"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Közelharci"
    url: "/hu/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 fegyver"
    icon: "sword"
  - title: "Pisztolyok"
    url: "/hu/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 fegyver"
    icon: "crosshair"
  - title: "Géppisztolyok"
    url: "/hu/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 fegyver"
    icon: "bolt"
  - title: "Gépkarabélyok"
    url: "/hu/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 fegyver"
    icon: "target"
  - title: "Sörétes puskák"
    url: "/hu/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 fegyver"
    icon: "circle-dot"
  - title: "Mesterlövészpuskák"
    url: "/hu/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 fegyver"
    icon: "focus-2"
  - title: "Géppuskák"
    url: "/hu/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 fegyver"
    icon: "dots"
  - title: "Nehézfegyverek"
    url: "/hu/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 fegyver"
    icon: "rocket"
  - title: "Dobófegyverek"
    url: "/hu/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 fegyver"
    icon: "bomb"
  - title: "Egyéb"
    url: "/hu/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 fegyver"
    icon: "tool"
permalink: "/hu/gta-v/weapons/"
icon: "crosshair"
description: "A játék összes fegyvere (113) kategóriánként, és gyártóik."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Fegyverek

A játék összes fegyvere (113) kategóriánként, és gyártóik.

{% include cards.html items=page.cards %}

## Gyártók

{% include cards.html items=site.data.weapon_manufacturers_hu size="small" %}

Közvetlen link egy fegyverhez: `<category>.md#<hash in lower case>` (pl. [Pistol](pistols.md#weapon_pistol)). Az ejtőernyő nem szerepel a FiveM-dokumentáció fegyverlistáján.

[Összes alkatrész →](components.md)

Források: [FiveM-dokumentáció, fegyverek](https://docs.fivem.net/docs/game-references/weapon-models/) (nevek, hashek, modellek, DLC-k, képek; Rockstar Games); gyártók: a [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers) „Weapons manufactured by …” kategóriái. Megtekintve: 2026-12-12.
