---
title: "ESX Legacy"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 1
permalink: "/it/fivem/frameworks/esx.html"
description: "Il più vecchio dei grandi framework roleplay, mantenuto come ESX Legacy. La resource principale è es_extended; lavori, conti societari, fatturazione e le…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ESX Legacy

Il più vecchio dei grandi framework roleplay, mantenuto come ESX Legacy. La resource principale è `es_extended`; lavori, conti societari, fatturazione e le altre funzioni sono resource `esx_*` separate nello stesso monorepo.

<dl class="dd-facts">
<div><dt>Licenza</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Versione</dt><dd><span class="vval">1.16.4 (esx_core release, 2026-10-18)</span></dd></div>
<div><dt>Repository</dt><dd><span class="vval"><a href="https://github.com/esx-framework/esx_core" rel="noopener">github.com/esx-framework/esx_core</a></span></dd></div>
<div><dt>Documentazione</dt><dd><span class="vval"><a href="https://documentation.esx-framework.org/" rel="noopener">documentation.esx-framework.org</a></span></dd></div>
<div><dt>Dipendenze</dt><dd><span class="vval"><code>oxmysql</code>, <code>esx_lib</code></span></dd></div>
</dl>

## Installazione

Via più semplice: la recipe ESX Legacy di txAdmin. A mano: importa `es_extended.sql` (tabelle `users`, `items`, `jobs`, `job_grades`), poi avvia `oxmysql`, `ox_lib`, `es_extended` e, con ox_inventory, `ox_inventory` subito dopo il framework.

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
```

## Concetti chiave

| Compito | Code |
|---|---|
| Oggetto principale | <code>ESX = exports['es_extended']:getSharedObject()</code><button type="button" class="vcopy" data-copy="ESX = exports['es_extended']:getSharedObject()" data-done="Copiato" aria-label="Copia ESX = exports['es_extended']:getSharedObject()" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Giocatore (server) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code><button type="button" class="vcopy" data-copy="local xPlayer = ESX.GetPlayerFromId(source)" data-done="Copiato" aria-label="Copia local xPlayer = ESX.GetPlayerFromId(source)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identificativo | <code>xPlayer.getIdentifier()</code><button type="button" class="vcopy" data-copy="xPlayer.getIdentifier()" data-done="Copiato" aria-label="Copia xPlayer.getIdentifier()" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Lavoro | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code><button type="button" class="vcopy" data-copy="xPlayer.getJob() -- name, label, grade, grade_name, grade_label" data-done="Copiato" aria-label="Copia xPlayer.getJob() -- name, label, grade, grade_name, grade_label" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Impostare il lavoro | <code>xPlayer.setJob('police', 0)</code><button type="button" class="vcopy" data-copy="xPlayer.setJob('police', 0)" data-done="Copiato" aria-label="Copia xPlayer.setJob('police', 0)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Leggere il denaro | <code>xPlayer.getAccount('bank').money</code><button type="button" class="vcopy" data-copy="xPlayer.getAccount('bank').money" data-done="Copiato" aria-label="Copia xPlayer.getAccount('bank').money" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Aggiungere denaro | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.addAccountMoney('bank', 500, 'reason')" data-done="Copiato" aria-label="Copia xPlayer.addAccountMoney('bank', 500, 'reason')" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Togliere denaro | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.removeAccountMoney('money', 100, 'reason')" data-done="Copiato" aria-label="Copia xPlayer.removeAccountMoney('money', 100, 'reason')" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dare un oggetto | <code>xPlayer.addInventoryItem('bread', 1)</code><button type="button" class="vcopy" data-copy="xPlayer.addInventoryItem('bread', 1)" data-done="Copiato" aria-label="Copia xPlayer.addInventoryItem('bread', 1)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Oggetto utilizzabile | <code>ESX.RegisterUsableItem('bread', function(source) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterUsableItem('bread', function(source) end)" data-done="Copiato" aria-label="Copia ESX.RegisterUsableItem('bread', function(source) end)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Callback del server | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" data-done="Copiato" aria-label="Copia ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Chiamarlo dal client | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code><button type="button" class="vcopy" data-copy="ESX.TriggerServerCallback('res:name', function(result) end)" data-done="Copiato" aria-label="Copia ESX.TriggerServerCallback('res:name', function(result) end)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dati del giocatore (client) | <code>ESX.GetPlayerData()</code><button type="button" class="vcopy" data-copy="ESX.GetPlayerData()" data-done="Copiato" aria-label="Copia ESX.GetPlayerData()" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Conti di denaro | `money`, `bank`, `black_money` |
| Tabelle del database | `users` (chiave `identifier`), `jobs`, `job_grades`, `items`; `owned_vehicles` proviene da esx_vehicleshop. |

## Eventi

| Event | Lato | Argomenti |
|---|---|---|
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Copiato" aria-label="Copia esx:playerLoaded" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, xPlayer, isNew` |
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Copiato" aria-label="Copia esx:playerLoaded" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `xPlayer, skin` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Copiato" aria-label="Copia esx:setJob" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job, lastJob` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Copiato" aria-label="Copia esx:setJob" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, job, lastJob` |
| <code>esx:setAccountMoney</code><button type="button" class="vcopy" data-copy="esx:setAccountMoney" data-done="Copiato" aria-label="Copia esx:setAccountMoney" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, accountName, money, reason` |
| <code>esx:playerLogout</code><button type="button" class="vcopy" data-copy="esx:playerLogout" data-done="Copiato" aria-label="Copia esx:playerLogout" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId` |
| <code>esx:playerDropped</code><button type="button" class="vcopy" data-copy="esx:playerDropped" data-done="Copiato" aria-label="Copia esx:playerDropped" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, reason` |

## Note

- Con ox_inventory, usa i suoi export (`exports.ox_inventory:AddItem`, `Search`…) al posto delle funzioni per gli oggetti di xPlayer.
- Il lavoro si trova anche nello state bag replicato `Player(source).state.job`.

<small>Versioni: ultima release o versione del manifest vista il 2026-12-13. Fonti: <a href="https://documentation.esx-framework.org/" rel="noopener">Documentazione</a>, <a href="https://github.com/esx-framework/esx_core" rel="noopener">GitHub</a>.</small>
