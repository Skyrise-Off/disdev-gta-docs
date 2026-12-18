---
title: "Qbox"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 3
permalink: "/it/fivem/frameworks/qbox.html"
description: "A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Qbox

A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts working: `qbx_core` provides `qb-core`.

<dl class="dd-facts">
<div><dt>Licenza</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Versione</dt><dd><span class="vval">v1.24.1 (2026-10-30)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/Qbox-project/qbx_core" rel="noopener">github.com/Qbox-project/qbx_core</a></span></dd></div>
<div><dt>Documentazione</dt><dd><span class="vval"><a href="https://docs.qbox.re/" rel="noopener">docs.qbox.re</a></span></dd></div>
<div><dt>Dipendenze</dt><dd><span class="vval"><code>ox_lib</code>, <code>oxmysql</code>, <code>ox_inventory</code>, <code>/onesync</code></span></dd></div>
</dl>

## Installazione

Use the Qbox recipe of txAdmin. The server refuses to start without OneSync, a recent ox_lib and ox_inventory, and `setr inventory:framework "qbx"`. Start order: `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

## Concetti chiave

| Compito | Code |
|---|---|
| Oggetto principale | <code>-- no core object: call the exports of qbx_core</code><button type="button" class="vcopy" data-copy="-- no core object: call the exports of qbx_core" data-done="Copiato" aria-label="Copia -- no core object: call the exports of qbx_core" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Giocatore (server) | <code>local player = exports.qbx_core:GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = exports.qbx_core:GetPlayer(source)" data-done="Copiato" aria-label="Copia local player = exports.qbx_core:GetPlayer(source)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identificativo | <code>player.PlayerData.citizenid</code><button type="button" class="vcopy" data-copy="player.PlayerData.citizenid" data-done="Copiato" aria-label="Copia player.PlayerData.citizenid" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Lavoro | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code><button type="button" class="vcopy" data-copy="player.PlayerData.job -- name, label, onduty, isboss, grade.level" data-done="Copiato" aria-label="Copia player.PlayerData.job -- name, label, onduty, isboss, grade.level" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Impostare il lavoro | <code>exports.qbx_core:SetJob(source, 'police', 0)</code><button type="button" class="vcopy" data-copy="exports.qbx_core:SetJob(source, 'police', 0)" data-done="Copiato" aria-label="Copia exports.qbx_core:SetJob(source, 'police', 0)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Leggere il denaro | <code>exports.qbx_core:GetMoney(source, 'bank')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:GetMoney(source, 'bank')" data-done="Copiato" aria-label="Copia exports.qbx_core:GetMoney(source, 'bank')" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Aggiungere denaro | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" data-done="Copiato" aria-label="Copia exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Togliere denaro | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" data-done="Copiato" aria-label="Copia exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dare un oggetto | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Copiato" aria-label="Copia exports.ox_inventory:AddItem(source, 'bread', 1)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Oggetto utilizzabile | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Copiato" aria-label="Copia -- usable items are defined in ox_inventory (data/items.lua)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Callback del server | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Copiato" aria-label="Copia lib.callback.register('res:name', function(source, ...) return true end)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Chiamarlo dal client | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Copiato" aria-label="Copia lib.callback.await('res:name', false, ...)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dati del giocatore (client) | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code><button type="button" class="vcopy" data-copy="exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" data-done="Copiato" aria-label="Copia exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Conti di denaro | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe |
| Tabelle del database | `players` (as QBCore), `player_vehicles` from qbx_vehicles (unique plate). |

## Eventi

| Event | Lato | Argomenti |
|---|---|---|
| <code>QBCore:Server:PlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Server:PlayerLoaded" data-done="Copiato" aria-label="Copia QBCore:Server:PlayerLoaded" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `Player` |
| <code>QBCore:Client:OnPlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnPlayerLoaded" data-done="Copiato" aria-label="Copia QBCore:Client:OnPlayerLoaded" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `—` |
| <code>QBCore:Client:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnJobUpdate" data-done="Copiato" aria-label="Copia QBCore:Client:OnJobUpdate" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job` |
| <code>QBCore:Server:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Server:OnJobUpdate" data-done="Copiato" aria-label="Copia QBCore:Server:OnJobUpdate" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `source, job` |
| <code>qbx_core:server:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:server:onGroupUpdate" data-done="Copiato" aria-label="Copia qbx_core:server:onGroupUpdate" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | non indicato |
| <code>qbx_core:client:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:client:onGroupUpdate" data-done="Copiato" aria-label="Copia qbx_core:client:onGroupUpdate" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | non indicato |
| <code>qbx_core:server:playerLoggedOut</code><button type="button" class="vcopy" data-copy="qbx_core:server:playerLoggedOut" data-done="Copiato" aria-label="Copia qbx_core:server:playerLoggedOut" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | non indicato |

## Note

- Players can hold several jobs and gangs (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).
- The `qb-core` bridge can be turned off with `setr qbx:enableBridge "false"`.

<small>Le descrizioni tecniche sono in inglese.</small>

<small>Versioni: ultima release o versione del manifest vista il 2026-12-13. Fonti: <a href="https://docs.qbox.re/" rel="noopener">Documentazione</a>, <a href="https://github.com/Qbox-project/qbx_core" rel="noopener">GitHub</a>.</small>
