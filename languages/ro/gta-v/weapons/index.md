---
title: "Arme"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Corp la corp"
    url: "/ro/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 de arme"
    icon: "sword"
  - title: "Pistoale"
    url: "/ro/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 de arme"
    icon: "crosshair"
  - title: "Pistoale-mitralieră"
    url: "/ro/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 arme"
    icon: "bolt"
  - title: "Puști de asalt"
    url: "/ro/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 arme"
    icon: "target"
  - title: "Puști cu alice"
    url: "/ro/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 arme"
    icon: "circle-dot"
  - title: "Puști cu lunetă"
    url: "/ro/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 arme"
    icon: "focus-2"
  - title: "Mitraliere"
    url: "/ro/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 arme"
    icon: "dots"
  - title: "Arme grele"
    url: "/ro/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 arme"
    icon: "rocket"
  - title: "Arme de aruncat"
    url: "/ro/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 arme"
    icon: "bomb"
  - title: "Diverse"
    url: "/ro/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 arme"
    icon: "tool"
permalink: "/ro/gta-v/weapons/"
icon: "crosshair"
description: "Toate cele 113 arme ale jocului, pe categorii, și producătorii lor."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Arme

Toate cele 113 arme ale jocului, pe categorii, și producătorii lor.

{% include cards.html items=page.cards %}

## Producători

{% include cards.html items=site.data.weapon_manufacturers_ro size="small" %}

Link direct către o armă: `<category>.md#<hash in lower case>` (de ex. [Pistol](pistols.md#weapon_pistol)). Parașuta nu se află în lista de arme a documentației FiveM.

[Toate componentele →](components.md)

Surse: [documentația FiveM, arme](https://docs.fivem.net/docs/game-references/weapon-models/) (nume, hash-uri, modele, DLC, imagini; Rockstar Games); producători: categoriile „Weapons manufactured by …” de pe [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Consultat la 2026-12-12.
