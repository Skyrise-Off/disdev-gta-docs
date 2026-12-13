---
title: "Tutoriels"
parent: "FiveM"
nav_order: 2
has_children: true
has_toc: false
cards:
  - title: "Installer un serveur sous Windows"
    url: "/fr/fivem/tutorials/install-windows.html"
    emoji: "1"
    text: "Artifacts, txAdmin, clé de licence, pare-feu"
  - title: "Installer un serveur sous Linux"
    url: "/fr/fivem/tutorials/install-linux.html"
    emoji: "2"
    text: "Debian ou Ubuntu, artifacts, systemd ou screen, txAdmin"
  - title: "Préparer la base de données"
    url: "/fr/fivem/tutorials/database.html"
    emoji: "3"
    text: "MariaDB, base et utilisateur, chaîne de connexion oxmysql, HeidiSQL"
  - title: "Installer un framework"
    url: "/fr/fivem/tutorials/framework.html"
    emoji: "4"
    text: "ESX Legacy, QBCore ou Qbox avec txAdmin ou à la main, ressources ox"
  - title: "Installer une ressource"
    url: "/fr/fivem/tutorials/resource.html"
    emoji: "5"
    text: "Dossier, ordre de démarrage, dépendances, erreurs dans la console"
  - title: "Ajouter des véhicules"
    url: "/fr/fivem/tutorials/vehicles.html"
    emoji: "6"
    text: "Add-on ou remplacement, dossier stream, fichiers meta, test d'apparition"
  - title: "Ajouter des cartes et des MLO"
    url: "/fr/fivem/tutorials/maps.html"
    emoji: "7"
    text: "Fichiers ymap et ytyp, intérieurs, IPL, bob74_ipl"
  - title: "Ajouter des vêtements"
    url: "/fr/fivem/tutorials/clothing.html"
    emoji: "8"
    text: "Packs add-on, noms de fichiers, modèles homme et femme, limites"
  - title: "Streaming et limites des assets"
    url: "/fr/fivem/tutorials/streaming.html"
    emoji: "9"
    text: "Dossier stream, assets trop lourds, optimisation des textures"
  - title: "Outils pour les assets"
    url: "/fr/fivem/tutorials/asset-tools.html"
    emoji: "10"
    text: "CodeWalker, OpenIV, Blender avec Sollumz, Alchemist"
  - title: "Mettre à jour le serveur"
    url: "/fr/fivem/tutorials/update.html"
    emoji: "11"
    text: "Artifacts, txAdmin, ressources, build du jeu"
  - title: "Sécurité de base"
    url: "/fr/fivem/tutorials/security.html"
    emoji: "12"
    text: "RCON, Script Hook, permissions ACE, secrets, scripts leakés"
permalink: "/fr/fivem/tutorials/"
icon: "rocket"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tutoriels

Des guides pas à pas pour les propriétaires de serveur et les développeurs. Chaque page a une courte introduction, des étapes numérotées, des commandes à copier, des astuces et avertissements, un tableau de dépannage et ses sources.

{% include cards.html items=page.cards %}
