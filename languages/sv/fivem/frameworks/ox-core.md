---
title: "ox_core"
parent: "Ramverk"
grand_parent: "FiveM"
nav_order: 4
permalink: "/sv/fivem/frameworks/ox-core.html"
description: "A framework by Overextended (ox_lib, ox_inventory), written in TypeScript and designed around OneSync, state bags and server-side entities. Jobs and gangs…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ox_core

A framework by Overextended (ox_lib, ox_inventory), written in TypeScript and designed around OneSync, state bags and server-side entities. Jobs and gangs are "groups"; money lives in bank accounts that characters and groups own.

<dl class="dd-facts">
<div><dt>Licens</dt><dd><span class="vval">LGPL-3.0</span></dd></div>
<div><dt>Version</dt><dd><span class="vval">v1.5.14 (2026-05-29)</span></dd></div>
<div><dt>Repo</dt><dd><span class="vval"><a href="https://github.com/overextended/ox_core" rel="noopener">github.com/overextended/ox_core</a></span></dd></div>
<div><dt>Dokumentation</dt><dd><span class="vval"><a href="https://coxdocs.dev/ox_core" rel="noopener">coxdocs.dev/ox_core</a></span></dd></div>
<div><dt>Beroenden</dt><dd><span class="vval"><code>oxmysql</code>, <code>ox_lib</code>, <code>MariaDB 11.4+</code></span></dd></div>
</dl>

## Installation

Download a release (or build it with `bun i` and `bun run build`), or use the Overextended txAdmin recipe. Start `oxmysql`, `ox_lib`, `ox_core`, then `ox_target` and `ox_inventory`. Settings are convars (`ox:characterSlots`, `ox:spawnLocation`…).

```cfg
ensure oxmysql
ensure ox_lib
ensure ox_core
ensure ox_target
ensure ox_inventory
```

## Nyckelbegrepp

| Uppgift | Code |
|---|---|
| Kärnobjekt | <code>local Ox = require '@ox_core.lib.init'</code><button type="button" class="vcopy" data-copy="local Ox = require '@ox_core.lib.init'" data-done="Kopierat" aria-label="Kopiera local Ox = require '@ox_core.lib.init'" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spelare (server) | <code>local player = Ox.GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = Ox.GetPlayer(source)" data-done="Kopierat" aria-label="Kopiera local player = Ox.GetPlayer(source)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identifierare | <code>player.charId -- also player.stateId, player.userId</code><button type="button" class="vcopy" data-copy="player.charId -- also player.stateId, player.userId" data-done="Kopierat" aria-label="Kopiera player.charId -- also player.stateId, player.userId" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Jobb | <code>player.getGroup('police') -- grade, or nil</code><button type="button" class="vcopy" data-copy="player.getGroup('police') -- grade, or nil" data-done="Kopierat" aria-label="Kopiera player.getGroup('police') -- grade, or nil" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Sätt jobb | <code>player.setGroup('police', 1)</code><button type="button" class="vcopy" data-copy="player.setGroup('police', 1)" data-done="Kopierat" aria-label="Kopiera player.setGroup('police', 1)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Läs pengar | <code>player.getAccount()</code><button type="button" class="vcopy" data-copy="player.getAccount()" data-done="Kopierat" aria-label="Kopiera player.getAccount()" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Lägg till pengar | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().addBalance({ amount = 500, message = 'reason' })" data-done="Kopierat" aria-label="Kopiera player.getAccount().addBalance({ amount = 500, message = 'reason' })" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dra pengar | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().removeBalance({ amount = 100, message = 'reason' })" data-done="Kopierat" aria-label="Kopiera player.getAccount().removeBalance({ amount = 100, message = 'reason' })" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Ge ett föremål | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Kopierat" aria-label="Kopiera exports.ox_inventory:AddItem(source, 'bread', 1)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Användbart föremål | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Kopierat" aria-label="Kopiera -- usable items are defined in ox_inventory (data/items.lua)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Kopierat" aria-label="Kopiera lib.callback.register('res:name', function(source, ...) return true end)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Anropa från klienten | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Kopierat" aria-label="Kopiera lib.callback.await('res:name', false, ...)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spelardata (klient) | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code><button type="button" class="vcopy" data-copy="-- client OxPlayer: userId, charId, stateId, get(), getGroup()" data-done="Kopierat" aria-label="Kopiera -- client OxPlayer: userId, charId, stateId, get(), getGroup()" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pengakonton | Bank accounts (OxAccount) owned by a character or a group; cash is the `money` item of ox_inventory |
| Databastabeller | `users`, `characters`, `ox_groups`, `accounts`… (created by ox_core on start) |

## Events

| Event | Sida | Argument |
|---|---|---|
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Kopierat" aria-label="Kopiera ox:playerLoaded" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Kopierat" aria-label="Kopiera ox:playerLoaded" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `playerId, isNew` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Kopierat" aria-label="Kopiera ox:setGroup" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, groupName, grade` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Kopierat" aria-label="Kopiera ox:setGroup" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `groupName, grade` |
| <code>ox:playerLogout</code><button type="button" class="vcopy" data-copy="ox:playerLogout" data-done="Kopierat" aria-label="Kopiera ox:playerLogout" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:updatedBalance</code><button type="button" class="vcopy" data-copy="ox:updatedBalance" data-done="Kopierat" aria-label="Kopiera ox:updatedBalance" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | anges inte |
| <code>ox:playerDeath</code><button type="button" class="vcopy" data-copy="ox:playerDeath" data-done="Kopierat" aria-label="Kopiera ox:playerDeath" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | anges inte |

## Anteckningar

- State bags: `groups`, `group.<name>`, `status.<name>`, `license.<name>`.
- JavaScript and TypeScript resources use the npm package `@overextended/ox_core`.

<small>Tekniska beskrivningar är på engelska.</small>

<small>Versioner: senaste release eller manifestversion, sedd 2026-12-13. Källor: <a href="https://coxdocs.dev/ox_core" rel="noopener">Dokumentation</a>, <a href="https://github.com/overextended/ox_core" rel="noopener">GitHub</a>.</small>
