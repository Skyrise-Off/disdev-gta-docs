---
title: "Pregătirea bazei de date"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 3
permalink: "/ro/fivem/tutorials/database.html"
description: "Majoritatea framework-urilor și scripturilor stochează jucători, bani și obiecte într-o bază de date compatibilă MySQL, accesată prin resursa oxmysql.…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Pregătirea bazei de date

Majoritatea framework-urilor și scripturilor stochează jucători, bani și obiecte într-o bază de date compatibilă MySQL, accesată prin resursa **oxmysql**. MariaDB este alegerea obișnuită.

## Ce îți trebuie

- Un server care rulează ([Windows](install-windows.md) sau [Linux](install-linux.md)).
- Pe Windows, [HeidiSQL](https://www.heidisql.com/) pentru a vedea datele (instalatorul MariaDB îl poate instala și el).

{: .note }
**Notă:** Qbox cere MariaDB (10.9 sau mai nou la momentul scrierii); MySQL și XAMPP nu sunt suportate acolo. Și oxmysql recomandă MariaDB: multe resurse au fost scrise pentru MySQL 5.7 și pot eșua pe MySQL 8.

## 1. Instalează MariaDB

**Windows**

1. Descarcă instalatorul MariaDB (`.msi`, o versiune LTS curentă) de pe [mariadb.org](https://mariadb.org/download/).
2. Rulează-l, păstrează valorile implicite și setează o parolă puternică pentru utilizatorul `root` când ți se cere.
3. Lasă bifat *Install as service*, ca baza de date să pornească odată cu Windows. Portul implicit este **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Răspunde la întrebări: setează o parolă root (sau păstrează autentificarea prin socket), elimină utilizatorii anonimi, interzice autentificarea root de la distanță, elimină baza de date de test.

## 2. Creează baza de date și utilizatorul ei

Dă serverului propriul utilizator, care are acces doar la propria bază de date. Deschide o consolă SQL (`sudo mariadb` pe Linux sau fila de interogări din HeidiSQL, autentificat ca `root`) și rulează:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Sfat:** ESX listează `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` și `ALTER` ca drepturi de care are nevoie. Acordarea tuturor drepturilor doar pe `fivem.*` este mai simplă și ține totuși utilizatorul departe de alte baze de date.

Cu HeidiSQL în schimb: clic dreapta pe sesiune → *Create new* → *Database*; apoi *Tools* → *User manager* → *Add*, dă un nume și o parolă, *Add object* → baza ta de date, bifează drepturile, *Save*.

## 3. Conectează oxmysql

1. Pune `oxmysql` în resursele tale (rețetele txAdmin îl includ deja).
2. În `server.cfg`, setează șirul de conexiune **înainte** de orice resursă care folosește baza de date, apoi pornește oxmysql primul:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Cealaltă formă acceptată:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Atenție:** Folosește mereu `set`, niciodată `setr` sau `sets`: acestea ar trimite parola ta fiecărui jucător sau ar publica-o. Evită `; , / ? : @ & = + $ #` în parolă sau folosește a doua formă dacă trebuie.

Ajutoare opționale:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Importă SQL-ul unei resurse

Multe resurse livrează un fișier `.sql`. În HeidiSQL: selectează baza de date `fivem`, *File* → *Run SQL file*. Pe Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Depanare

| Problemă | Remediu |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB nu rulează sau ascultă pe alt port. Pornește serviciul, verifică portul. |
| `Access denied for user` | Utilizator sau parolă greșite sau utilizatorul a fost creat pentru alt host. Recreează-l pentru `localhost`. |
| `Unknown database` | Numele din șirul de conexiune nu se potrivește cu baza de date. |
| Erori cu caractere speciale în nume | Baza de date nu este `utf8mb4`: recreeaz-o cu linia de mai sus. |
| `Table ... doesn't exist` | SQL-ul framework-ului sau al resursei nu a fost importat. |

## Pașii următori

- [Instalează un framework](framework.md).

<small>Surse: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Consultat la 2026-12-13.</small>
