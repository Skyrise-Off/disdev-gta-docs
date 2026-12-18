---
title: "Comparación de frameworks"
parent: "Frameworks"
grand_parent: "FiveM"
nav_order: 10
permalink: "/es/fivem/frameworks/comparison.html"
description: "La misma tarea en cada framework. Los nombres exactos vienen de la documentación de cada framework; compruebe su versión."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Comparación de frameworks

La misma tarea en cada framework. Los nombres exactos vienen de la documentación de cada framework; compruebe su versión.

| Tarea | [ESX Legacy](esx.md) | [QBCore](qbcore.md) | [Qbox](qbox.md) | [ox_core](ox-core.md) |
|---|---|---|---|---|
| Objeto principal | <code>ESX = exports['es_extended']:getSharedObject()</code> | <code>local QBCore = exports['qb-core']:GetCoreObject()</code> | <code>-- no core object: call the exports of qbx_core</code> | <code>local Ox = require '@ox_core.lib.init'</code> |
| Jugador (servidor) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code> | <code>local Player = QBCore.Functions.GetPlayer(source)</code> | <code>local player = exports.qbx_core:GetPlayer(source)</code> | <code>local player = Ox.GetPlayer(source)</code> |
| Identificador | <code>xPlayer.getIdentifier()</code> | <code>Player.PlayerData.citizenid</code> | <code>player.PlayerData.citizenid</code> | <code>player.charId -- also player.stateId, player.userId</code> |
| Trabajo | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code> | <code>Player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.getGroup('police') -- grade, or nil</code> |
| Cambiar el trabajo | <code>xPlayer.setJob('police', 0)</code> | <code>Player.Functions.SetJob('police', 0)</code> | <code>exports.qbx_core:SetJob(source, 'police', 0)</code> | <code>player.setGroup('police', 1)</code> |
| Leer el dinero | <code>xPlayer.getAccount('bank').money</code> | <code>Player.Functions.GetMoney('bank')</code> | <code>exports.qbx_core:GetMoney(source, 'bank')</code> | <code>player.getAccount()</code> |
| Añadir dinero | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code> | <code>Player.Functions.AddMoney('bank', 500, 'reason')</code> | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code> | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code> |
| Quitar dinero | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code> | <code>Player.Functions.RemoveMoney('cash', 100, 'reason')</code> | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code> | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code> |
| Dar un objeto | <code>xPlayer.addInventoryItem('bread', 1)</code> | <code>exports['qb-inventory']:AddItem(source, 'bread', 1, false, false, 'reason')</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> |
| Objeto usable | <code>ESX.RegisterUsableItem('bread', function(source) end)</code> | <code>QBCore.Functions.CreateUseableItem('bread', function(source, item) end)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> |
| Callback del servidor | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>QBCore.Functions.CreateCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> |
| Llamarlo desde el cliente | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code> | <code>QBCore.Functions.TriggerCallback('res:name', function(result) end)</code> | <code>lib.callback.await('res:name', false, ...)</code> | <code>lib.callback.await('res:name', false, ...)</code> |
| Datos del jugador (cliente) | <code>ESX.GetPlayerData()</code> | <code>QBCore.Functions.GetPlayerData()</code> | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code> | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code> |
| Cuentas de dinero | `money`, `bank`, `black_money` | `cash`, `bank`, `crypto` (dirty money is the `markedbills` item) | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe | Bank accounts (OxAccount) owned by a character or a group; cash is the `money` item of ox_inventory |
| Licencia | GPL-3.0 | GPL-3.0 | GPL-3.0 | LGPL-3.0 |

<small>Las descripciones técnicas están en inglés.</small>

<small>Versiones: última publicación o versión del manifiesto vista el 2026-12-13.</small>
