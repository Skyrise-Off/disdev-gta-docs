---
title: "Przygotowanie bazy danych"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 3
permalink: "/pl/fivem/tutorials/database.html"
description: "Większość frameworków i skryptów przechowuje graczy, pieniądze i przedmioty w bazie zgodnej z MySQL, do której dostęp daje resource oxmysql. Zwykłym wyborem…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Przygotowanie bazy danych

Większość frameworków i skryptów przechowuje graczy, pieniądze i przedmioty w bazie zgodnej z MySQL, do której dostęp daje resource **oxmysql**. Zwykłym wyborem jest MariaDB.

## Czego potrzebujesz

- Działający serwer ([Windows](install-windows.md) lub [Linux](install-linux.md)).
- Na Windows [HeidiSQL](https://www.heidisql.com/), żeby oglądać dane (instalator MariaDB potrafi go też zainstalować).

{: .note }
**Informacja:** Qbox wymaga MariaDB (10.9 lub nowszej w chwili pisania); MySQL i XAMPP nie są tam wspierane. oxmysql też zaleca MariaDB: wiele resource'ów napisano pod MySQL 5.7 i mogą one zawodzić na MySQL 8.

## 1. Zainstaluj MariaDB

**Windows**

1. Pobierz instalator MariaDB (`.msi`, aktualna wersja LTS) z [mariadb.org](https://mariadb.org/download/).
2. Uruchom go, zostaw domyślne ustawienia i ustaw silne hasło użytkownika `root`, gdy o to poprosi.
3. Zostaw zaznaczone *Install as service*, żeby baza startowała razem z Windows. Domyślny port to **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Odpowiedz na pytania: ustaw hasło roota (lub zostaw uwierzytelnianie przez socket), usuń anonimowych użytkowników, zabroń zdalnego logowania roota, usuń bazę testową.

## 2. Utwórz bazę i jej użytkownika

Daj serwerowi własnego użytkownika, który ma dostęp tylko do jego bazy. Otwórz konsolę SQL (`sudo mariadb` na Linuksie albo karta zapytań HeidiSQL zalogowana jako `root`) i wykonaj:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Wskazówka:** ESX podaje `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` i `ALTER` jako potrzebne uprawnienia. Nadanie wszystkiego tylko na `fivem.*` jest prostsze i nadal trzyma użytkownika z dala od innych baz.

W HeidiSQL: kliknij sesję prawym przyciskiem → *Create new* → *Database*; potem *Tools* → *User manager* → *Add*, podaj nazwę i hasło, *Add object* → twoja baza, zaznacz uprawnienia, *Save*.

## 3. Podłącz oxmysql

1. Umieść `oxmysql` w resource'ach (recepty txAdmin już go zawierają).
2. W `server.cfg` ustaw ciąg połączenia **przed** każdym resource'em używającym bazy, a potem uruchom najpierw oxmysql:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Druga akceptowana forma:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Uwaga:** Zawsze `set`, nigdy `setr` ani `sets`: wysłałyby twoje hasło do każdego gracza lub je opublikowały. Unikaj w haśle znaków `; , / ? : @ & = + $ #` albo użyj drugiej formy, jeśli musisz.

Opcjonalne pomocniki:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Zaimportuj SQL resource'a

Wiele resource'ów zawiera plik `.sql`. W HeidiSQL: wybierz bazę `fivem`, *File* → *Run SQL file*. Na Linuksie:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB nie działa albo nasłuchuje na innym porcie. Uruchom usługę, sprawdź port. |
| `Access denied for user` | Zły użytkownik lub hasło albo użytkownik został utworzony dla innego hosta. Utwórz go ponownie dla `localhost`. |
| `Unknown database` | Nazwa w ciągu połączenia nie zgadza się z bazą. |
| Błędy ze znakami specjalnymi w nazwach | Baza nie jest `utf8mb4`: utwórz ją ponownie powyższą linią. |
| `Table ... doesn't exist` | SQL frameworka lub resource'a nie został zaimportowany. |

## Następne kroki

- [Zainstaluj framework](framework.md).

<small>Źródła: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Sprawdzono 2026-12-13.</small>
