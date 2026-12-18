---
title: "ESX Legacy"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 1
permalink: "/de/fivem/frameworks/esx.html"
description: "Das älteste der großen Roleplay-Frameworks, gepflegt als ESX Legacy. Die Kern-Resource ist es_extended; Jobs, Society-Konten, Rechnungen und die übrigen…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ESX Legacy

Das älteste der großen Roleplay-Frameworks, gepflegt als ESX Legacy. Die Kern-Resource ist `es_extended`; Jobs, Society-Konten, Rechnungen und die übrigen Funktionen kommen als separate `esx_*`-Resources im selben Monorepo.

<dl class="dd-facts">
<div><dt>Lizenz</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Version</dt><dd><span class="vval">1.16.4 (esx_core release, 2026-10-18)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/esx-framework/esx_core" rel="noopener">github.com/esx-framework/esx_core</a></span></dd></div>
<div><dt>Dokumentation</dt><dd><span class="vval"><a href="https://documentation.esx-framework.org/" rel="noopener">documentation.esx-framework.org</a></span></dd></div>
<div><dt>Abhängigkeiten</dt><dd><span class="vval"><code>oxmysql</code>, <code>esx_lib</code></span></dd></div>
</dl>

## Installation

Einfachster Weg: das ESX-Legacy-Recipe von txAdmin. Von Hand: `es_extended.sql` importieren (Tabellen `users`, `items`, `jobs`, `job_grades`), dann `oxmysql`, `ox_lib`, `es_extended` und, mit ox_inventory, `ox_inventory` direkt nach dem Framework starten.

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
```

## Grundbegriffe

| Aufgabe | Code |
|---|---|
| Core-Objekt | <code>ESX = exports['es_extended']:getSharedObject()</code><button type="button" class="vcopy" data-copy="ESX = exports['es_extended']:getSharedObject()" data-done="Kopiert" aria-label="Kopieren ESX = exports['es_extended']:getSharedObject()" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spieler (Server) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code><button type="button" class="vcopy" data-copy="local xPlayer = ESX.GetPlayerFromId(source)" data-done="Kopiert" aria-label="Kopieren local xPlayer = ESX.GetPlayerFromId(source)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Kennung | <code>xPlayer.getIdentifier()</code><button type="button" class="vcopy" data-copy="xPlayer.getIdentifier()" data-done="Kopiert" aria-label="Kopieren xPlayer.getIdentifier()" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code><button type="button" class="vcopy" data-copy="xPlayer.getJob() -- name, label, grade, grade_name, grade_label" data-done="Kopiert" aria-label="Kopieren xPlayer.getJob() -- name, label, grade, grade_name, grade_label" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job setzen | <code>xPlayer.setJob('police', 0)</code><button type="button" class="vcopy" data-copy="xPlayer.setJob('police', 0)" data-done="Kopiert" aria-label="Kopieren xPlayer.setJob('police', 0)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld lesen | <code>xPlayer.getAccount('bank').money</code><button type="button" class="vcopy" data-copy="xPlayer.getAccount('bank').money" data-done="Kopiert" aria-label="Kopieren xPlayer.getAccount('bank').money" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld hinzufügen | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.addAccountMoney('bank', 500, 'reason')" data-done="Kopiert" aria-label="Kopieren xPlayer.addAccountMoney('bank', 500, 'reason')" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geld abziehen | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.removeAccountMoney('money', 100, 'reason')" data-done="Kopiert" aria-label="Kopieren xPlayer.removeAccountMoney('money', 100, 'reason')" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Item geben | <code>xPlayer.addInventoryItem('bread', 1)</code><button type="button" class="vcopy" data-copy="xPlayer.addInventoryItem('bread', 1)" data-done="Kopiert" aria-label="Kopieren xPlayer.addInventoryItem('bread', 1)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Benutzbares Item | <code>ESX.RegisterUsableItem('bread', function(source) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterUsableItem('bread', function(source) end)" data-done="Kopiert" aria-label="Kopieren ESX.RegisterUsableItem('bread', function(source) end)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Server-Callback | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" data-done="Kopiert" aria-label="Kopieren ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Vom Client aufrufen | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code><button type="button" class="vcopy" data-copy="ESX.TriggerServerCallback('res:name', function(result) end)" data-done="Kopiert" aria-label="Kopieren ESX.TriggerServerCallback('res:name', function(result) end)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Spielerdaten (Client) | <code>ESX.GetPlayerData()</code><button type="button" class="vcopy" data-copy="ESX.GetPlayerData()" data-done="Kopiert" aria-label="Kopieren ESX.GetPlayerData()" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Geldkonten | `money`, `bank`, `black_money` |
| Datenbanktabellen | `users` (Schlüssel `identifier`), `jobs`, `job_grades`, `items`; `owned_vehicles` kommt von esx_vehicleshop. |

## Events

| Event | Seite | Argumente |
|---|---|---|
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Kopiert" aria-label="Kopieren esx:playerLoaded" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, xPlayer, isNew` |
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Kopiert" aria-label="Kopieren esx:playerLoaded" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `xPlayer, skin` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Kopiert" aria-label="Kopieren esx:setJob" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job, lastJob` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Kopiert" aria-label="Kopieren esx:setJob" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, job, lastJob` |
| <code>esx:setAccountMoney</code><button type="button" class="vcopy" data-copy="esx:setAccountMoney" data-done="Kopiert" aria-label="Kopieren esx:setAccountMoney" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, accountName, money, reason` |
| <code>esx:playerLogout</code><button type="button" class="vcopy" data-copy="esx:playerLogout" data-done="Kopiert" aria-label="Kopieren esx:playerLogout" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId` |
| <code>esx:playerDropped</code><button type="button" class="vcopy" data-copy="esx:playerDropped" data-done="Kopiert" aria-label="Kopieren esx:playerDropped" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, reason` |

## Hinweise

- Mit ox_inventory die Exports nutzen (`exports.ox_inventory:AddItem`, `Search`…) statt der Item-Funktionen von xPlayer.
- Der Job steht auch im replizierten State Bag `Player(source).state.job`.

<small>Versionen: letzte Veröffentlichung oder Manifest-Version, gesehen am 2026-12-13. Quellen: <a href="https://documentation.esx-framework.org/" rel="noopener">Dokumentation</a>, <a href="https://github.com/esx-framework/esx_core" rel="noopener">GitHub</a>.</small>
