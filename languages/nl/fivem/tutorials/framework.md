---
title: "Een framework installeren"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 4
permalink: "/nl/fivem/tutorials/framework.html"
description: "Een framework geeft je server personages, jobs, geld en items. Kies één per server: ESX Legacy, QBCore of Qbox (vergeleken in Frameworkvergelijking). De…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een framework installeren

Een framework geeft je server personages, jobs, geld en items. Kies **één** per server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) of [Qbox](../frameworks/qbox.md) (vergeleken in [Frameworkvergelijking](../frameworks/comparison.md)). De snelste en veiligste manier is een txAdmin-recept.

## Voordat je begint

- Een server met txAdmin ([Windows](install-windows.md) of [Linux](install-linux.md)).
- Een MariaDB-database en -gebruiker ([De database instellen](database.md)).
- Je licentiesleutel van het [Cfx Portal](https://portal.cfx.re/).

## 1. Met een txAdmin-recept (aanbevolen)

1. Start een nieuw serverprofiel in txAdmin (eerste start, of *Settings* → *Master Actions* → reset, bij een verse installatie).
2. Kies **Popular Recipes** en het framework: *ESX Legacy*, *QBCore Framework* of *QBox Framework*.
3. Houd de voorgestelde datamap aan en open de **Recipe Deployer**.
4. Plak de licentiesleutel. Open de database-opties: host `localhost`, poort `3306`, je databasegebruiker, wachtwoord en databasenaam.
5. Klik op **Run Recipe**. Het recept downloadt de resources, importeert de SQL en schrijft `server.cfg`.
6. Lees de gegenereerde `server.cfg`, bewaar een kopie en klik dan op **Save & Run Server**.
7. Laat bij QBCore de eerste start afmaken: er worden eenmalig Node-pakketten (yarn) geïnstalleerd.

{: .tip }
**Tip:** Een recept geeft een samenhangende set versies die in de juiste volgorde starten. Hetzelfde met de hand opnieuw opbouwen is de belangrijkste bron van vragen als "het start niet".

## 2. Met de hand

Download de nieuwste releases van GitHub (niet de groene knop *Code* als er een release bestaat), zet ze in `resources/`, importeer de SQL-bestanden en start ze in deze volgorde.

**ESX Legacy** (importeer `es_extended.sql`, daarna de SQL van elke addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importeer `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync en een recente ox_lib en ox_inventory zijn vereist):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Let op:** Het framework moet starten vóór elke resource die het gebruikt, en oxmysql vóór het framework. Een resource die te vroeg start, faalt met fouten zoals `attempt to index a nil value (global 'ESX')`.

## 3. De ox-resources

De meeste moderne scripts vertrouwen op de Overextended-resources, welk framework je ook gebruikt (details in [Resources](../resources.md) en [Bibliotheken](../libraries.md)):

| Resource | Wat het doet | Opmerking |
|---|---|---|
| `ox_lib` | Gedeelde UI- en hulpbibliotheek (menu's, meldingen, callbacks, zones) | Laad hem in een manifest met `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Databasetoegang | Start als eerste, heeft `mysql_connection_string` nodig |
| `ox_inventory` | Slotinventaris, items, winkels, stashes | Items in `ox_inventory/data/items.lua`; start direct na het framework |
| `ox_target` | Interactie-targeting ("third eye") | Start vóór de scripts die targets toevoegen |

## 4. Controleren

1. Houd de console in de gaten tijdens het starten: elke resourceregel moet zonder rode fouten eindigen.
2. Verbind, maak een personage aan en open de inventaris.
3. Geef jezelf adminrechten met ACE (zie [Basisbeveiliging](security.md)).

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| Recept faalt tijdens het downloaden | Rate limit van GitHub of netwerkprobleem: voer het later nog eens uit. |
| `Table 'fivem.users' doesn't exist` (ESX) of `players` (QBCore) | De SQL van het framework is niet in de juiste database geïmporteerd. |
| Qbox weigert te starten | OneSync uit, `inventory:framework` niet ingesteld, of ox_lib/ox_inventory te oud. |
| Inventaris is leeg of items ontbreken | ox_inventory is vóór het framework gestart, of het item is niet gedefinieerd in `items.lua`. |
| Zwart scherm bij het aanmaken van een personage | Er zit een skin- of multicharacter-resource van een ander framework tussen: gebruik de set van het recept. |

## Volgende stappen

- [Installeer een resource](resource.md).

<small>Bronnen: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Geraadpleegd op 2026-12-13.</small>
