---
title: "Förbered databasen"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 3
permalink: "/sv/fivem/tutorials/database.html"
description: "De flesta frameworks och skript lagrar spelare, pengar och föremål i en MySQL-kompatibel databas som nås via resourcen oxmysql. MariaDB är det vanliga valet."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Förbered databasen

De flesta frameworks och skript lagrar spelare, pengar och föremål i en MySQL-kompatibel databas som nås via resourcen **oxmysql**. MariaDB är det vanliga valet.

## Det här behöver du

- En körande server ([Windows](install-windows.md) eller [Linux](install-linux.md)).
- På Windows, [HeidiSQL](https://www.heidisql.com/) för att titta på datan (MariaDB-installeraren kan installera det också).

{: .note }
**Obs:** Qbox kräver MariaDB (10.9 eller senare när detta skrevs); MySQL och XAMPP stöds inte där. oxmysql rekommenderar också MariaDB: många resources skrevs för MySQL 5.7 och kan fallera på MySQL 8.

## 1. Installera MariaDB

**Windows**

1. Ladda ner MariaDB-installeraren (`.msi`, en aktuell LTS-version) från [mariadb.org](https://mariadb.org/download/).
2. Kör den, behåll standardvalen och ange ett starkt lösenord för användaren `root` när du blir ombedd.
3. Låt *Install as service* vara ikryssat så att databasen startar med Windows. Standardporten är **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Svara på frågorna: sätt ett root-lösenord (eller behåll socketautentisering), ta bort anonyma användare, tillåt inte fjärrinloggning som root, ta bort testdatabasen.

## 2. Skapa databasen och dess användare

Ge servern en egen användare som bara kommer åt sin egen databas. Öppna en SQL-konsol (`sudo mariadb` på Linux, eller frågefliken i HeidiSQL inloggad som `root`) och kör:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Tips:** ESX listar `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` och `ALTER` som de rättigheter det behöver. Att ge allt på bara `fivem.*` är enklare och håller ändå användaren borta från andra databaser.

Med HeidiSQL i stället: högerklicka på sessionen → *Create new* → *Database*; sedan *Tools* → *User manager* → *Add*, ange ett namn och ett lösenord, *Add object* → din databas, kryssa i rättigheterna, *Save*.

## 3. Anslut oxmysql

1. Lägg `oxmysql` bland dina resources (txAdmin-recipes innehåller det redan).
2. Ange anslutningssträngen i `server.cfg` **före** alla resources som använder databasen, och starta oxmysql först:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Den andra accepterade formen:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Varning:** Använd alltid `set`, aldrig `setr` eller `sets`: de skulle skicka ditt lösenord till varje spelare eller publicera det. Undvik `; , / ? : @ & = + $ #` i lösenordet, eller använd den andra formen om du måste.

Valfria hjälpmedel:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Importera SQL för en resource

Många resources levereras med en `.sql`-fil. I HeidiSQL: välj databasen `fivem`, *File* → *Run SQL file*. På Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Felsökning

| Problem | Åtgärd |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB körs inte, eller lyssnar på en annan port. Starta tjänsten, kontrollera porten. |
| `Access denied for user` | Fel användare eller lösenord, eller så skapades användaren för en annan host. Skapa om den för `localhost`. |
| `Unknown database` | Namnet i anslutningssträngen matchar inte databasen. |
| Fel med specialtecken i namn | Databasen är inte `utf8mb4`: skapa om den med raden ovan. |
| `Table ... doesn't exist` | SQL-filen för frameworket eller resourcen importerades inte. |

## Nästa steg

- [Installera ett framework](framework.md).

<small>Källor: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Hämtad 2026-12-13.</small>
