---
title: "Installare un framework"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 4
permalink: "/it/fivem/tutorials/framework.html"
description: "Un framework dà al tuo server personaggi, lavori, denaro e oggetti. Scegline uno per server: ESX Legacy, QBCore o Qbox (messi a confronto in Confronto tra…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installare un framework

Un framework dà al tuo server personaggi, lavori, denaro e oggetti. Scegline **uno** per server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) o [Qbox](../frameworks/qbox.md) (messi a confronto in [Confronto tra framework](../frameworks/comparison.md)). Il modo più rapido e sicuro è una recipe di txAdmin.

## Prima di iniziare

- Un server con txAdmin ([Windows](install-windows.md) o [Linux](install-linux.md)).
- Un database MariaDB e un utente ([Configurare il database](database.md)).
- La tua chiave di licenza dal [Cfx Portal](https://portal.cfx.re/).

## 1. Con una recipe di txAdmin (consigliato)

1. Avvia un nuovo profilo del server in txAdmin (primo avvio, oppure *Settings* → *Master Actions* → reset, su un'installazione nuova).
2. Scegli **Popular Recipes** e il framework: *ESX Legacy*, *QBCore Framework* o *QBox Framework*.
3. Mantieni la cartella dei dati suggerita e apri il **Recipe Deployer**.
4. Incolla la chiave di licenza. Apri le opzioni del database: host `localhost`, porta `3306`, il tuo utente del database, password e nome del database.
5. Clicca **Run Recipe**. La recipe scarica le resource, importa l'SQL e scrive `server.cfg`.
6. Leggi il `server.cfg` generato, tienine una copia, poi **Save & Run Server**.
7. Su QBCore, lascia finire il primo avvio: installa i pacchetti Node (yarn) una volta sola.

{: .tip }
**Consiglio:** Una recipe dà un insieme coerente di versioni che partono nell'ordine giusto. Ricostruire la stessa cosa a mano è la fonte principale delle domande "non parte".

## 2. A mano

Scarica le ultime release da GitHub (non il pulsante verde *Code* quando esiste una release), mettile in `resources/`, importa i file SQL, poi avviale in quest'ordine.

**ESX Legacy** (importa `es_extended.sql`, poi l'SQL di ogni addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importa `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (servono OneSync e versioni recenti di ox_lib e ox_inventory):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Attenzione:** Il framework deve partire prima di ogni resource che lo usa, e oxmysql prima del framework. Una resource avviata troppo presto fallisce con errori come `attempt to index a nil value (global 'ESX')`.

## 3. Le resource ox

La maggior parte degli script moderni si appoggia alle resource Overextended, qualunque sia il framework (dettagli in [Resource](../resources.md) e [Librerie](../libraries.md)):

| Resource | Cosa fa | Nota |
|---|---|---|
| `ox_lib` | Libreria condivisa di UI e utilità (menu, notifiche, callback, zone) | Caricala in un manifest con `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Accesso al database | Parte per prima, richiede `mysql_connection_string` |
| `ox_inventory` | Inventario a slot, oggetti, negozi, stash | Oggetti in `ox_inventory/data/items.lua`; parte subito dopo il framework |
| `ox_target` | Interazione con il "terzo occhio" | Parte prima degli script che aggiungono target |

## 4. Controlla

1. Osserva la console durante l'avvio: ogni riga di resource dovrebbe finire senza errori rossi.
2. Connettiti, crea un personaggio, apri l'inventario.
3. Dai a te stesso i diritti di admin con ACE (vedi [Sicurezza di base](security.md)).

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| La recipe fallisce durante il download | Limite di richieste di GitHub o problema di rete: riesegui un po' più tardi. |
| `Table 'fivem.users' doesn't exist` (ESX) o `players` (QBCore) | L'SQL del framework non è stato importato nel database giusto. |
| Qbox rifiuta di partire | OneSync disattivato, `inventory:framework` non impostato, o ox_lib/ox_inventory troppo vecchi. |
| L'inventario è vuoto o mancano oggetti | ox_inventory è partito prima del framework, oppure l'oggetto non è definito in `items.lua`. |
| Schermata nera alla creazione del personaggio | È mescolata una resource skin o multicharacter di un altro framework: usa l'insieme della recipe. |

## Prossimi passi

- [Installa una resource](resource.md).

<small>Fonti: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Consultato il 2026-12-13.</small>
