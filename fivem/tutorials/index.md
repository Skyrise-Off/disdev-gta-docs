---
title: "Tutorials"
parent: "FiveM"
nav_order: 2
has_children: true
has_toc: false
cards:
  - title: "Install a server on Windows"
    url: "/fivem/tutorials/install-windows.html"
    emoji: "1"
    text: "Artifacts, txAdmin, license key, firewall"
  - title: "Install a server on Linux"
    url: "/fivem/tutorials/install-linux.html"
    emoji: "2"
    text: "Debian or Ubuntu, artifacts, systemd or screen, txAdmin"
  - title: "Set up the database"
    url: "/fivem/tutorials/database.html"
    emoji: "3"
    text: "MariaDB, database and user, oxmysql connection string, HeidiSQL"
  - title: "Install a framework"
    url: "/fivem/tutorials/framework.html"
    emoji: "4"
    text: "ESX Legacy, QBCore or Qbox with txAdmin or by hand, ox resources"
  - title: "Install a resource"
    url: "/fivem/tutorials/resource.html"
    emoji: "5"
    text: "Folder, start order, dependencies, errors in the console"
  - title: "Add vehicles"
    url: "/fivem/tutorials/vehicles.html"
    emoji: "6"
    text: "Add-on or replacement, stream folder, meta files, spawn test"
  - title: "Add maps and MLOs"
    url: "/fivem/tutorials/maps.html"
    emoji: "7"
    text: "ymap and ytyp files, interiors, IPLs, bob74_ipl"
  - title: "Add clothing"
    url: "/fivem/tutorials/clothing.html"
    emoji: "8"
    text: "Add-on packs, file naming, male and female models, limits"
  - title: "Streaming and asset limits"
    url: "/fivem/tutorials/streaming.html"
    emoji: "9"
    text: "Stream folder, oversized assets, texture optimisation"
  - title: "Asset tools"
    url: "/fivem/tutorials/asset-tools.html"
    emoji: "10"
    text: "CodeWalker, OpenIV, Blender with Sollumz, Alchemist"
  - title: "Update the server"
    url: "/fivem/tutorials/update.html"
    emoji: "11"
    text: "Artifacts, txAdmin, resources, game build"
  - title: "Basic security"
    url: "/fivem/tutorials/security.html"
    emoji: "12"
    text: "RCON, Script Hook, ACE permissions, secrets, leaked scripts"
icon: "rocket"
lang: "en"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tutorials

Step-by-step guides for server owners and developers. Each page has a short introduction, numbered steps, commands you can copy, tips and warnings, a troubleshooting table and its sources.

{% include cards.html items=page.cards %}
