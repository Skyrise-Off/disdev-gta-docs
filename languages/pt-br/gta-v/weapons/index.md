---
title: "Armas"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Corpo a corpo"
    url: "/pt-br/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 armas"
    icon: "sword"
  - title: "Pistolas"
    url: "/pt-br/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 armas"
    icon: "crosshair"
  - title: "Submetralhadoras"
    url: "/pt-br/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 armas"
    icon: "bolt"
  - title: "Fuzis de assalto"
    url: "/pt-br/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 armas"
    icon: "target"
  - title: "Escopetas"
    url: "/pt-br/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 armas"
    icon: "circle-dot"
  - title: "Fuzis de precisão"
    url: "/pt-br/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 armas"
    icon: "focus-2"
  - title: "Metralhadoras"
    url: "/pt-br/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 armas"
    icon: "dots"
  - title: "Armas pesadas"
    url: "/pt-br/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 armas"
    icon: "rocket"
  - title: "Arremessáveis"
    url: "/pt-br/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 armas"
    icon: "bomb"
  - title: "Diversos"
    url: "/pt-br/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 armas"
    icon: "tool"
permalink: "/pt-br/gta-v/weapons/"
icon: "crosshair"
description: "Todas as 113 armas do jogo, por categoria, e seus fabricantes."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Armas

Todas as 113 armas do jogo, por categoria, e seus fabricantes.

{% include cards.html items=page.cards %}

## Fabricantes

{% include cards.html items=site.data.weapon_manufacturers_pt-br size="small" %}

Link direto para uma arma: `<category>.md#<hash in lower case>` (ex.: [Pistol](pistols.md#weapon_pistol)). O paraquedas não está na lista de armas da documentação do FiveM.

[Todos os componentes →](components.md)

Fontes: [documentação do FiveM, armas](https://docs.fivem.net/docs/game-references/weapon-models/) (nomes, hashes, modelos, DLC, imagens; Rockstar Games); fabricantes: categorias “Weapons manufactured by …” da [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Consultado em 2026-12-12.
