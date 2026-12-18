---
title: "Armi"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Corpo a corpo"
    url: "/it/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 armi"
    icon: "sword"
  - title: "Pistole"
    url: "/it/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 armi"
    icon: "crosshair"
  - title: "Mitragliette"
    url: "/it/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 armi"
    icon: "bolt"
  - title: "Fucili d'assalto"
    url: "/it/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 armi"
    icon: "target"
  - title: "Fucili a pompa"
    url: "/it/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 armi"
    icon: "circle-dot"
  - title: "Fucili di precisione"
    url: "/it/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 armi"
    icon: "focus-2"
  - title: "Mitragliatrici"
    url: "/it/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 armi"
    icon: "dots"
  - title: "Armi pesanti"
    url: "/it/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 armi"
    icon: "rocket"
  - title: "Da lancio"
    url: "/it/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 armi"
    icon: "bomb"
  - title: "Varie"
    url: "/it/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 armi"
    icon: "tool"
permalink: "/it/gta-v/weapons/"
icon: "crosshair"
description: "Tutte le 113 armi del gioco, per categoria, e i loro produttori."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Armi

Tutte le 113 armi del gioco, per categoria, e i loro produttori.

{% include cards.html items=page.cards %}

## Produttori

{% include cards.html items=site.data.weapon_manufacturers_it size="small" %}

Link diretto a un'arma: `<category>.md#<hash in lower case>` (es. [Pistol](pistols.md#weapon_pistol)). Il paracadute non è nella lista delle armi della documentazione FiveM.

[Tutti i componenti →](components.md)

Fonti: [documentazione FiveM, armi](https://docs.fivem.net/docs/game-references/weapon-models/) (nomi, hash, modelli, DLC, immagini; Rockstar Games); produttori: categorie «Weapons manufactured by …» della [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Consultato il 2026-12-12.
