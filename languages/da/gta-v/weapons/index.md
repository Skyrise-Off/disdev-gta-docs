---
title: "Våben"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Nærkamp"
    url: "/da/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 våben"
    icon: "sword"
  - title: "Pistoler"
    url: "/da/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 våben"
    icon: "crosshair"
  - title: "Maskinpistoler"
    url: "/da/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 våben"
    icon: "bolt"
  - title: "Stormgeværer"
    url: "/da/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 våben"
    icon: "target"
  - title: "Haglgeværer"
    url: "/da/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 våben"
    icon: "circle-dot"
  - title: "Snigskyttegeværer"
    url: "/da/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 våben"
    icon: "focus-2"
  - title: "Maskingeværer"
    url: "/da/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 våben"
    icon: "dots"
  - title: "Tunge våben"
    url: "/da/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 våben"
    icon: "rocket"
  - title: "Kastevåben"
    url: "/da/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 våben"
    icon: "bomb"
  - title: "Diverse"
    url: "/da/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 våben"
    icon: "tool"
permalink: "/da/gta-v/weapons/"
icon: "crosshair"
description: "Alle spillets 113 våben, efter kategori, og deres producenter."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Våben

Alle spillets 113 våben, efter kategori, og deres producenter.

{% include cards.html items=page.cards %}

## Producenter

{% include cards.html items=site.data.weapon_manufacturers_da size="small" %}

Direkte link til et våben: `<category>.md#<hash in lower case>` (f.eks. [Pistol](pistols.md#weapon_pistol)). Faldskærmen er ikke på våbenlisten i FiveM-dokumentationen.

[Alle komponenter →](components.md)

Kilder: [FiveM-dokumentationen, våben](https://docs.fivem.net/docs/game-references/weapon-models/) (navne, hashes, modeller, DLC, billeder; Rockstar Games); producenter: kategorierne »Weapons manufactured by …« på [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Set den 2026-12-12.
