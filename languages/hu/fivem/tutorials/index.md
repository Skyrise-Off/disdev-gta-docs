---
title: "Útmutatók"
parent: "FiveM"
nav_order: 2
has_children: true
has_toc: false
cards:
  - title: "Szerver telepítése Windowsra"
    url: "/hu/fivem/tutorials/install-windows.html"
    emoji: "1"
    text: "Artifacts, txAdmin, licenckulcs, tűzfal"
  - title: "Szerver telepítése Linuxra"
    url: "/hu/fivem/tutorials/install-linux.html"
    emoji: "2"
    text: "Debian vagy Ubuntu, artifacts, systemd vagy screen, txAdmin"
  - title: "Az adatbázis előkészítése"
    url: "/hu/fivem/tutorials/database.html"
    emoji: "3"
    text: "MariaDB, adatbázis és felhasználó, oxmysql-kapcsolat, HeidiSQL"
  - title: "Keretrendszer telepítése"
    url: "/hu/fivem/tutorials/framework.html"
    emoji: "4"
    text: "ESX Legacy, QBCore vagy Qbox txAdminnal vagy kézzel, ox-erőforrások"
  - title: "Erőforrás telepítése"
    url: "/hu/fivem/tutorials/resource.html"
    emoji: "5"
    text: "Mappa, indítási sorrend, függőségek, hibák a konzolban"
  - title: "Járművek hozzáadása"
    url: "/hu/fivem/tutorials/vehicles.html"
    emoji: "6"
    text: "Add-on vagy csere, stream mappa, meta fájlok, spawn teszt"
  - title: "Térképek és MLO-k hozzáadása"
    url: "/hu/fivem/tutorials/maps.html"
    emoji: "7"
    text: "ymap és ytyp fájlok, belső terek, IPL-ek, bob74_ipl"
  - title: "Ruhák hozzáadása"
    url: "/hu/fivem/tutorials/clothing.html"
    emoji: "8"
    text: "Add-on csomagok, fájlnevek, férfi és női modell, korlátok"
  - title: "Streaming és asset-korlátok"
    url: "/hu/fivem/tutorials/streaming.html"
    emoji: "9"
    text: "stream mappa, túl nagy assetek, textúraoptimalizálás"
  - title: "Asset-eszközök"
    url: "/hu/fivem/tutorials/asset-tools.html"
    emoji: "10"
    text: "CodeWalker, OpenIV, Blender Sollumzzal, Alchemist"
  - title: "A szerver frissítése"
    url: "/hu/fivem/tutorials/update.html"
    emoji: "11"
    text: "Artifacts, txAdmin, erőforrások, játékbuild"
  - title: "Alapvető biztonság"
    url: "/hu/fivem/tutorials/security.html"
    emoji: "12"
    text: "RCON, Script Hook, ACE-jogosultságok, titkok, kiszivárgott szkriptek"
permalink: "/hu/fivem/tutorials/"
icon: "rocket"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Útmutatók

Lépésről lépésre útmutatók szervertulajdonosoknak és fejlesztőknek. Minden oldalon rövid bevezető, számozott lépések, másolható parancsok, tippek és figyelmeztetések, hibaelhárító táblázat és források vannak.

{% include cards.html items=page.cards %}
