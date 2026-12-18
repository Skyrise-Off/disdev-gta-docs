---
title: "Een resource installeren"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 5
permalink: "/nl/fivem/tutorials/resource.html"
description: "A resource is a folder with a fxmanifest.lua (see Resource structure). Installing one means: put the folder in the right place, start it after what it…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een resource installeren

A resource is a folder with a `fxmanifest.lua` (see [Resource structure](../basics/resource-structure.md)). Installing one means: put the folder in the right place, start it after what it needs, and read the console.

## 1. Put the folder in place

1. Download the resource. Take a **release** zip when the author publishes one: the source code of the repository may need building (NUI) or be newer than the docs.
2. Extract it. The folder that contains `fxmanifest.lua` is the resource; its name is the resource name.
3. Rename the folder if needed: `mything-main` must become `mything` when the README or other resources refer to `mything`.
4. Move it into `resources/`, optionally inside a category folder in brackets:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Let op:** Do not nest the folder twice (`resources/mything/mything/fxmanifest.lua`): the server then sees no manifest and the resource does not exist.

## 2. Read the dependencies

Open `fxmanifest.lua` and the README. Look for:

- `dependencies { ... }` or `dependency '...'`: resources that must run first (`ox_lib`, `oxmysql`, a framework);
- `'@ox_lib/init.lua'` or `'@oxmysql/lib/MySQL.lua'` in the script lists: same thing;
- an `.sql` file to import ([Set up the database](database.md), step 4);
- items to add to your inventory, a `config.lua` to fill in.

## 3. Add it to server.cfg

Add an `ensure` line **after** its dependencies:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` starts every resource of a category folder, in alphabetical order. Name the resources that depend on each other one by one when order matters.

## 4. Start it without a full restart

In the server console or in txAdmin *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` makes the server read new or changed manifests; `ensure` starts the resource, or restarts it when it already runs (`restart mything` does the same for a running one, `stop mything` stops it).

{: .tip }
**Tip:** Changing `fxmanifest.lua`, adding files or streamed assets needs `refresh` then a restart of the resource. Players may need to reconnect to see new streamed models.

## 5. Read the errors

- **Server console** (or txAdmin): errors of server scripts, SQL errors, missing dependencies.
- **Client console**: press **F8** in game for errors of client scripts and NUI.
- Errors name the file and line: `@mything/client/main.lua:42: attempt to index a nil value`.

## Troubleshooting

| Console message | Meaning | Fix |
|---|---|---|
| `Couldn't find resource mything` | No folder with a `fxmanifest.lua` under that name | Check the folder name and nesting, then `refresh`. |
| `Could not find dependency ox_lib for resource mything` | A dependency is missing or not started | Install it and `ensure` it earlier. |
| `attempt to index a nil value (global 'ESX')` (or `QBCore`, `lib`) | The framework or ox_lib loaded after the resource, or is not declared in its manifest | Fix the start order; check the resource is made for your framework. |
| `No such export ... in resource ...` | Wrong resource name or version | Install the version the README asks for. |
| `Table ... doesn't exist` | The SQL was not imported | Import the resource's `.sql`. |
| NUI stays blank | NUI files not built or missing from `files` | Use the release zip, not the raw source. |

## Next steps

- [Add vehicles](vehicles.md), [maps](maps.md) or [clothing](clothing.md).

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Geraadpleegd op 2026-12-13.</small>
