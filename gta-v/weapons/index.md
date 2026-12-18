---
title: "Weapons"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Melee"
    url: "/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 weapons"
    icon: "sword"
  - title: "Pistols"
    url: "/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 weapons"
    icon: "crosshair"
  - title: "SMGs"
    url: "/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 weapons"
    icon: "bolt"
  - title: "Assault rifles"
    url: "/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 weapons"
    icon: "target"
  - title: "Shotguns"
    url: "/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 weapons"
    icon: "circle-dot"
  - title: "Sniper rifles"
    url: "/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 weapons"
    icon: "focus-2"
  - title: "Machine guns"
    url: "/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 weapons"
    icon: "dots"
  - title: "Heavy weapons"
    url: "/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 weapons"
    icon: "rocket"
  - title: "Thrown"
    url: "/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 weapons"
    icon: "bomb"
  - title: "Miscellaneous"
    url: "/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 weapons"
    icon: "tool"
icon: "crosshair"
description: "All 113 weapons of the game, by category, and their manufacturers."
lang: "en"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Weapons

All 113 weapons of the game, by category, and their manufacturers.

{% include cards.html items=page.cards %}

## Manufacturers

{% include cards.html items=site.data.weapon_manufacturers_en size="small" %}

Direct link to a weapon: `<category>.md#<hash in lower case>` (e.g. [Pistol](pistols.md#weapon_pistol)). The parachute is not in the weapon list of the FiveM documentation.

[All components →](components.md)

Sources: [FiveM documentation, weapons](https://docs.fivem.net/docs/game-references/weapon-models/) (names, hashes, models, DLC, pictures; Rockstar Games); manufacturers: « Weapons manufactured by … » categories of the [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Consulted on 2026-12-12.
