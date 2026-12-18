---
title: "Datenbank einrichten"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 3
permalink: "/de/fivem/tutorials/database.html"
description: "Die meisten Frameworks und Scripts speichern Spieler, Geld und Items in einer MySQL-kompatiblen Datenbank, die über die Resource oxmysql angesprochen wird.…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Datenbank einrichten

Die meisten Frameworks und Scripts speichern Spieler, Geld und Items in einer MySQL-kompatiblen Datenbank, die über die Resource **oxmysql** angesprochen wird. MariaDB ist die übliche Wahl.

## Was du brauchst

- Einen laufenden Server ([Windows](install-windows.md) oder [Linux](install-linux.md)).
- Unter Windows [HeidiSQL](https://www.heidisql.com/), um die Daten anzusehen (der MariaDB-Installer kann es ebenfalls installieren).

{: .note }
**Hinweis:** Qbox verlangt MariaDB (zum Zeitpunkt des Schreibens 10.9 oder neuer); MySQL und XAMPP werden dort nicht unterstützt. Auch oxmysql empfiehlt MariaDB: Viele Resources wurden für MySQL 5.7 geschrieben und können unter MySQL 8 fehlschlagen.

## 1. MariaDB installieren

**Windows**

1. Lade den MariaDB-Installer (`.msi`, eine aktuelle LTS-Version) von [mariadb.org](https://mariadb.org/download/) herunter.
2. Starte ihn, behalte die Standardeinstellungen und lege auf Nachfrage ein starkes Passwort für den Benutzer `root` fest.
3. Lass *Install as service* angehakt, damit die Datenbank mit Windows startet. Der Standardport ist **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Beantworte die Fragen: Root-Passwort festlegen (oder die Socket-Authentifizierung beibehalten), anonyme Benutzer entfernen, Remote-Root-Login verbieten, Testdatenbank entfernen.

## 2. Die Datenbank und ihren Benutzer anlegen

Gib dem Server einen eigenen Benutzer, der nur seine eigene Datenbank erreicht. Öffne eine SQL-Konsole (`sudo mariadb` unter Linux oder der Query-Tab von HeidiSQL, als `root` angemeldet) und führe aus:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Tipp:** ESX nennt `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` und `ALTER` als die Rechte, die es braucht. Alles nur auf `fivem.*` zu gewähren ist einfacher und hält den Benutzer trotzdem von anderen Datenbanken fern.

Stattdessen mit HeidiSQL: Rechtsklick auf die Sitzung → *Create new* → *Database*; dann *Tools* → *User manager* → *Add*, einen Namen und ein Passwort vergeben, *Add object* → deine Datenbank, die Rechte anhaken, *Save*.

## 3. oxmysql verbinden

1. Lege `oxmysql` in deine Resources (txAdmin-Recipes enthalten es bereits).
2. Setze in der `server.cfg` den Verbindungsstring **vor** jeder Resource, die die Datenbank nutzt, und starte oxmysql zuerst:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Die andere akzeptierte Form:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Achtung:** Immer `set`, nie `setr` oder `sets`: Diese würden dein Passwort an jeden Spieler senden oder veröffentlichen. Vermeide `; , / ? : @ & = + $ #` im Passwort oder nutze die zweite Form, wenn es nicht anders geht.

Optionale Helfer:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Das SQL einer Resource importieren

Viele Resources liefern eine `.sql`-Datei mit. In HeidiSQL: die Datenbank `fivem` auswählen, *File* → *Run SQL file*. Unter Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB läuft nicht oder lauscht auf einem anderen Port. Starte den Dienst, prüfe den Port. |
| `Access denied for user` | Falscher Benutzer oder falsches Passwort, oder der Benutzer wurde für einen anderen Host angelegt. Lege ihn für `localhost` neu an. |
| `Unknown database` | Der Name im Verbindungsstring passt nicht zur Datenbank. |
| Fehler bei Sonderzeichen in Namen | Die Datenbank ist nicht `utf8mb4`: Lege sie mit der Zeile oben neu an. |
| `Table ... doesn't exist` | Das SQL des Frameworks oder der Resource wurde nicht importiert. |

## Nächste Schritte

- [Ein Framework installieren](framework.md).

<small>Quellen: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Abgerufen am 2026-12-13.</small>
