---
title: "ox_core"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 4
permalink: "/nl/fivem/frameworks/ox-core.html"
description: "Een framework van Overextended (ox_lib, ox_inventory), geschreven in TypeScript en ontworpen rond OneSync, state bags en entiteiten aan de serverkant. Jobs…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ox_core

Een framework van Overextended (ox_lib, ox_inventory), geschreven in TypeScript en ontworpen rond OneSync, state bags en entiteiten aan de serverkant. Jobs en gangs zijn "groepen"; geld staat op bankrekeningen die karakters en groepen bezitten.

<dl class="dd-facts">
<div><dt>Licentie</dt><dd><span class="vval">LGPL-3.0</span></dd></div>
<div><dt>Versie</dt><dd><span class="vval">v1.5.14 (2026-05-29)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/overextended/ox_core" rel="noopener">github.com/overextended/ox_core</a></span></dd></div>
<div><dt>Documentatie</dt><dd><span class="vval"><a href="https://coxdocs.dev/ox_core" rel="noopener">coxdocs.dev/ox_core</a></span></dd></div>
<div><dt>Afhankelijkheden</dt><dd><span class="vval"><code>oxmysql</code>, <code>ox_lib</code>, <code>MariaDB 11.4+</code></span></dd></div>
</dl>

## Installatie

Download een release (of bouw hem met `bun i` en `bun run build`), of gebruik het txAdmin-recept van Overextended. Start `oxmysql`, `ox_lib`, `ox_core`, daarna `ox_target` en `ox_inventory`. Instellingen zijn convars (`ox:characterSlots`, `ox:spawnLocation`…).

```cfg
ensure oxmysql
ensure ox_lib
ensure ox_core
ensure ox_target
ensure ox_inventory
```

## Kernbegrippen

| Taak | Code |
|---|---|
| Kernobject | <code>local Ox = require '@ox_core.lib.init'</code><button type="button" class="vcopy" data-copy="local Ox = require '@ox_core.lib.init'" data-done="Gekopieerd" aria-label="Kopiëren local Ox = require '@ox_core.lib.init'" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Speler (server) | <code>local player = Ox.GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = Ox.GetPlayer(source)" data-done="Gekopieerd" aria-label="Kopiëren local player = Ox.GetPlayer(source)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identificatie | <code>player.charId -- also player.stateId, player.userId</code><button type="button" class="vcopy" data-copy="player.charId -- also player.stateId, player.userId" data-done="Gekopieerd" aria-label="Kopiëren player.charId -- also player.stateId, player.userId" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>player.getGroup('police') -- grade, or nil</code><button type="button" class="vcopy" data-copy="player.getGroup('police') -- grade, or nil" data-done="Gekopieerd" aria-label="Kopiëren player.getGroup('police') -- grade, or nil" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job instellen | <code>player.setGroup('police', 1)</code><button type="button" class="vcopy" data-copy="player.setGroup('police', 1)" data-done="Gekopieerd" aria-label="Kopiëren player.setGroup('police', 1)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld lezen | <code>player.getAccount()</code><button type="button" class="vcopy" data-copy="player.getAccount()" data-done="Gekopieerd" aria-label="Kopiëren player.getAccount()" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld toevoegen | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().addBalance({ amount = 500, message = 'reason' })" data-done="Gekopieerd" aria-label="Kopiëren player.getAccount().addBalance({ amount = 500, message = 'reason' })" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld afhalen | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().removeBalance({ amount = 100, message = 'reason' })" data-done="Gekopieerd" aria-label="Kopiëren player.getAccount().removeBalance({ amount = 100, message = 'reason' })" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Item geven | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Gekopieerd" aria-label="Kopiëren exports.ox_inventory:AddItem(source, 'bread', 1)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Bruikbaar item | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Gekopieerd" aria-label="Kopiëren -- usable items are defined in ox_inventory (data/items.lua)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Gekopieerd" aria-label="Kopiëren lib.callback.register('res:name', function(source, ...) return true end)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Aanroepen vanaf de client | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Gekopieerd" aria-label="Kopiëren lib.callback.await('res:name', false, ...)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spelergegevens (client) | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code><button type="button" class="vcopy" data-copy="-- client OxPlayer: userId, charId, stateId, get(), getGroup()" data-done="Gekopieerd" aria-label="Kopiëren -- client OxPlayer: userId, charId, stateId, get(), getGroup()" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geldrekeningen | Bankrekeningen (OxAccount) van een karakter of een groep; contant geld is het item `money` van ox_inventory |
| Databasetabellen | `users`, `characters`, `ox_groups`, `accounts`… (door ox_core aangemaakt bij het starten) |

## Events

| Event | Kant | Argumenten |
|---|---|---|
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Gekopieerd" aria-label="Kopiëren ox:playerLoaded" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Gekopieerd" aria-label="Kopiëren ox:playerLoaded" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `playerId, isNew` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Gekopieerd" aria-label="Kopiëren ox:setGroup" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, groupName, grade` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Gekopieerd" aria-label="Kopiëren ox:setGroup" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `groupName, grade` |
| <code>ox:playerLogout</code><button type="button" class="vcopy" data-copy="ox:playerLogout" data-done="Gekopieerd" aria-label="Kopiëren ox:playerLogout" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:updatedBalance</code><button type="button" class="vcopy" data-copy="ox:updatedBalance" data-done="Gekopieerd" aria-label="Kopiëren ox:updatedBalance" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | niet vermeld |
| <code>ox:playerDeath</code><button type="button" class="vcopy" data-copy="ox:playerDeath" data-done="Gekopieerd" aria-label="Kopiëren ox:playerDeath" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | niet vermeld |

## Opmerkingen

- State bags: `groups`, `group.<name>`, `status.<name>`, `license.<name>`.
- JavaScript- en TypeScript-resources gebruiken het npm-pakket `@overextended/ox_core`.

<small>Versies: laatste release of manifestversie, gezien op 2026-12-13. Bronnen: <a href="https://coxdocs.dev/ox_core" rel="noopener">Documentatie</a>, <a href="https://github.com/overextended/ox_core" rel="noopener">GitHub</a>.</small>
