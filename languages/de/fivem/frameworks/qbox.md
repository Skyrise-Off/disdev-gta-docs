---
title: "Qbox"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 3
permalink: "/de/fivem/frameworks/qbox.html"
description: "A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Qbox

A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts working: `qbx_core` provides `qb-core`.

<dl class="dd-facts">
<div><dt>Lizenz</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Version</dt><dd><span class="vval">v1.24.1 (2026-10-30)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/Qbox-project/qbx_core" rel="noopener">github.com/Qbox-project/qbx_core</a></span></dd></div>
<div><dt>Dokumentation</dt><dd><span class="vval"><a href="https://docs.qbox.re/" rel="noopener">docs.qbox.re</a></span></dd></div>
<div><dt>Abhängigkeiten</dt><dd><span class="vval"><code>ox_lib</code>, <code>oxmysql</code>, <code>ox_inventory</code>, <code>/onesync</code></span></dd></div>
</dl>

## Installation

Use the Qbox recipe of txAdmin. The server refuses to start without OneSync, a recent ox_lib and ox_inventory, and `setr inventory:framework "qbx"`. Start order: `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

## Grundbegriffe

| Aufgabe | Code |
|---|---|
| Core-Objekt | <code>-- no core object: call the exports of qbx_core</code><button type="button" class="vcopy" data-copy="-- no core object: call the exports of qbx_core" data-done="Kopiert" aria-label="Kopieren -- no core object: call the exports of qbx_core" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spieler (Server) | <code>local player = exports.qbx_core:GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = exports.qbx_core:GetPlayer(source)" data-done="Kopiert" aria-label="Kopieren local player = exports.qbx_core:GetPlayer(source)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Kennung | <code>player.PlayerData.citizenid</code><button type="button" class="vcopy" data-copy="player.PlayerData.citizenid" data-done="Kopiert" aria-label="Kopieren player.PlayerData.citizenid" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code><button type="button" class="vcopy" data-copy="player.PlayerData.job -- name, label, onduty, isboss, grade.level" data-done="Kopiert" aria-label="Kopieren player.PlayerData.job -- name, label, onduty, isboss, grade.level" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job setzen | <code>exports.qbx_core:SetJob(source, 'police', 0)</code><button type="button" class="vcopy" data-copy="exports.qbx_core:SetJob(source, 'police', 0)" data-done="Kopiert" aria-label="Kopieren exports.qbx_core:SetJob(source, 'police', 0)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld lesen | <code>exports.qbx_core:GetMoney(source, 'bank')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:GetMoney(source, 'bank')" data-done="Kopiert" aria-label="Kopieren exports.qbx_core:GetMoney(source, 'bank')" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld hinzufügen | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" data-done="Kopiert" aria-label="Kopieren exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld abziehen | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" data-done="Kopiert" aria-label="Kopieren exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Item geben | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Kopiert" aria-label="Kopieren exports.ox_inventory:AddItem(source, 'bread', 1)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Benutzbares Item | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Kopiert" aria-label="Kopieren -- usable items are defined in ox_inventory (data/items.lua)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-Callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Kopiert" aria-label="Kopieren lib.callback.register('res:name', function(source, ...) return true end)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Vom Client aufrufen | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Kopiert" aria-label="Kopieren lib.callback.await('res:name', false, ...)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spielerdaten (Client) | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code><button type="button" class="vcopy" data-copy="exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" data-done="Kopiert" aria-label="Kopieren exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geldkonten | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe |
| Datenbanktabellen | `players` (as QBCore), `player_vehicles` from qbx_vehicles (unique plate). |

## Events

| Event | Seite | Argumente |
|---|---|---|
| <code>QBCore:Server:PlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Server:PlayerLoaded" data-done="Kopiert" aria-label="Kopieren QBCore:Server:PlayerLoaded" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `Player` |
| <code>QBCore:Client:OnPlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnPlayerLoaded" data-done="Kopiert" aria-label="Kopieren QBCore:Client:OnPlayerLoaded" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `—` |
| <code>QBCore:Client:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnJobUpdate" data-done="Kopiert" aria-label="Kopieren QBCore:Client:OnJobUpdate" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job` |
| <code>QBCore:Server:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Server:OnJobUpdate" data-done="Kopiert" aria-label="Kopieren QBCore:Server:OnJobUpdate" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `source, job` |
| <code>qbx_core:server:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:server:onGroupUpdate" data-done="Kopiert" aria-label="Kopieren qbx_core:server:onGroupUpdate" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nicht angegeben |
| <code>qbx_core:client:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:client:onGroupUpdate" data-done="Kopiert" aria-label="Kopieren qbx_core:client:onGroupUpdate" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | nicht angegeben |
| <code>qbx_core:server:playerLoggedOut</code><button type="button" class="vcopy" data-copy="qbx_core:server:playerLoggedOut" data-done="Kopiert" aria-label="Kopieren qbx_core:server:playerLoggedOut" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nicht angegeben |

## Hinweise

- Players can hold several jobs and gangs (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).
- The `qb-core` bridge can be turned off with `setr qbx:enableBridge "false"`.

<small>Technische Beschreibungen sind auf Englisch.</small>

<small>Versionen: letzte Veröffentlichung oder Manifest-Version, gesehen am 2026-12-13. Quellen: <a href="https://docs.qbox.re/" rel="noopener">Dokumentation</a>, <a href="https://github.com/Qbox-project/qbx_core" rel="noopener">GitHub</a>.</small>
