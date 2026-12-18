---
title: "ESX Legacy"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 1
permalink: "/da/fivem/frameworks/esx.html"
description: "The oldest of the big roleplay frameworks, maintained as ESX Legacy. The core resource is es_extended; jobs, society accounts, billing and the other…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ESX Legacy

The oldest of the big roleplay frameworks, maintained as ESX Legacy. The core resource is `es_extended`; jobs, society accounts, billing and the other features come as separate `esx_*` resources in the same monorepo.

<dl class="dd-facts">
<div><dt>Licens</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Version</dt><dd><span class="vval">1.16.4 (esx_core release, 2026-10-18)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/esx-framework/esx_core" rel="noopener">github.com/esx-framework/esx_core</a></span></dd></div>
<div><dt>Dokumentation</dt><dd><span class="vval"><a href="https://documentation.esx-framework.org/" rel="noopener">documentation.esx-framework.org</a></span></dd></div>
<div><dt>Afhængigheder</dt><dd><span class="vval"><code>oxmysql</code>, <code>esx_lib</code></span></dd></div>
</dl>

## Installation

Simplest path: the ESX Legacy recipe of txAdmin. By hand: import `es_extended.sql` (tables `users`, `items`, `jobs`, `job_grades`), then start `oxmysql`, `ox_lib`, `es_extended` and, with ox_inventory, `ox_inventory` right after the framework.

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
```

## Nøglebegreber

| Opgave | Code |
|---|---|
| Kerneobjekt | <code>ESX = exports['es_extended']:getSharedObject()</code><button type="button" class="vcopy" data-copy="ESX = exports['es_extended']:getSharedObject()" data-done="Kopieret" aria-label="Kopiér ESX = exports['es_extended']:getSharedObject()" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spiller (server) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code><button type="button" class="vcopy" data-copy="local xPlayer = ESX.GetPlayerFromId(source)" data-done="Kopieret" aria-label="Kopiér local xPlayer = ESX.GetPlayerFromId(source)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identifikator | <code>xPlayer.getIdentifier()</code><button type="button" class="vcopy" data-copy="xPlayer.getIdentifier()" data-done="Kopieret" aria-label="Kopiér xPlayer.getIdentifier()" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code><button type="button" class="vcopy" data-copy="xPlayer.getJob() -- name, label, grade, grade_name, grade_label" data-done="Kopieret" aria-label="Kopiér xPlayer.getJob() -- name, label, grade, grade_name, grade_label" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Sæt job | <code>xPlayer.setJob('police', 0)</code><button type="button" class="vcopy" data-copy="xPlayer.setJob('police', 0)" data-done="Kopieret" aria-label="Kopiér xPlayer.setJob('police', 0)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Læs penge | <code>xPlayer.getAccount('bank').money</code><button type="button" class="vcopy" data-copy="xPlayer.getAccount('bank').money" data-done="Kopieret" aria-label="Kopiér xPlayer.getAccount('bank').money" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Tilføj penge | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.addAccountMoney('bank', 500, 'reason')" data-done="Kopieret" aria-label="Kopiér xPlayer.addAccountMoney('bank', 500, 'reason')" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Træk penge | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.removeAccountMoney('money', 100, 'reason')" data-done="Kopieret" aria-label="Kopiér xPlayer.removeAccountMoney('money', 100, 'reason')" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Giv en genstand | <code>xPlayer.addInventoryItem('bread', 1)</code><button type="button" class="vcopy" data-copy="xPlayer.addInventoryItem('bread', 1)" data-done="Kopieret" aria-label="Kopiér xPlayer.addInventoryItem('bread', 1)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Brugbar genstand | <code>ESX.RegisterUsableItem('bread', function(source) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterUsableItem('bread', function(source) end)" data-done="Kopieret" aria-label="Kopiér ESX.RegisterUsableItem('bread', function(source) end)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-callback | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" data-done="Kopieret" aria-label="Kopiér ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Kald den fra klienten | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code><button type="button" class="vcopy" data-copy="ESX.TriggerServerCallback('res:name', function(result) end)" data-done="Kopieret" aria-label="Kopiér ESX.TriggerServerCallback('res:name', function(result) end)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spillerdata (klient) | <code>ESX.GetPlayerData()</code><button type="button" class="vcopy" data-copy="ESX.GetPlayerData()" data-done="Kopieret" aria-label="Kopiér ESX.GetPlayerData()" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pengekonti | `money`, `bank`, `black_money` |
| Databasetabeller | `users` (key `identifier`), `jobs`, `job_grades`, `items`; `owned_vehicles` comes from esx_vehicleshop. |

## Events

| Event | Side | Argumenter |
|---|---|---|
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Kopieret" aria-label="Kopiér esx:playerLoaded" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, xPlayer, isNew` |
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Kopieret" aria-label="Kopiér esx:playerLoaded" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `xPlayer, skin` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Kopieret" aria-label="Kopiér esx:setJob" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job, lastJob` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Kopieret" aria-label="Kopiér esx:setJob" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, job, lastJob` |
| <code>esx:setAccountMoney</code><button type="button" class="vcopy" data-copy="esx:setAccountMoney" data-done="Kopieret" aria-label="Kopiér esx:setAccountMoney" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, accountName, money, reason` |
| <code>esx:playerLogout</code><button type="button" class="vcopy" data-copy="esx:playerLogout" data-done="Kopieret" aria-label="Kopiér esx:playerLogout" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId` |
| <code>esx:playerDropped</code><button type="button" class="vcopy" data-copy="esx:playerDropped" data-done="Kopieret" aria-label="Kopiér esx:playerDropped" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, reason` |

## Noter

- With ox_inventory, use its exports (`exports.ox_inventory:AddItem`, `Search`…) instead of the xPlayer item functions.
- The job is also in the replicated state bag `Player(source).state.job`.

<small>Tekniske beskrivelser er på engelsk.</small>

<small>Versioner: seneste udgivelse eller manifestversion, set 2026-12-13. Kilder: <a href="https://documentation.esx-framework.org/" rel="noopener">Dokumentation</a>, <a href="https://github.com/esx-framework/esx_core" rel="noopener">GitHub</a>.</small>
