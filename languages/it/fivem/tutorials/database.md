---
title: "Preparare il database"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 3
permalink: "/it/fivem/tutorials/database.html"
description: "La maggior parte dei framework e degli script salva giocatori, denaro e oggetti in un database compatibile con MySQL, raggiunto tramite la resource oxmysql.…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Preparare il database

La maggior parte dei framework e degli script salva giocatori, denaro e oggetti in un database compatibile con MySQL, raggiunto tramite la resource **oxmysql**. MariaDB è la scelta abituale.

## Cosa ti serve

- Un server in esecuzione ([Windows](install-windows.md) o [Linux](install-linux.md)).
- Su Windows, [HeidiSQL](https://www.heidisql.com/) per consultare i dati (può installarlo anche l'installer di MariaDB).

{: .note }
**Nota:** Qbox richiede MariaDB (10.9 o successivo al momento della scrittura); MySQL e XAMPP non sono supportati. Anche oxmysql consiglia MariaDB: molte resource sono state scritte per MySQL 5.7 e possono fallire su MySQL 8.

## 1. Installa MariaDB

**Windows**

1. Scarica l'installer di MariaDB (`.msi`, una versione LTS attuale) da [mariadb.org](https://mariadb.org/download/).
2. Eseguilo, mantieni le impostazioni predefinite e, quando richiesto, imposta una password robusta per l'utente `root`.
3. Lascia selezionato *Install as service* così il database parte con Windows. La porta predefinita è la **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Rispondi alle domande: imposta una password per root (o mantieni l'autenticazione tramite socket), rimuovi gli utenti anonimi, vieta l'accesso remoto di root, rimuovi il database di test.

## 2. Crea il database e il suo utente

Dai al server un utente tutto suo che possa raggiungere solo il proprio database. Apri una console SQL (`sudo mariadb` su Linux, o la scheda delle query di HeidiSQL con accesso come `root`) ed esegui:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Consiglio:** ESX indica `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` e `ALTER` come permessi di cui ha bisogno. Concedere tutto solo su `fivem.*` è più semplice e tiene comunque l'utente lontano dagli altri database.

Con HeidiSQL invece: clic destro sulla sessione → *Create new* → *Database*; poi *Tools* → *User manager* → *Add*, inserisci un nome e una password, *Add object* → il tuo database, spunta i permessi, *Save*.

## 3. Collega oxmysql

1. Metti `oxmysql` nelle tue resource (le recipe di txAdmin lo includono già).
2. In `server.cfg`, imposta la stringa di connessione **prima** di qualsiasi resource che usa il database, poi avvia prima oxmysql:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

L'altra forma accettata:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Attenzione:** Usa sempre `set`, mai `setr` o `sets`: invierebbero la tua password a tutti i giocatori o la renderebbero pubblica. Evita `; , / ? : @ & = + $ #` nella password, oppure usa la seconda forma se proprio devi.

Helper facoltativi:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Importa l'SQL di una resource

Molte resource includono un file `.sql`. In HeidiSQL: seleziona il database `fivem`, *File* → *Run SQL file*. Su Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB non è in esecuzione, o ascolta su un'altra porta. Avvia il servizio, controlla la porta. |
| `Access denied for user` | Utente o password sbagliati, o l'utente è stato creato per un altro host. Ricrealo per `localhost`. |
| `Unknown database` | Il nome nella stringa di connessione non corrisponde al database. |
| Errori con caratteri speciali nei nomi | Il database non è `utf8mb4`: ricrealo con la riga qui sopra. |
| `Table ... doesn't exist` | L'SQL del framework o della resource non è stato importato. |

## Prossimi passi

- [Installa un framework](framework.md).

<small>Fonti: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Consultato il 2026-12-13.</small>
