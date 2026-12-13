---
title: "Tutorial"
parent: "FiveM"
nav_order: 2
has_children: true
has_toc: false
cards:
  - title: "Installare un server su Windows"
    url: "/it/fivem/tutorials/install-windows.html"
    emoji: "1"
    text: "Artifacts, txAdmin, chiave di licenza, firewall"
  - title: "Installare un server su Linux"
    url: "/it/fivem/tutorials/install-linux.html"
    emoji: "2"
    text: "Debian o Ubuntu, artifacts, systemd o screen, txAdmin"
  - title: "Preparare il database"
    url: "/it/fivem/tutorials/database.html"
    emoji: "3"
    text: "MariaDB, database e utente, stringa di connessione oxmysql, HeidiSQL"
  - title: "Installare un framework"
    url: "/it/fivem/tutorials/framework.html"
    emoji: "4"
    text: "ESX Legacy, QBCore o Qbox con txAdmin o a mano, risorse ox"
  - title: "Installare una risorsa"
    url: "/it/fivem/tutorials/resource.html"
    emoji: "5"
    text: "Cartella, ordine di avvio, dipendenze, errori nella console"
  - title: "Aggiungere veicoli"
    url: "/it/fivem/tutorials/vehicles.html"
    emoji: "6"
    text: "Add-on o sostituzione, cartella stream, file meta, prova di spawn"
  - title: "Aggiungere mappe e MLO"
    url: "/it/fivem/tutorials/maps.html"
    emoji: "7"
    text: "File ymap e ytyp, interni, IPL, bob74_ipl"
  - title: "Aggiungere vestiti"
    url: "/it/fivem/tutorials/clothing.html"
    emoji: "8"
    text: "Pacchetti add-on, nomi dei file, modelli maschile e femminile, limiti"
  - title: "Streaming e limiti degli asset"
    url: "/it/fivem/tutorials/streaming.html"
    emoji: "9"
    text: "Cartella stream, asset troppo pesanti, ottimizzazione delle texture"
  - title: "Strumenti per gli asset"
    url: "/it/fivem/tutorials/asset-tools.html"
    emoji: "10"
    text: "CodeWalker, OpenIV, Blender con Sollumz, Alchemist"
  - title: "Aggiornare il server"
    url: "/it/fivem/tutorials/update.html"
    emoji: "11"
    text: "Artifacts, txAdmin, risorse, build del gioco"
  - title: "Sicurezza di base"
    url: "/it/fivem/tutorials/security.html"
    emoji: "12"
    text: "RCON, Script Hook, permessi ACE, segreti, script leakati"
permalink: "/it/fivem/tutorials/"
icon: "rocket"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tutorial

Guide passo dopo passo per proprietari di server e sviluppatori. Ogni pagina ha una breve introduzione, passaggi numerati, comandi da copiare, consigli e avvertenze, una tabella per risolvere i problemi e le sue fonti.

{% include cards.html items=page.cards %}
