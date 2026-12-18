---
title: "ox_core"
parent: "Keretrendszerek"
grand_parent: "FiveM"
nav_order: 4
permalink: "/hu/fivem/frameworks/ox-core.html"
description: "Az Overextended (ox_lib, ox_inventory) frameworkje, TypeScriptben írva, a OneSync-re, a state bagekre és a szerveroldali entitásokra tervezve. A munkák és a…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ox_core

Az Overextended (ox_lib, ox_inventory) frameworkje, TypeScriptben írva, a OneSync-re, a state bagekre és a szerveroldali entitásokra tervezve. A munkák és a bandák „csoportok”; a pénz olyan bankszámlákon van, amelyeknek karakterek és csoportok a tulajdonosai.

<dl class="dd-facts">
<div><dt>Licenc</dt><dd><span class="vval">LGPL-3.0</span></dd></div>
<div><dt>Verzió</dt><dd><span class="vval">v1.5.14 (2026-05-29)</span></dd></div>
<div><dt>Tároló</dt><dd><span class="vval"><a href="https://github.com/overextended/ox_core" rel="noopener">github.com/overextended/ox_core</a></span></dd></div>
<div><dt>Dokumentáció</dt><dd><span class="vval"><a href="https://coxdocs.dev/ox_core" rel="noopener">coxdocs.dev/ox_core</a></span></dd></div>
<div><dt>Függőségek</dt><dd><span class="vval"><code>oxmysql</code>, <code>ox_lib</code>, <code>MariaDB 11.4+</code></span></dd></div>
</dl>

## Telepítés

Tölts le egy kiadást (vagy építsd meg a `bun i` és a `bun run build` paranccsal), vagy használd az Overextended txAdmin recipe-jét. Indítsd el az `oxmysql`, `ox_lib`, `ox_core` resource-okat, majd az `ox_target`-et és az `ox_inventory`-t. A beállítások convarok (`ox:characterSlots`, `ox:spawnLocation`…).

```cfg
ensure oxmysql
ensure ox_lib
ensure ox_core
ensure ox_target
ensure ox_inventory
```

## Kulcsfogalmak

| Feladat | Code |
|---|---|
| Fő objektum | <code>local Ox = require '@ox_core.lib.init'</code><button type="button" class="vcopy" data-copy="local Ox = require '@ox_core.lib.init'" data-done="Másolva" aria-label="Másolás local Ox = require '@ox_core.lib.init'" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Játékos (szerver) | <code>local player = Ox.GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = Ox.GetPlayer(source)" data-done="Másolva" aria-label="Másolás local player = Ox.GetPlayer(source)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Azonosító | <code>player.charId -- also player.stateId, player.userId</code><button type="button" class="vcopy" data-copy="player.charId -- also player.stateId, player.userId" data-done="Másolva" aria-label="Másolás player.charId -- also player.stateId, player.userId" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Munka | <code>player.getGroup('police') -- grade, or nil</code><button type="button" class="vcopy" data-copy="player.getGroup('police') -- grade, or nil" data-done="Másolva" aria-label="Másolás player.getGroup('police') -- grade, or nil" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Munka beállítása | <code>player.setGroup('police', 1)</code><button type="button" class="vcopy" data-copy="player.setGroup('police', 1)" data-done="Másolva" aria-label="Másolás player.setGroup('police', 1)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz lekérése | <code>player.getAccount()</code><button type="button" class="vcopy" data-copy="player.getAccount()" data-done="Másolva" aria-label="Másolás player.getAccount()" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz hozzáadása | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().addBalance({ amount = 500, message = 'reason' })" data-done="Másolva" aria-label="Másolás player.getAccount().addBalance({ amount = 500, message = 'reason' })" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz levonása | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code><button type="button" class="vcopy" data-copy="player.getAccount().removeBalance({ amount = 100, message = 'reason' })" data-done="Másolva" aria-label="Másolás player.getAccount().removeBalance({ amount = 100, message = 'reason' })" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Tárgy adása | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Másolva" aria-label="Másolás exports.ox_inventory:AddItem(source, 'bread', 1)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Használható tárgy | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Másolva" aria-label="Másolás -- usable items are defined in ox_inventory (data/items.lua)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Szerver-callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Másolva" aria-label="Másolás lib.callback.register('res:name', function(source, ...) return true end)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Hívás a kliensről | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Másolva" aria-label="Másolás lib.callback.await('res:name', false, ...)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Játékosadatok (kliens) | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code><button type="button" class="vcopy" data-copy="-- client OxPlayer: userId, charId, stateId, get(), getGroup()" data-done="Másolva" aria-label="Másolás -- client OxPlayer: userId, charId, stateId, get(), getGroup()" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénzszámlák | Bankszámlák (OxAccount), amelyeknek egy karakter vagy egy csoport a tulajdonosa; a készpénz az ox_inventory `money` tárgya |
| Adatbázistáblák | `users`, `characters`, `ox_groups`, `accounts`… (az ox_core hozza létre indításkor) |

## Eventek

| Event | Oldal | Argumentumok |
|---|---|---|
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Másolva" aria-label="Másolás ox:playerLoaded" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:playerLoaded</code><button type="button" class="vcopy" data-copy="ox:playerLoaded" data-done="Másolva" aria-label="Másolás ox:playerLoaded" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `playerId, isNew` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Másolva" aria-label="Másolás ox:setGroup" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, groupName, grade` |
| <code>ox:setGroup</code><button type="button" class="vcopy" data-copy="ox:setGroup" data-done="Másolva" aria-label="Másolás ox:setGroup" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `groupName, grade` |
| <code>ox:playerLogout</code><button type="button" class="vcopy" data-copy="ox:playerLogout" data-done="Másolva" aria-label="Másolás ox:playerLogout" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, userId, charId` |
| <code>ox:updatedBalance</code><button type="button" class="vcopy" data-copy="ox:updatedBalance" data-done="Másolva" aria-label="Másolás ox:updatedBalance" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nincs megadva |
| <code>ox:playerDeath</code><button type="button" class="vcopy" data-copy="ox:playerDeath" data-done="Másolva" aria-label="Másolás ox:playerDeath" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | nincs megadva |

## Megjegyzések

- State bagek: `groups`, `group.<name>`, `status.<name>`, `license.<name>`.
- A JavaScript és TypeScript resource-ok az `@overextended/ox_core` npm csomagot használják.

<small>Verziók: a legutóbbi kiadás vagy manifest-verzió, 2026-12-13-i állapot. Források: <a href="https://coxdocs.dev/ox_core" rel="noopener">Dokumentáció</a>, <a href="https://github.com/overextended/ox_core" rel="noopener">GitHub</a>.</small>
