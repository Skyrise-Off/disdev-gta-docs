---
title: "Qbox"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 3
permalink: "/nl/fivem/frameworks/qbox.html"
description: "A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Qbox

A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts working: `qbx_core` provides `qb-core`.

<dl class="dd-facts">
<div><dt>Licentie</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Versie</dt><dd><span class="vval">v1.24.1 (2026-10-30)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/Qbox-project/qbx_core" rel="noopener">github.com/Qbox-project/qbx_core</a></span></dd></div>
<div><dt>Documentatie</dt><dd><span class="vval"><a href="https://docs.qbox.re/" rel="noopener">docs.qbox.re</a></span></dd></div>
<div><dt>Afhankelijkheden</dt><dd><span class="vval"><code>ox_lib</code>, <code>oxmysql</code>, <code>ox_inventory</code>, <code>/onesync</code></span></dd></div>
</dl>

## Installatie

Use the Qbox recipe of txAdmin. The server refuses to start without OneSync, a recent ox_lib and ox_inventory, and `setr inventory:framework "qbx"`. Start order: `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

## Kernbegrippen

| Taak | Code |
|---|---|
| Kernobject | <code>-- no core object: call the exports of qbx_core</code><button type="button" class="vcopy" data-copy="-- no core object: call the exports of qbx_core" data-done="Gekopieerd" aria-label="Kopiëren -- no core object: call the exports of qbx_core" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Speler (server) | <code>local player = exports.qbx_core:GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = exports.qbx_core:GetPlayer(source)" data-done="Gekopieerd" aria-label="Kopiëren local player = exports.qbx_core:GetPlayer(source)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identificatie | <code>player.PlayerData.citizenid</code><button type="button" class="vcopy" data-copy="player.PlayerData.citizenid" data-done="Gekopieerd" aria-label="Kopiëren player.PlayerData.citizenid" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code><button type="button" class="vcopy" data-copy="player.PlayerData.job -- name, label, onduty, isboss, grade.level" data-done="Gekopieerd" aria-label="Kopiëren player.PlayerData.job -- name, label, onduty, isboss, grade.level" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job instellen | <code>exports.qbx_core:SetJob(source, 'police', 0)</code><button type="button" class="vcopy" data-copy="exports.qbx_core:SetJob(source, 'police', 0)" data-done="Gekopieerd" aria-label="Kopiëren exports.qbx_core:SetJob(source, 'police', 0)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld lezen | <code>exports.qbx_core:GetMoney(source, 'bank')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:GetMoney(source, 'bank')" data-done="Gekopieerd" aria-label="Kopiëren exports.qbx_core:GetMoney(source, 'bank')" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld toevoegen | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" data-done="Gekopieerd" aria-label="Kopiëren exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld afhalen | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" data-done="Gekopieerd" aria-label="Kopiëren exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Item geven | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Gekopieerd" aria-label="Kopiëren exports.ox_inventory:AddItem(source, 'bread', 1)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Bruikbaar item | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Gekopieerd" aria-label="Kopiëren -- usable items are defined in ox_inventory (data/items.lua)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Gekopieerd" aria-label="Kopiëren lib.callback.register('res:name', function(source, ...) return true end)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Aanroepen vanaf de client | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Gekopieerd" aria-label="Kopiëren lib.callback.await('res:name', false, ...)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spelergegevens (client) | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code><button type="button" class="vcopy" data-copy="exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" data-done="Gekopieerd" aria-label="Kopiëren exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geldrekeningen | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe |
| Databasetabellen | `players` (as QBCore), `player_vehicles` from qbx_vehicles (unique plate). |

## Events

| Event | Kant | Argumenten |
|---|---|---|
| <code>QBCore:Server:PlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Server:PlayerLoaded" data-done="Gekopieerd" aria-label="Kopiëren QBCore:Server:PlayerLoaded" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `Player` |
| <code>QBCore:Client:OnPlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnPlayerLoaded" data-done="Gekopieerd" aria-label="Kopiëren QBCore:Client:OnPlayerLoaded" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `—` |
| <code>QBCore:Client:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnJobUpdate" data-done="Gekopieerd" aria-label="Kopiëren QBCore:Client:OnJobUpdate" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job` |
| <code>QBCore:Server:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Server:OnJobUpdate" data-done="Gekopieerd" aria-label="Kopiëren QBCore:Server:OnJobUpdate" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `source, job` |
| <code>qbx_core:server:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:server:onGroupUpdate" data-done="Gekopieerd" aria-label="Kopiëren qbx_core:server:onGroupUpdate" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | niet vermeld |
| <code>qbx_core:client:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:client:onGroupUpdate" data-done="Gekopieerd" aria-label="Kopiëren qbx_core:client:onGroupUpdate" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | niet vermeld |
| <code>qbx_core:server:playerLoggedOut</code><button type="button" class="vcopy" data-copy="qbx_core:server:playerLoggedOut" data-done="Gekopieerd" aria-label="Kopiëren qbx_core:server:playerLoggedOut" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | niet vermeld |

## Opmerkingen

- Players can hold several jobs and gangs (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).
- The `qb-core` bridge can be turned off with `setr qbx:enableBridge "false"`.

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Versies: laatste release of manifestversie, gezien op 2026-12-13. Bronnen: <a href="https://docs.qbox.re/" rel="noopener">Documentatie</a>, <a href="https://github.com/Qbox-project/qbx_core" rel="noopener">GitHub</a>.</small>
