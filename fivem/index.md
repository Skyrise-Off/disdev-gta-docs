---
title: "FiveM"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "FiveM basics"
    url: "/fivem/basics/"
    emoji: "{ }"
    text: "Manifest, resource structure, state bags, OneSync, NUI, server.cfg, game builds, Asset Escrow"
    icon: "list-details"
  - title: "Tutorials"
    url: "/fivem/tutorials/"
    emoji: "1·2·3"
    text: "Step by step: install a server, a database, a framework, resources, vehicles, maps and clothing, then keep it up to date and safe"
    badge: "12"
    icon: "rocket"
  - title: "Frameworks"
    url: "/fivem/frameworks/"
    emoji: "FW"
    text: "ESX Legacy, QBCore, Qbox, ox_core: player, jobs, money, items, callbacks, events"
    badge: "4"
    icon: "layout-grid"
  - title: "Libraries and resources"
    url: "/fivem/libraries.html"
    emoji: "ox"
    text: "ox_lib, oxmysql, ox_inventory, ox_target and other common resources"
    badge: "10"
    icon: "puzzle"
  - title: "Developer tools"
    url: "/fivem/tools.html"
    emoji: "⚒"
    text: "Search sites, map and file editors, server panel, references"
    badge: "10"
    icon: "tool"
icon: "code"
lang: "en"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# FiveM

Reference for FiveM developers: how a resource works, the main frameworks and libraries, and the tools the community uses. Every page names its sources.

{% include cards.html items=page.cards %}
