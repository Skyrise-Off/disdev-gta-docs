---
title: "De database opzetten"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 3
permalink: "/nl/fivem/tutorials/database.html"
description: "De meeste frameworks en scripts slaan spelers, geld en items op in een MySQL-compatibele database, die wordt benaderd via de resource oxmysql. MariaDB is de…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# De database opzetten

De meeste frameworks en scripts slaan spelers, geld en items op in een MySQL-compatibele database, die wordt benaderd via de resource **oxmysql**. MariaDB is de gebruikelijke keuze.

## Wat je nodig hebt

- Een draaiende server ([Windows](install-windows.md) of [Linux](install-linux.md)).
- Op Windows [HeidiSQL](https://www.heidisql.com/) om de gegevens te bekijken (het MariaDB-installatieprogramma kan het ook installeren).

{: .note }
**Opmerking:** Qbox vraagt om MariaDB (10.9 of hoger op het moment van schrijven); MySQL en XAMPP worden daar niet ondersteund. oxmysql raadt ook MariaDB aan: veel resources zijn voor MySQL 5.7 geschreven en kunnen op MySQL 8 falen.

## 1. MariaDB installeren

**Windows**

1. Download het MariaDB-installatieprogramma (`.msi`, een huidige LTS-versie) van [mariadb.org](https://mariadb.org/download/).
2. Voer het uit, houd de standaardinstellingen aan en stel een sterk wachtwoord in voor de gebruiker `root` als erom wordt gevraagd.
3. Laat *Install as service* aangevinkt, zodat de database met Windows start. De standaardpoort is **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Beantwoord de vragen: stel een rootwachtwoord in (of houd socketauthenticatie aan), verwijder anonieme gebruikers, sta geen root-login op afstand toe, verwijder de testdatabase.

## 2. De database en zijn gebruiker aanmaken

Geef de server een eigen gebruiker die alleen bij zijn eigen database kan. Open een SQL-console (`sudo mariadb` op Linux, of het querytabblad van HeidiSQL ingelogd als `root`) en voer uit:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Tip:** ESX noemt `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` en `ALTER` als de rechten die het nodig heeft. Alles toekennen op alleen `fivem.*` is eenvoudiger en houdt de gebruiker nog steeds weg van andere databases.

Met HeidiSQL in plaats daarvan: klik met rechts op de sessie → *Create new* → *Database*; daarna *Tools* → *User manager* → *Add*, geef een naam en een wachtwoord, *Add object* → je database, vink de rechten aan, *Save*.

## 3. oxmysql verbinden

1. Zet `oxmysql` in je resources (txAdmin-recepten bevatten het al).
2. Zet in `server.cfg` de verbindingsstring **vóór** elke resource die de database gebruikt en start oxmysql als eerste:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

De andere geaccepteerde vorm:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Let op:** Gebruik altijd `set`, nooit `setr` of `sets`: die zouden je wachtwoord naar elke speler sturen of publiceren. Vermijd `; , / ? : @ & = + $ #` in het wachtwoord, of gebruik de tweede vorm als het niet anders kan.

Optionele hulpmiddelen:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. De SQL van een resource importeren

Veel resources leveren een `.sql`-bestand mee. In HeidiSQL: selecteer de database `fivem`, *File* → *Run SQL file*. Op Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB draait niet, of luistert op een andere poort. Start de service, controleer de poort. |
| `Access denied for user` | Verkeerde gebruiker of wachtwoord, of de gebruiker is voor een andere host aangemaakt. Maak hem opnieuw aan voor `localhost`. |
| `Unknown database` | De naam in de verbindingsstring komt niet overeen met de database. |
| Fouten met speciale tekens in namen | De database is geen `utf8mb4`: maak hem opnieuw aan met de regel hierboven. |
| `Table ... doesn't exist` | De SQL van het framework of de resource is niet geïmporteerd. |

## Volgende stappen

- [Installeer een framework](framework.md).

<small>Bronnen: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Geraadpleegd op 2026-12-13.</small>
