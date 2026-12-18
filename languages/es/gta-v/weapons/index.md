---
title: "Armas"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Cuerpo a cuerpo"
    url: "/es/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 armas"
    icon: "sword"
  - title: "Pistolas"
    url: "/es/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 armas"
    icon: "crosshair"
  - title: "Subfusiles"
    url: "/es/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 armas"
    icon: "bolt"
  - title: "Fusiles de asalto"
    url: "/es/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 armas"
    icon: "target"
  - title: "Escopetas"
    url: "/es/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 armas"
    icon: "circle-dot"
  - title: "Fusiles de francotirador"
    url: "/es/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 armas"
    icon: "focus-2"
  - title: "Ametralladoras"
    url: "/es/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 armas"
    icon: "dots"
  - title: "Armas pesadas"
    url: "/es/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 armas"
    icon: "rocket"
  - title: "Arrojadizas"
    url: "/es/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 armas"
    icon: "bomb"
  - title: "Varios"
    url: "/es/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 armas"
    icon: "tool"
permalink: "/es/gta-v/weapons/"
icon: "crosshair"
description: "Las 113 armas del juego, por categoría, y sus fabricantes."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Armas

Las 113 armas del juego, por categoría, y sus fabricantes.

{% include cards.html items=page.cards %}

## Fabricantes

{% include cards.html items=site.data.weapon_manufacturers_es size="small" %}

Enlace directo a un arma: `<category>.md#<hash in lower case>` (p. ej. [Pistol](pistols.md#weapon_pistol)). El paracaídas no está en la lista de armas de la documentación de FiveM.

[Todos los componentes →](components.md)

Fuentes: [documentación de FiveM, armas](https://docs.fivem.net/docs/game-references/weapon-models/) (nombres, hashes, modelos, DLC, imágenes; Rockstar Games); fabricantes: categorías «Weapons manufactured by …» de la [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Consultado el 2026-12-12.
