---
title: "Jämförelse av ramverk"
parent: "Ramverk"
grand_parent: "FiveM"
nav_order: 10
permalink: "/sv/fivem/frameworks/comparison.html"
description: "Samma uppgift i varje ramverk. De exakta namnen kommer från varje ramverks dokumentation; kontrollera din version."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Jämförelse av ramverk

Samma uppgift i varje ramverk. De exakta namnen kommer från varje ramverks dokumentation; kontrollera din version.

| Uppgift | [ESX Legacy](esx.md) | [QBCore](qbcore.md) | [Qbox](qbox.md) | [ox_core](ox-core.md) |
|---|---|---|---|---|
| Kärnobjekt | <code>ESX = exports['es_extended']:getSharedObject()</code> | <code>local QBCore = exports['qb-core']:GetCoreObject()</code> | <code>-- no core object: call the exports of qbx_core</code> | <code>local Ox = require '@ox_core.lib.init'</code> |
| Spelare (server) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code> | <code>local Player = QBCore.Functions.GetPlayer(source)</code> | <code>local player = exports.qbx_core:GetPlayer(source)</code> | <code>local player = Ox.GetPlayer(source)</code> |
| Identifierare | <code>xPlayer.getIdentifier()</code> | <code>Player.PlayerData.citizenid</code> | <code>player.PlayerData.citizenid</code> | <code>player.charId -- also player.stateId, player.userId</code> |
| Jobb | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code> | <code>Player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.getGroup('police') -- grade, or nil</code> |
| Sätt jobb | <code>xPlayer.setJob('police', 0)</code> | <code>Player.Functions.SetJob('police', 0)</code> | <code>exports.qbx_core:SetJob(source, 'police', 0)</code> | <code>player.setGroup('police', 1)</code> |
| Läs pengar | <code>xPlayer.getAccount('bank').money</code> | <code>Player.Functions.GetMoney('bank')</code> | <code>exports.qbx_core:GetMoney(source, 'bank')</code> | <code>player.getAccount()</code> |
| Lägg till pengar | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code> | <code>Player.Functions.AddMoney('bank', 500, 'reason')</code> | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code> | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code> |
| Dra pengar | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code> | <code>Player.Functions.RemoveMoney('cash', 100, 'reason')</code> | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code> | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code> |
| Ge ett föremål | <code>xPlayer.addInventoryItem('bread', 1)</code> | <code>exports['qb-inventory']:AddItem(source, 'bread', 1, false, false, 'reason')</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> |
| Användbart föremål | <code>ESX.RegisterUsableItem('bread', function(source) end)</code> | <code>QBCore.Functions.CreateUseableItem('bread', function(source, item) end)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> |
| Server-callback | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>QBCore.Functions.CreateCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> |
| Anropa från klienten | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code> | <code>QBCore.Functions.TriggerCallback('res:name', function(result) end)</code> | <code>lib.callback.await('res:name', false, ...)</code> | <code>lib.callback.await('res:name', false, ...)</code> |
| Spelardata (klient) | <code>ESX.GetPlayerData()</code> | <code>QBCore.Functions.GetPlayerData()</code> | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code> | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code> |
| Pengakonton | `money`, `bank`, `black_money` | `cash`, `bank`, `crypto` (dirty money is the `markedbills` item) | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe | Bank accounts (OxAccount) owned by a character or a group; cash is the `money` item of ox_inventory |
| Licens | GPL-3.0 | GPL-3.0 | GPL-3.0 | LGPL-3.0 |

<small>Tekniska beskrivningar är på engelska.</small>

<small>Versioner: senaste release eller manifestversion, sedd 2026-12-13.</small>
