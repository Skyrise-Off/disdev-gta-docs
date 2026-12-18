---
title: "Příprava databáze"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 3
permalink: "/cs/fivem/tutorials/database.html"
description: "Většina frameworků a skriptů ukládá hráče, peníze a předměty do databáze kompatibilní s MySQL, ke které se přistupuje přes resource oxmysql. Obvyklou volbou…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Příprava databáze

Většina frameworků a skriptů ukládá hráče, peníze a předměty do databáze kompatibilní s MySQL, ke které se přistupuje přes resource **oxmysql**. Obvyklou volbou je MariaDB.

## Co potřebuješ

- Běžící server ([Windows](install-windows.md) nebo [Linux](install-linux.md)).
- Na Windows [HeidiSQL](https://www.heidisql.com/) k prohlížení dat (instalátor MariaDB ho umí nainstalovat také).

{: .note }
**Poznámka:** Qbox vyžaduje MariaDB (v době psaní 10.9 nebo novější); MySQL a XAMPP tam nejsou podporovány. I oxmysql doporučuje MariaDB: mnoho resourců bylo napsáno pro MySQL 5.7 a na MySQL 8 může selhávat.

## 1. Instalace MariaDB

**Windows**

1. Stáhni instalátor MariaDB (`.msi`, aktuální verze LTS) z [mariadb.org](https://mariadb.org/download/).
2. Spusť ho, ponech výchozí hodnoty a na požádání nastav silné heslo pro uživatele `root`.
3. Nech zaškrtnuté *Install as service*, aby se databáze spouštěla s Windows. Výchozí port je **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Odpověz na otázky: nastav heslo roota (nebo ponech autentizaci přes socket), odeber anonymní uživatele, zakaž vzdálené přihlášení roota, odeber testovací databázi.

## 2. Vytvoření databáze a jejího uživatele

Dej serveru vlastního uživatele, který se dostane jen ke své databázi. Otevři SQL konzoli (`sudo mariadb` na Linuxu, nebo záložka dotazů v HeidiSQL přihlášeném jako `root`) a spusť:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Tip:** ESX uvádí jako potřebná oprávnění `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` a `ALTER`. Přidělit vše jen na `fivem.*` je jednodušší a uživatele to od ostatních databází stále drží dál.

S HeidiSQL místo toho: klikni pravým tlačítkem na relaci → *Create new* → *Database*; pak *Tools* → *User manager* → *Add*, zadej jméno a heslo, *Add object* → tvoje databáze, zaškrtni oprávnění, *Save*.

## 3. Připojení oxmysql

1. Dej `oxmysql` do svých resourců (recepty txAdmin ho už obsahují).
2. V `server.cfg` nastav připojovací řetězec **před** jakýmkoli resourcem, který databázi používá, a oxmysql spusť jako první:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Druhý přijímaný tvar:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Pozor:** Vždy `set`, nikdy `setr` ani `sets`: ty by tvé heslo poslaly každému hráči nebo ho zveřejnily. V hesle se vyhni znakům `; , / ? : @ & = + $ #`, nebo v nutném případě použij druhý tvar.

Volitelné pomocníky:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Import SQL resourcu

Mnoho resourců dodává soubor `.sql`. V HeidiSQL: vyber databázi `fivem`, *File* → *Run SQL file*. Na Linuxu:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Řešení potíží

| Problém | Oprava |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB neběží, nebo naslouchá na jiném portu. Spusť službu, zkontroluj port. |
| `Access denied for user` | Špatný uživatel nebo heslo, nebo byl uživatel vytvořen pro jiný host. Vytvoř ho znovu pro `localhost`. |
| `Unknown database` | Název v připojovacím řetězci neodpovídá databázi. |
| Chyby se speciálními znaky v názvech | Databáze není `utf8mb4`: vytvoř ji znovu řádkem výše. |
| `Table ... doesn't exist` | SQL frameworku nebo resourcu nebylo importováno. |

## Další kroky

- [Nainstaluj framework](framework.md).

<small>Zdroje: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Navštíveno 2026-12-13.</small>
