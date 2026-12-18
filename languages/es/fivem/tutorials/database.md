---
title: "Preparar la base de datos"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 3
permalink: "/es/fivem/tutorials/database.html"
description: "Most frameworks and scripts store players, money and items in a MySQL-compatible database, reached through the oxmysql resource. MariaDB is the usual choice."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Preparar la base de datos

Most frameworks and scripts store players, money and items in a MySQL-compatible database, reached through the **oxmysql** resource. MariaDB is the usual choice.

## What you need

- A running server ([Windows](install-windows.md) or [Linux](install-linux.md)).
- On Windows, [HeidiSQL](https://www.heidisql.com/) to look at the data (the MariaDB installer can install it too).

{: .note }
**Nota:** Qbox asks for MariaDB (10.9 or later at the time of writing); MySQL and XAMPP are not supported there. oxmysql recommends MariaDB too: many resources were written for MySQL 5.7 and can fail on MySQL 8.

## 1. Install MariaDB

**Windows**

1. Download the MariaDB installer (`.msi`, a current LTS version) from [mariadb.org](https://mariadb.org/download/).
2. Run it, keep the defaults, and set a strong password for the `root` user when asked.
3. Keep *Install as service* checked so the database starts with Windows. The default port is **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Answer the questions: set a root password (or keep socket authentication), remove anonymous users, disallow remote root login, remove the test database.

## 2. Create the database and its user

Give the server its own user that can only reach its own database. Open a SQL console (`sudo mariadb` on Linux, or the query tab of HeidiSQL logged in as `root`) and run:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Consejo:** ESX lists `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` and `ALTER` as the rights it needs. Granting everything on `fivem.*` only is simpler and still keeps the user away from other databases.

With HeidiSQL instead: right-click the session → *Create new* → *Database*; then *Tools* → *User manager* → *Add*, give a name and a password, *Add object* → your database, tick the rights, *Save*.

## 3. Connect oxmysql

1. Put `oxmysql` in your resources (txAdmin recipes already include it).
2. In `server.cfg`, set the connection string **before** any resource that uses the database, then start oxmysql first:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

The other accepted form:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Atención:** Always `set`, never `setr` or `sets`: those would send your password to every player or publish it. Avoid `; , / ? : @ & = + $ #` in the password, or use the second form if you must.

Optional helpers:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Import the SQL of a resource

Many resources ship a `.sql` file. In HeidiSQL: select the `fivem` database, *File* → *Run SQL file*. On Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB is not running, or listens on another port. Start the service, check the port. |
| `Access denied for user` | Wrong user or password, or the user was created for another host. Recreate it for `localhost`. |
| `Unknown database` | The name in the connection string does not match the database. |
| Errors with special characters in names | The database is not `utf8mb4`: recreate it with the line above. |
| `Table ... doesn't exist` | The SQL of the framework or resource was not imported. |

## Next steps

- [Install a framework](framework.md).

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Consultado el 2026-12-13.</small>
