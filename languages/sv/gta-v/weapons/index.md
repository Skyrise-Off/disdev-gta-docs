---
title: "Vapen"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Närstrid"
    url: "/sv/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 vapen"
    icon: "sword"
  - title: "Pistoler"
    url: "/sv/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 vapen"
    icon: "crosshair"
  - title: "Kulsprutepistoler"
    url: "/sv/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 vapen"
    icon: "bolt"
  - title: "Automatkarbiner"
    url: "/sv/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 vapen"
    icon: "target"
  - title: "Hagelgevär"
    url: "/sv/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 vapen"
    icon: "circle-dot"
  - title: "Prickskyttegevär"
    url: "/sv/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 vapen"
    icon: "focus-2"
  - title: "Kulsprutor"
    url: "/sv/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 vapen"
    icon: "dots"
  - title: "Tunga vapen"
    url: "/sv/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 vapen"
    icon: "rocket"
  - title: "Kastvapen"
    url: "/sv/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 vapen"
    icon: "bomb"
  - title: "Övrigt"
    url: "/sv/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 vapen"
    icon: "tool"
permalink: "/sv/gta-v/weapons/"
icon: "crosshair"
description: "Alla 113 vapen i spelet, per kategori, och deras tillverkare."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Vapen

Alla 113 vapen i spelet, per kategori, och deras tillverkare.

{% include cards.html items=page.cards %}

## Tillverkare

{% include cards.html items=site.data.weapon_manufacturers_sv size="small" %}

Direktlänk till ett vapen: `<category>.md#<hash in lower case>` (t.ex. [Pistol](pistols.md#weapon_pistol)). Fallskärmen finns inte i vapenlistan i FiveM-dokumentationen.

[Alla komponenter →](components.md)

Källor: [FiveM-dokumentationen, vapen](https://docs.fivem.net/docs/game-references/weapon-models/) (namn, hashar, modeller, DLC, bilder; Rockstar Games); tillverkare: kategorierna ”Weapons manufactured by …” på [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Hämtad 2026-12-12.
