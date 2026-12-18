---
title: "ox_core"
parent: "Frameworkuri"
grand_parent: "FiveM"
nav_order: 4
permalink: "/ro/fivem/frameworks/ox-core.html"
description: "Un framework de la Overextended (ox_lib, ox_inventory), scris în TypeScript și proiectat în jurul OneSync, al state bags și al entităților de pe server.…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ox_core

Un framework de la Overextended (ox_lib, ox_inventory), scris în TypeScript și proiectat în jurul OneSync, al state bags și al entităților de pe server. Joburile și gang-urile sunt "grupuri"; banii se află în conturi bancare deținute de personaje și de grupuri.

<dl class="dd-facts">
<div><dt>Licență</dt><dd><span class="vval">LGPL-3.0</span></dd></div>
<div><dt>Versiune</dt><dd><span class="vval">v1.5.14 (2026-05-29)</span></dd></div>
<div><dt>Depozit</dt><dd><span class="vval"><a href="https://github.com/overextended/ox_core" rel="noopener">github.com/overextended/ox_core</a></span></dd></div>
<div><dt>Documentație</dt><dd><span class="vval"><a href="https://coxdocs.dev/ox_core" rel="noopener">coxdocs.dev/ox_core</a></span></dd></div>
<div><dt>Dependențe</dt><dd><span class="vval"><code>oxmysql</code>, <code>ox_lib</code>, <code>MariaDB 11.4+</code></span></dd></div>
</dl>

## Instalare

Descarcă o versiune (sau construiește-o cu `bun i` și `bun run build`) sau folosește rețeta txAdmin Overextended. Pornește `oxmysql`, `ox_lib`, `ox_core`, apoi `ox_target` și `ox_inventory`. Setările sunt convar-uri (`ox:characterSlots`, `ox:spawnLocation`…).

```cfg
ensure oxmysql
ensure ox_lib
ensure ox_core
ensure ox_target
ensure ox_inventory
```

## Noțiuni cheie

| Sarcină | Code |
|---|---|
| Obiect principal | <code>local Ox = require '@ox_core.lib.init'</code><button type="button" class="vcopy" data-copy="local Ox = require '@ox_core.lib.init'" data-done="Copiat" aria-label="Copiază local Ox = require '@ox_core.lib.init'" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Jucător (server) | <code>local player = Ox.GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = Ox.GetPlayer(source)" data-done="Copiat" aria-label="Copiază local player = Ox.GetPlayer(source)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identificator | <code>player.charId -- also player.stateId, player.userId</code><button type="button" class="vcopy" data-copy="player.charId -- also player.stateId, player.userId" data-done="Copiat" aria-label="Copiază player.charId -- also player.stateId, player.userId" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>player.getGroup('police') -- grade, or nil</code><button type="button" class="vcopy" data-copy="player.getGroup('police') -- grade, or nil" data-done="Copiat" aria-label="Copiază player.getGroup('police') -- grade, or nil" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Setează jobul | <code>player.setGroup('police', 1)</code><button type="button" class="vcopy" data-copy="player.setGroup('police', 1)" data-done="Copiat" aria-label="Copiază player.setGroup('police', 1)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Citește banii | <code>player.getAccount()</code><button type="button" class="vcopy" data-copy="player.getAccount()" data-done="Copiat" aria-label="Copiază player.getAccount()" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Adaugă bani | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().addBalance({ amount = 500, message = 'reason' })" data-done="Copiat" aria-label="Copiază player.getAccount().addBalance({ amount = 500, message = 'reason' })" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Scade bani | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().removeBalance({ amount = 100, message = 'reason' })" data-done="Copiat" aria-label="Copiază player.getAccount().removeBalance({ amount = 100, message = 'reason' })" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dă un obiect | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Copiat" aria-label="Copiază exports.ox_inventory:AddItem(source, 'bread', 1)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Obiect utilizabil | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Copiat" aria-label="Copiază -- usable items are defined in ox_inventory (data/items.lua)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Callback de server | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Copiat" aria-label="Copiază lib.callback.register('res:name', function(source, ...) return true end)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Apel din client | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Copiat" aria-label="Copiază lib.callback.await('res:name', false, ...)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Datele jucătorului (client) | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code><button type="button" class="vcopy" data-copy="-- client OxPlayer: userId, charId, stateId, get(), getGroup()" data-done="Copiat" aria-label="Copiază -- client OxPlayer: userId, charId, stateId, get(), getGroup()" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Conturi de bani | Conturi bancare (OxAccount) deținute de un personaj sau de un grup; banii lichizi sunt obiectul `money` din ox_inventory |
| Tabele din baza de date | `users`, `characters`, `ox_groups`, `accounts`… (create de ox_core la pornire) |

## Evenimente

| Event | Parte | Argumente |
|---|---|---|
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Copiat" aria-label="Copiază ox:playerLoaded" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Copiat" aria-label="Copiază ox:playerLoaded" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `playerId, isNew` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Copiat" aria-label="Copiază ox:setGroup" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, groupName, grade` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Copiat" aria-label="Copiază ox:setGroup" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `groupName, grade` |
| <code>ox:playerLogout</code><button type="button" class="vcopy" data-copy="ox:playerLogout" data-done="Copiat" aria-label="Copiază ox:playerLogout" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:updatedBalance</code><button type="button" class="vcopy" data-copy="ox:updatedBalance" data-done="Copiat" aria-label="Copiază ox:updatedBalance" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nespecificat |
| <code>ox:playerDeath</code><button type="button" class="vcopy" data-copy="ox:playerDeath" data-done="Copiat" aria-label="Copiază ox:playerDeath" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | nespecificat |

## Note

- State bags: `groups`, `group.<name>`, `status.<name>`, `license.<name>`.
- Resursele JavaScript și TypeScript folosesc pachetul npm `@overextended/ox_core`.

<small>Versiuni: ultima lansare sau versiunea din manifest, văzută pe 2026-12-13. Surse: <a href="https://coxdocs.dev/ox_core" rel="noopener">Documentație</a>, <a href="https://github.com/overextended/ox_core" rel="noopener">GitHub</a>.</small>
