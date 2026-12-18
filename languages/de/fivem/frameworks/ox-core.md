---
title: "ox_core"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 4
permalink: "/de/fivem/frameworks/ox-core.html"
description: "Ein Framework von Overextended (ox_lib, ox_inventory), in TypeScript geschrieben und rund um OneSync, State Bags und serverseitige Entities entworfen. Jobs…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ox_core

Ein Framework von Overextended (ox_lib, ox_inventory), in TypeScript geschrieben und rund um OneSync, State Bags und serverseitige Entities entworfen. Jobs und Gangs sind "Gruppen"; Geld liegt auf Bankkonten, die Charakteren und Gruppen gehören.

<dl class="dd-facts">
<div><dt>Lizenz</dt><dd><span class="vval">LGPL-3.0</span></dd></div>
<div><dt>Version</dt><dd><span class="vval">v1.5.14 (2026-05-29)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/overextended/ox_core" rel="noopener">github.com/overextended/ox_core</a></span></dd></div>
<div><dt>Dokumentation</dt><dd><span class="vval"><a href="https://coxdocs.dev/ox_core" rel="noopener">coxdocs.dev/ox_core</a></span></dd></div>
<div><dt>Abhängigkeiten</dt><dd><span class="vval"><code>oxmysql</code>, <code>ox_lib</code>, <code>MariaDB 11.4+</code></span></dd></div>
</dl>

## Installation

Lade ein Release herunter (oder baue es mit `bun i` und `bun run build`) oder nutze das txAdmin-Recipe von Overextended. Starte `oxmysql`, `ox_lib`, `ox_core`, dann `ox_target` und `ox_inventory`. Einstellungen sind Convars (`ox:characterSlots`, `ox:spawnLocation`…).

```cfg
ensure oxmysql
ensure ox_lib
ensure ox_core
ensure ox_target
ensure ox_inventory
```

## Grundbegriffe

| Aufgabe | Code |
|---|---|
| Core-Objekt | <code>local Ox = require '@ox_core.lib.init'</code><button type="button" class="vcopy" data-copy="local Ox = require '@ox_core.lib.init'" data-done="Kopiert" aria-label="Kopieren local Ox = require '@ox_core.lib.init'" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spieler (Server) | <code>local player = Ox.GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = Ox.GetPlayer(source)" data-done="Kopiert" aria-label="Kopieren local player = Ox.GetPlayer(source)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Kennung | <code>player.charId -- also player.stateId, player.userId</code><button type="button" class="vcopy" data-copy="player.charId -- also player.stateId, player.userId" data-done="Kopiert" aria-label="Kopieren player.charId -- also player.stateId, player.userId" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>player.getGroup('police') -- grade, or nil</code><button type="button" class="vcopy" data-copy="player.getGroup('police') -- grade, or nil" data-done="Kopiert" aria-label="Kopieren player.getGroup('police') -- grade, or nil" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job setzen | <code>player.setGroup('police', 1)</code><button type="button" class="vcopy" data-copy="player.setGroup('police', 1)" data-done="Kopiert" aria-label="Kopieren player.setGroup('police', 1)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld lesen | <code>player.getAccount()</code><button type="button" class="vcopy" data-copy="player.getAccount()" data-done="Kopiert" aria-label="Kopieren player.getAccount()" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld hinzufügen | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().addBalance({ amount = 500, message = 'reason' })" data-done="Kopiert" aria-label="Kopieren player.getAccount().addBalance({ amount = 500, message = 'reason' })" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld abziehen | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().removeBalance({ amount = 100, message = 'reason' })" data-done="Kopiert" aria-label="Kopieren player.getAccount().removeBalance({ amount = 100, message = 'reason' })" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Item geben | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Kopiert" aria-label="Kopieren exports.ox_inventory:AddItem(source, 'bread', 1)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Benutzbares Item | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Kopiert" aria-label="Kopieren -- usable items are defined in ox_inventory (data/items.lua)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-Callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Kopiert" aria-label="Kopieren lib.callback.register('res:name', function(source, ...) return true end)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Vom Client aufrufen | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Kopiert" aria-label="Kopieren lib.callback.await('res:name', false, ...)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spielerdaten (Client) | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code><button type="button" class="vcopy" data-copy="-- client OxPlayer: userId, charId, stateId, get(), getGroup()" data-done="Kopiert" aria-label="Kopieren -- client OxPlayer: userId, charId, stateId, get(), getGroup()" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geldkonten | Bankkonten (OxAccount), die einem Charakter oder einer Gruppe gehören; Bargeld ist das Item `money` von ox_inventory |
| Datenbanktabellen | `users`, `characters`, `ox_groups`, `accounts`… (von ox_core beim Start angelegt) |

## Events

| Event | Seite | Argumente |
|---|---|---|
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Kopiert" aria-label="Kopieren ox:playerLoaded" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Kopiert" aria-label="Kopieren ox:playerLoaded" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `playerId, isNew` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Kopiert" aria-label="Kopieren ox:setGroup" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, groupName, grade` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Kopiert" aria-label="Kopieren ox:setGroup" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `groupName, grade` |
| <code>ox:playerLogout</code><button type="button" class="vcopy" data-copy="ox:playerLogout" data-done="Kopiert" aria-label="Kopieren ox:playerLogout" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:updatedBalance</code><button type="button" class="vcopy" data-copy="ox:updatedBalance" data-done="Kopiert" aria-label="Kopieren ox:updatedBalance" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nicht angegeben |
| <code>ox:playerDeath</code><button type="button" class="vcopy" data-copy="ox:playerDeath" data-done="Kopiert" aria-label="Kopieren ox:playerDeath" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | nicht angegeben |

## Hinweise

- State Bags: `groups`, `group.<name>`, `status.<name>`, `license.<name>`.
- JavaScript- und TypeScript-Resources nutzen das npm-Paket `@overextended/ox_core`.

<small>Versionen: letzte Veröffentlichung oder Manifest-Version, gesehen am 2026-12-13. Quellen: <a href="https://coxdocs.dev/ox_core" rel="noopener">Dokumentation</a>, <a href="https://github.com/overextended/ox_core" rel="noopener">GitHub</a>.</small>
