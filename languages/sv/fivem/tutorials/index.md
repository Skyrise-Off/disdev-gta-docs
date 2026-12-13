---
title: "Guider"
parent: "FiveM"
nav_order: 2
has_children: true
has_toc: false
cards:
  - title: "Installera en server på Windows"
    url: "/sv/fivem/tutorials/install-windows.html"
    emoji: "1"
    text: "Artifacts, txAdmin, licensnyckel, brandvägg"
  - title: "Installera en server på Linux"
    url: "/sv/fivem/tutorials/install-linux.html"
    emoji: "2"
    text: "Debian eller Ubuntu, artifacts, systemd eller screen, txAdmin"
  - title: "Förbered databasen"
    url: "/sv/fivem/tutorials/database.html"
    emoji: "3"
    text: "MariaDB, databas och användare, oxmysql-anslutning, HeidiSQL"
  - title: "Installera ett ramverk"
    url: "/sv/fivem/tutorials/framework.html"
    emoji: "4"
    text: "ESX Legacy, QBCore eller Qbox med txAdmin eller för hand, ox-resurser"
  - title: "Installera en resurs"
    url: "/sv/fivem/tutorials/resource.html"
    emoji: "5"
    text: "Mapp, startordning, beroenden, fel i konsolen"
  - title: "Lägg till fordon"
    url: "/sv/fivem/tutorials/vehicles.html"
    emoji: "6"
    text: "Add-on eller ersättning, stream-mapp, meta-filer, spawntest"
  - title: "Lägg till kartor och MLO"
    url: "/sv/fivem/tutorials/maps.html"
    emoji: "7"
    text: "ymap- och ytyp-filer, interiörer, IPL, bob74_ipl"
  - title: "Lägg till kläder"
    url: "/sv/fivem/tutorials/clothing.html"
    emoji: "8"
    text: "Add-on-paket, filnamn, manlig och kvinnlig modell, gränser"
  - title: "Streaming och asset-gränser"
    url: "/sv/fivem/tutorials/streaming.html"
    emoji: "9"
    text: "stream-mapp, för stora assets, texturoptimering"
  - title: "Verktyg för assets"
    url: "/sv/fivem/tutorials/asset-tools.html"
    emoji: "10"
    text: "CodeWalker, OpenIV, Blender med Sollumz, Alchemist"
  - title: "Uppdatera servern"
    url: "/sv/fivem/tutorials/update.html"
    emoji: "11"
    text: "Artifacts, txAdmin, resurser, spelbygge"
  - title: "Grundläggande säkerhet"
    url: "/sv/fivem/tutorials/security.html"
    emoji: "12"
    text: "RCON, Script Hook, ACE-behörigheter, hemligheter, läckta skript"
permalink: "/sv/fivem/tutorials/"
icon: "rocket"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Guider

Steg-för-steg-guider för serverägare och utvecklare. Varje sida har en kort inledning, numrerade steg, kommandon att kopiera, tips och varningar, en felsökningstabell och sina källor.

{% include cards.html items=page.cards %}
