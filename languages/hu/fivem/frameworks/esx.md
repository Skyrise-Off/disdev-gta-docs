---
title: "ESX Legacy"
parent: "Keretrendszerek"
grand_parent: "FiveM"
nav_order: 1
permalink: "/hu/fivem/frameworks/esx.html"
description: "A nagy roleplay frameworkök közül a legrégebbi, ESX Legacy néven karbantartva. A fő resource az es_extended; a munkák, a társasági számlák, a számlázás és a…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# ESX Legacy

A nagy roleplay frameworkök közül a legrégebbi, ESX Legacy néven karbantartva. A fő resource az `es_extended`; a munkák, a társasági számlák, a számlázás és a többi funkció külön `esx_*` resource-ként érkezik ugyanabban a monorepóban.

<dl class="dd-facts">
<div><dt>Licenc</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Verzió</dt><dd><span class="vval">1.16.4 (esx_core release, 2026-10-18)</span></dd></div>
<div><dt>Tároló</dt><dd><span class="vval"><a href="https://github.com/esx-framework/esx_core" rel="noopener">github.com/esx-framework/esx_core</a></span></dd></div>
<div><dt>Dokumentáció</dt><dd><span class="vval"><a href="https://documentation.esx-framework.org/" rel="noopener">documentation.esx-framework.org</a></span></dd></div>
<div><dt>Függőségek</dt><dd><span class="vval"><code>oxmysql</code>, <code>esx_lib</code></span></dd></div>
</dl>

## Telepítés

A legegyszerűbb út: a txAdmin ESX Legacy recipe-je. Kézzel: importáld az `es_extended.sql`-t (táblák: `users`, `items`, `jobs`, `job_grades`), majd indítsd el az `oxmysql`, `ox_lib`, `es_extended` resource-okat, ox_inventory esetén pedig az `ox_inventory`-t közvetlenül a framework után.

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
```

## Kulcsfogalmak

| Feladat | Code |
|---|---|
| Fő objektum | <code>ESX = exports['es_extended']:getSharedObject()</code><button type="button" class="vcopy" data-copy="ESX = exports['es_extended']:getSharedObject()" data-done="Másolva" aria-label="Másolás ESX = exports['es_extended']:getSharedObject()" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Játékos (szerver) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code><button type="button" class="vcopy" data-copy="local xPlayer = ESX.GetPlayerFromId(source)" data-done="Másolva" aria-label="Másolás local xPlayer = ESX.GetPlayerFromId(source)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Azonosító | <code>xPlayer.getIdentifier()</code><button type="button" class="vcopy" data-copy="xPlayer.getIdentifier()" data-done="Másolva" aria-label="Másolás xPlayer.getIdentifier()" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Munka | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code><button type="button" class="vcopy" data-copy="xPlayer.getJob() -- name, label, grade, grade_name, grade_label" data-done="Másolva" aria-label="Másolás xPlayer.getJob() -- name, label, grade, grade_name, grade_label" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Munka beállítása | <code>xPlayer.setJob('police', 0)</code><button type="button" class="vcopy" data-copy="xPlayer.setJob('police', 0)" data-done="Másolva" aria-label="Másolás xPlayer.setJob('police', 0)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz lekérése | <code>xPlayer.getAccount('bank').money</code><button type="button" class="vcopy" data-copy="xPlayer.getAccount('bank').money" data-done="Másolva" aria-label="Másolás xPlayer.getAccount('bank').money" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz hozzáadása | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.addAccountMoney('bank', 500, 'reason')" data-done="Másolva" aria-label="Másolás xPlayer.addAccountMoney('bank', 500, 'reason')" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz levonása | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code><button type="button" class="vcopy" data-copy="xPlayer.removeAccountMoney('money', 100, 'reason')" data-done="Másolva" aria-label="Másolás xPlayer.removeAccountMoney('money', 100, 'reason')" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Tárgy adása | <code>xPlayer.addInventoryItem('bread', 1)</code><button type="button" class="vcopy" data-copy="xPlayer.addInventoryItem('bread', 1)" data-done="Másolva" aria-label="Másolás xPlayer.addInventoryItem('bread', 1)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Használható tárgy | <code>ESX.RegisterUsableItem('bread', function(source) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterUsableItem('bread', function(source) end)" data-done="Másolva" aria-label="Másolás ESX.RegisterUsableItem('bread', function(source) end)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Szerver-callback | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code><button type="button" class="vcopy" data-copy="ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" data-done="Másolva" aria-label="Másolás ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Hívás a kliensről | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code><button type="button" class="vcopy" data-copy="ESX.TriggerServerCallback('res:name', function(result) end)" data-done="Másolva" aria-label="Másolás ESX.TriggerServerCallback('res:name', function(result) end)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Játékosadatok (kliens) | <code>ESX.GetPlayerData()</code><button type="button" class="vcopy" data-copy="ESX.GetPlayerData()" data-done="Másolva" aria-label="Másolás ESX.GetPlayerData()" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénzszámlák | `money`, `bank`, `black_money` |
| Adatbázistáblák | `users` (kulcs: `identifier`), `jobs`, `job_grades`, `items`; az `owned_vehicles` az esx_vehicleshop-ból származik. |

## Eventek

| Event | Oldal | Argumentumok |
|---|---|---|
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Másolva" aria-label="Másolás esx:playerLoaded" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, xPlayer, isNew` |
| <code>esx:playerLoaded</code><button type="button" class="vcopy" data-copy="esx:playerLoaded" data-done="Másolva" aria-label="Másolás esx:playerLoaded" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `xPlayer, skin` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Másolva" aria-label="Másolás esx:setJob" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job, lastJob` |
| <code>esx:setJob</code><button type="button" class="vcopy" data-copy="esx:setJob" data-done="Másolva" aria-label="Másolás esx:setJob" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, job, lastJob` |
| <code>esx:setAccountMoney</code><button type="button" class="vcopy" data-copy="esx:setAccountMoney" data-done="Másolva" aria-label="Másolás esx:setAccountMoney" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, accountName, money, reason` |
| <code>esx:playerLogout</code><button type="button" class="vcopy" data-copy="esx:playerLogout" data-done="Másolva" aria-label="Másolás esx:playerLogout" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId` |
| <code>esx:playerDropped</code><button type="button" class="vcopy" data-copy="esx:playerDropped" data-done="Másolva" aria-label="Másolás esx:playerDropped" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `playerId, reason` |

## Megjegyzések

- Az ox_inventory használatakor az xPlayer tárgyfüggvényei helyett annak exportjait használd (`exports.ox_inventory:AddItem`, `Search`…).
- A munka a replikált `Player(source).state.job` state bagben is megtalálható.

<small>Verziók: a legutóbbi kiadás vagy manifest-verzió, 2026-12-13-i állapot. Források: <a href="https://documentation.esx-framework.org/" rel="noopener">Dokumentáció</a>, <a href="https://github.com/esx-framework/esx_core" rel="noopener">GitHub</a>.</small>
