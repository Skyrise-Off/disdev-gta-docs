---
title: "Grundlegende Sicherheit"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 12
permalink: "/de/fivem/tutorials/security.html"
description: "A few settings and habits stop most attacks on a new FiveM server. Do them before you open the server to the public."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Grundlegende Sicherheit

A few settings and habits stop most attacks on a new FiveM server. Do them before you open the server to the public.

## 1. Keep the secrets secret

- Your **license key**, the database password and any API keys go in a separate file that you never share, for example `secrets.cfg`, loaded from `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Use `set` for private values. `setr` sends a value to every client and `sets` publishes it in the server list.

## 2. Remote console off

RCON (remote console over UDP) is off as long as `rcon_password` is not set. Manage the server from txAdmin instead.

{: .warning }
**Achtung:** If you really need RCON, use a long random password and never reuse it. Anyone with it controls the server.

## 3. Refuse Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) is the default: keep it. Allowing Script Hook V lets players run local mod menus on your server.

## 4. Steam identifiers (optional)

`steam_webApiKey` no longer works (since 2026-11-04). If your rules or scripts rely on `steam:` identifiers, require a linked Steam account instead:

```cfg
set sv_enforceSteamAuth true
```

Otherwise prefer the `license:` or `fivem:` identifiers, which every player has.

## 5. Permissions with ACE

FiveM's built-in access control gives rights (**ACEs**) to **principals** (groups or players). Give admin rights to identifiers, never to names:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tipp:** Frameworks map their own groups to ACE (`group.admin`, `qbcore.god`…): follow your framework's guide. txAdmin has its own admin accounts and permissions, separate from in-game ACE.

## 6. Hide player IPs

```cfg
set sv_endpointPrivacy true
```

Player IP addresses are then hidden from public server reports.

## 7. Never run leaked scripts

Leaked, "nulled" or cracked resources are a common way to plant **backdoors**: hidden code that gives a stranger admin rights, runs commands, steals your database or your license key, or calls a remote server. They also break the Cfx terms and the author's rights.

- Download resources only from their author (GitHub releases, the author's store, Cfx Portal for escrowed assets).
- Before installing a free script from an unknown source, search it for `PerformHttpRequest`, `load(`, `assert(load`, long encoded strings and obfuscated code.
- Paid resources protected with Asset Escrow are delivered to your Cfx account: you never need a "free copy".

## 8. Server-side checks in your own scripts

The client can be modified: never trust what it sends. The server must check permissions, distances, amounts and cooldowns for every event that gives money or items. Turn on `setr sv_stateBagStrictMode true` when your resources write state bags only from the server (see [State bags](../basics/state-bags.md)).

## Checklist

| Item | Done when |
|---|---|
| License key and passwords | in `secrets.cfg`, not shared |
| RCON | `rcon_password` not set |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE on identifiers, txAdmin accounts with strong passwords |
| txAdmin port 40120 | closed to the internet or limited to your IP |
| Resources | from their authors only, kept up to date ([Update the server](update.md)) |

<small>Technische Beschreibungen sind auf Englisch.</small>

<small>Quellen: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Abgerufen am 2026-12-13.</small>
