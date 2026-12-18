---
title: "Az adatbázis előkészítése"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 3
permalink: "/hu/fivem/tutorials/database.html"
description: "A legtöbb framework és script MySQL-kompatibilis adatbázisban tárolja a játékosokat, a pénzt és a tárgyakat, az oxmysql resource-on keresztül. A MariaDB a…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Az adatbázis előkészítése

A legtöbb framework és script MySQL-kompatibilis adatbázisban tárolja a játékosokat, a pénzt és a tárgyakat, az **oxmysql** resource-on keresztül. A MariaDB a szokásos választás.

## Amire szükséged van

- Egy futó szerver ([Windows](install-windows.md) vagy [Linux](install-linux.md)).
- Windowson a [HeidiSQL](https://www.heidisql.com/) az adatok megtekintéséhez (a MariaDB telepítője is telepítheti).

{: .note }
**Megjegyzés:** A Qbox MariaDB-t kér (az írás idején 10.9 vagy újabb); a MySQL és az XAMPP ott nem támogatott. Az oxmysql is a MariaDB-t ajánlja: sok resource MySQL 5.7-re készült, és MySQL 8-on hibázhat.

## 1. A MariaDB telepítése

**Windows**

1. Töltsd le a MariaDB telepítőjét (`.msi`, egy aktuális LTS verzió) a [mariadb.org](https://mariadb.org/download/) oldalról.
2. Futtasd, hagyd az alapbeállításokat, és amikor kéri, adj erős jelszót a `root` felhasználónak.
3. Hagyd bejelölve az *Install as service* opciót, hogy az adatbázis a Windowsszal induljon. Az alapértelmezett port a **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Válaszolj a kérdésekre: állíts be root jelszót (vagy tartsd meg a socket-hitelesítést), távolítsd el a névtelen felhasználókat, tiltsd le a távoli root-bejelentkezést, töröld a teszt adatbázist.

## 2. Az adatbázis és felhasználója létrehozása

Adj a szervernek egy saját felhasználót, amely csak a saját adatbázisát éri el. Nyiss egy SQL-konzolt (`sudo mariadb` Linuxon, vagy a HeidiSQL lekérdezés lapja `root`-ként bejelentkezve), és futtasd:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Tipp:** Az ESX a `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` és `ALTER` jogokat sorolja fel szükségesként. Egyszerűbb mindent megadni a `fivem.*`-on, és ez is távol tartja a felhasználót a többi adatbázistól.

HeidiSQL-lel helyette: jobb klikk a munkamenetre → *Create new* → *Database*; majd *Tools* → *User manager* → *Add*, adj nevet és jelszót, *Add object* → az adatbázisod, jelöld be a jogokat, *Save*.

## 3. Az oxmysql csatlakoztatása

1. Tedd az `oxmysql`-t a resource-aid közé (a txAdmin receptek már tartalmazzák).
2. A `server.cfg`-ben add meg a kapcsolati stringet **bármely, az adatbázist használó resource előtt**, majd az oxmysql-t indítsd először:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

A másik elfogadott forma:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Figyelem:** Mindig `set`, soha `setr` vagy `sets`: azok a jelszavadat elküldenék minden játékosnak, vagy közzétennék. Kerüld a `; , / ? : @ & = + $ #` karaktereket a jelszóban, vagy használd a második formát, ha muszáj.

Opcionális segédek:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Egy resource SQL-jének importálása

Sok resource `.sql` fájlt szállít. HeidiSQL-ben: válaszd ki a `fivem` adatbázist, *File* → *Run SQL file*. Linuxon:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | A MariaDB nem fut, vagy másik porton hallgat. Indítsd el a szolgáltatást, ellenőrizd a portot. |
| `Access denied for user` | Rossz felhasználó vagy jelszó, vagy a felhasználó másik hosztra lett létrehozva. Hozd létre újra `localhost`-ra. |
| `Unknown database` | A kapcsolati stringben lévő név nem egyezik az adatbázis nevével. |
| Hibák a nevekben lévő speciális karakterekkel | Az adatbázis nem `utf8mb4`: hozd létre újra a fenti sorral. |
| `Table ... doesn't exist` | A framework vagy a resource SQL-je nem lett importálva. |

## Következő lépések

- [Telepíts egy frameworköt](framework.md).

<small>Források: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Megtekintve: 2026-12-13.</small>
