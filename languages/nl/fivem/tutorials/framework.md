---
title: "Een framework installeren"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 4
permalink: "/nl/fivem/tutorials/framework.html"
description: "A framework gives your server characters, jobs, money and items. Pick one per server: ESX Legacy, QBCore or Qbox (compared in Framework comparison). The…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een framework installeren

A framework gives your server characters, jobs, money and items. Pick **one** per server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) or [Qbox](../frameworks/qbox.md) (compared in [Framework comparison](../frameworks/comparison.md)). The quickest and safest way is a txAdmin recipe.

## Before you start

- A server with txAdmin ([Windows](install-windows.md) or [Linux](install-linux.md)).
- A MariaDB database and user ([Set up the database](database.md)).
- Your license key from the [Cfx Portal](https://portal.cfx.re/).

## 1. With a txAdmin recipe (recommended)

1. Start a new server profile in txAdmin (first start, or *Settings* → *Master Actions* → reset, on a fresh install).
2. Choose **Popular Recipes** and the framework: *ESX Legacy*, *QBCore Framework* or *QBox Framework*.
3. Keep the suggested data folder and open the **Recipe Deployer**.
4. Paste the license key. Open the database options: host `localhost`, port `3306`, your database user, password and database name.
5. Click **Run Recipe**. The recipe downloads the resources, imports the SQL and writes `server.cfg`.
6. Read the generated `server.cfg`, keep a copy, then **Save & Run Server**.
7. On QBCore, let the first start finish: it installs Node packages (yarn) once.

{: .tip }
**Tip:** A recipe gives a coherent set of versions that start in the right order. Rebuilding the same thing by hand is the main source of "it does not start" questions.

## 2. By hand

Download the latest releases from GitHub (not the green *Code* button when a release exists), put them in `resources/`, import the SQL files, then start them in this order.

**ESX Legacy** (import `es_extended.sql`, then the SQL of each addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (import `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync and recent ox_lib and ox_inventory are required):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Let op:** The framework must start before every resource that uses it, and oxmysql before the framework. A resource started too early fails with errors such as `attempt to index a nil value (global 'ESX')`.

## 3. The ox resources

Most modern scripts rely on the Overextended resources, whatever the framework (details in [Resources](../resources.md) and [Libraries](../libraries.md)):

| Resource | What it does | Note |
|---|---|---|
| `ox_lib` | Shared UI and utility library (menus, notifications, callbacks, zones) | Load it in a manifest with `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Database access | Starts first, needs `mysql_connection_string` |
| `ox_inventory` | Slot inventory, items, shops, stashes | Items in `ox_inventory/data/items.lua`; starts right after the framework |
| `ox_target` | "Third eye" interaction targeting | Starts before the scripts that add targets |

## 4. Check

1. Watch the console during start: every resource line should end without red errors.
2. Connect, create a character, open the inventory.
3. Give yourself admin rights with ACE (see [Basic security](security.md)).

## Troubleshooting

| Problem | Fix |
|---|---|
| Recipe fails while downloading | GitHub rate limit or network issue: run it again a bit later. |
| `Table 'fivem.users' doesn't exist` (ESX) or `players` (QBCore) | The framework SQL was not imported into the right database. |
| Qbox refuses to start | OneSync off, `inventory:framework` not set, or ox_lib/ox_inventory too old. |
| Inventory is empty or items missing | ox_inventory started before the framework, or the item is not defined in `items.lua`. |
| Black screen on character creation | A skin or multicharacter resource of another framework is mixed in: use the recipe's set. |

## Next steps

- [Install a resource](resource.md).

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Geraadpleegd op 2026-12-13.</small>
