---
title: "Klargør databasen"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 3
permalink: "/da/fivem/tutorials/database.html"
description: "De fleste frameworks og scripts gemmer spillere, penge og genstande i en MySQL-kompatibel database, som nås gennem resourcen oxmysql. MariaDB er det…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Klargør databasen

De fleste frameworks og scripts gemmer spillere, penge og genstande i en MySQL-kompatibel database, som nås gennem resourcen **oxmysql**. MariaDB er det sædvanlige valg.

## Hvad du skal bruge

- En kørende server ([Windows](install-windows.md) eller [Linux](install-linux.md)).
- På Windows [HeidiSQL](https://www.heidisql.com/) til at se dataene (MariaDB-installationsprogrammet kan også installere det).

{: .note }
**Bemærk:** Qbox kræver MariaDB (10.9 eller nyere i skrivende stund); MySQL og XAMPP understøttes ikke dér. oxmysql anbefaler også MariaDB: mange resources er skrevet til MySQL 5.7 og kan fejle på MySQL 8.

## 1. Installér MariaDB

**Windows**

1. Download MariaDB-installationsprogrammet (`.msi`, en aktuel LTS-version) fra [mariadb.org](https://mariadb.org/download/).
2. Kør det, behold standardindstillingerne, og angiv en stærk adgangskode til brugeren `root`, når du bliver bedt om det.
3. Lad *Install as service* være afkrydset, så databasen starter med Windows. Standardporten er **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Besvar spørgsmålene: angiv en root-adgangskode (eller behold socket-godkendelse), fjern anonyme brugere, forbyd fjernlogin som root, fjern testdatabasen.

## 2. Opret databasen og dens bruger

Giv serveren sin egen bruger, der kun kan nå sin egen database. Åbn en SQL-konsol (`sudo mariadb` på Linux, eller forespørgselsfanen i HeidiSQL logget ind som `root`), og kør:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Tip:** ESX opfører `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` og `ALTER` som de rettigheder, det har brug for. At give alle rettigheder kun på `fivem.*` er enklere og holder stadig brugeren væk fra andre databaser.

Med HeidiSQL i stedet: højreklik på sessionen → *Create new* → *Database*; derefter *Tools* → *User manager* → *Add*, angiv et navn og en adgangskode, *Add object* → din database, afkryds rettighederne, *Save*.

## 3. Forbind oxmysql

1. Læg `oxmysql` i dine resources (txAdmin-opskrifter indeholder den allerede).
2. I `server.cfg` skal du sætte forbindelsesstrengen **før** enhver resource, der bruger databasen, og derefter starte oxmysql først:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Den anden accepterede form:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Advarsel:** Brug altid `set`, aldrig `setr` eller `sets`: de ville sende din adgangskode til alle spillere eller offentliggøre den. Undgå `; , / ? : @ & = + $ #` i adgangskoden, eller brug den anden form, hvis du må.

Valgfrie hjælpere:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Importér en resources SQL

Mange resources leveres med en `.sql`-fil. I HeidiSQL: vælg databasen `fivem`, *File* → *Run SQL file*. På Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Fejlfinding

| Problem | Løsning |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB kører ikke eller lytter på en anden port. Start tjenesten, tjek porten. |
| `Access denied for user` | Forkert bruger eller adgangskode, eller brugeren blev oprettet til en anden host. Opret den igen til `localhost`. |
| `Unknown database` | Navnet i forbindelsesstrengen svarer ikke til databasen. |
| Fejl med specialtegn i navne | Databasen er ikke `utf8mb4`: opret den igen med linjen ovenfor. |
| `Table ... doesn't exist` | Frameworkets eller resourcens SQL blev ikke importeret. |

## Næste skridt

- [Installér et framework](framework.md).

<small>Kilder: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Set den 2026-12-13.</small>
