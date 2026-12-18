---
title: "Confronto tra framework"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 10
permalink: "/it/fivem/frameworks/comparison.html"
description: "Lo stesso compito in ogni framework. I nomi esatti vengono dalla documentazione di ciascun framework; verificate la vostra versione."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Confronto tra framework

Lo stesso compito in ogni framework. I nomi esatti vengono dalla documentazione di ciascun framework; verificate la vostra versione.

| Compito | [ESX Legacy](esx.md) | [QBCore](qbcore.md) | [Qbox](qbox.md) | [ox_core](ox-core.md) |
|---|---|---|---|---|
| Oggetto principale | <code>ESX = exports['es_extended']:getSharedObject()</code> | <code>local QBCore = exports['qb-core']:GetCoreObject()</code> | <code>-- no core object: call the exports of qbx_core</code> | <code>local Ox = require '@ox_core.lib.init'</code> |
| Giocatore (server) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code> | <code>local Player = QBCore.Functions.GetPlayer(source)</code> | <code>local player = exports.qbx_core:GetPlayer(source)</code> | <code>local player = Ox.GetPlayer(source)</code> |
| Identificativo | <code>xPlayer.getIdentifier()</code> | <code>Player.PlayerData.citizenid</code> | <code>player.PlayerData.citizenid</code> | <code>player.charId -- also player.stateId, player.userId</code> |
| Lavoro | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code> | <code>Player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.getGroup('police') -- grade, or nil</code> |
| Impostare il lavoro | <code>xPlayer.setJob('police', 0)</code> | <code>Player.Functions.SetJob('police', 0)</code> | <code>exports.qbx_core:SetJob(source, 'police', 0)</code> | <code>player.setGroup('police', 1)</code> |
| Leggere il denaro | <code>xPlayer.getAccount('bank').money</code> | <code>Player.Functions.GetMoney('bank')</code> | <code>exports.qbx_core:GetMoney(source, 'bank')</code> | <code>player.getAccount()</code> |
| Aggiungere denaro | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code> | <code>Player.Functions.AddMoney('bank', 500, 'reason')</code> | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code> | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code> |
| Togliere denaro | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code> | <code>Player.Functions.RemoveMoney('cash', 100, 'reason')</code> | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code> | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code> |
| Dare un oggetto | <code>xPlayer.addInventoryItem('bread', 1)</code> | <code>exports['qb-inventory']:AddItem(source, 'bread', 1, false, false, 'reason')</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> |
| Oggetto utilizzabile | <code>ESX.RegisterUsableItem('bread', function(source) end)</code> | <code>QBCore.Functions.CreateUseableItem('bread', function(source, item) end)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> |
| Callback del server | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>QBCore.Functions.CreateCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> |
| Chiamarlo dal client | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code> | <code>QBCore.Functions.TriggerCallback('res:name', function(result) end)</code> | <code>lib.callback.await('res:name', false, ...)</code> | <code>lib.callback.await('res:name', false, ...)</code> |
| Dati del giocatore (client) | <code>ESX.GetPlayerData()</code> | <code>QBCore.Functions.GetPlayerData()</code> | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code> | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code> |
| Conti di denaro | `money`, `bank`, `black_money` | `cash`, `bank`, `crypto` (dirty money is the `markedbills` item) | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe | Bank accounts (OxAccount) owned by a character or a group; cash is the `money` item of ox_inventory |
| Licenza | GPL-3.0 | GPL-3.0 | GPL-3.0 | LGPL-3.0 |

<small>Le descrizioni tecniche sono in inglese.</small>

<small>Versioni: ultima release o versione del manifest vista il 2026-12-13.</small>
