---
title: "Keretrendszerek összehasonlítása"
parent: "Keretrendszerek"
grand_parent: "FiveM"
nav_order: 10
permalink: "/hu/fivem/frameworks/comparison.html"
description: "Ugyanaz a feladat minden keretrendszerben. A pontos nevek az egyes keretrendszerek dokumentációjából származnak; ellenőrizd a verziódat."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Keretrendszerek összehasonlítása

Ugyanaz a feladat minden keretrendszerben. A pontos nevek az egyes keretrendszerek dokumentációjából származnak; ellenőrizd a verziódat.

| Feladat | [ESX Legacy](esx.md) | [QBCore](qbcore.md) | [Qbox](qbox.md) | [ox_core](ox-core.md) |
|---|---|---|---|---|
| Fő objektum | <code>ESX = exports['es_extended']:getSharedObject()</code> | <code>local QBCore = exports['qb-core']:GetCoreObject()</code> | <code>-- no core object: call the exports of qbx_core</code> | <code>local Ox = require '@ox_core.lib.init'</code> |
| Játékos (szerver) | <code>local xPlayer = ESX.GetPlayerFromId(source)</code> | <code>local Player = QBCore.Functions.GetPlayer(source)</code> | <code>local player = exports.qbx_core:GetPlayer(source)</code> | <code>local player = Ox.GetPlayer(source)</code> |
| Azonosító | <code>xPlayer.getIdentifier()</code> | <code>Player.PlayerData.citizenid</code> | <code>player.PlayerData.citizenid</code> | <code>player.charId -- also player.stateId, player.userId</code> |
| Munka | <code>xPlayer.getJob() -- name, label, grade, grade_name, grade_label</code> | <code>Player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code> | <code>player.getGroup('police') -- grade, or nil</code> |
| Munka beállítása | <code>xPlayer.setJob('police', 0)</code> | <code>Player.Functions.SetJob('police', 0)</code> | <code>exports.qbx_core:SetJob(source, 'police', 0)</code> | <code>player.setGroup('police', 1)</code> |
| Pénz lekérése | <code>xPlayer.getAccount('bank').money</code> | <code>Player.Functions.GetMoney('bank')</code> | <code>exports.qbx_core:GetMoney(source, 'bank')</code> | <code>player.getAccount()</code> |
| Pénz hozzáadása | <code>xPlayer.addAccountMoney('bank', 500, 'reason')</code> | <code>Player.Functions.AddMoney('bank', 500, 'reason')</code> | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code> | <code>player.getAccount().addBalance({ amount = 500, message = 'reason' })</code> |
| Pénz levonása | <code>xPlayer.removeAccountMoney('money', 100, 'reason')</code> | <code>Player.Functions.RemoveMoney('cash', 100, 'reason')</code> | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code> | <code>player.getAccount().removeBalance({ amount = 100, message = 'reason' })</code> |
| Tárgy adása | <code>xPlayer.addInventoryItem('bread', 1)</code> | <code>exports['qb-inventory']:AddItem(source, 'bread', 1, false, false, 'reason')</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code> |
| Használható tárgy | <code>ESX.RegisterUsableItem('bread', function(source) end)</code> | <code>QBCore.Functions.CreateUseableItem('bread', function(source, item) end)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> | <code>-- usable items are defined in ox_inventory (data/items.lua)</code> |
| Szerver-callback | <code>ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>QBCore.Functions.CreateCallback('res:name', function(source, cb, ...) cb(true) end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> | <code>lib.callback.register('res:name', function(source, ...) return true end)</code> |
| Hívás a kliensről | <code>ESX.TriggerServerCallback('res:name', function(result) end)</code> | <code>QBCore.Functions.TriggerCallback('res:name', function(result) end)</code> | <code>lib.callback.await('res:name', false, ...)</code> | <code>lib.callback.await('res:name', false, ...)</code> |
| Játékosadatok (kliens) | <code>ESX.GetPlayerData()</code> | <code>QBCore.Functions.GetPlayerData()</code> | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code> | <code>-- client OxPlayer: userId, charId, stateId, get(), getGroup()</code> |
| Pénzszámlák | `money`, `bank`, `black_money` | `cash`, `bank`, `crypto` (dirty money is the `markedbills` item) | `cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe | Bank accounts (OxAccount) owned by a character or a group; cash is the `money` item of ox_inventory |
| Licenc | GPL-3.0 | GPL-3.0 | GPL-3.0 | LGPL-3.0 |

<small>A műszaki leírások angol nyelvűek.</small>

<small>Verziók: a legutóbbi kiadás vagy manifest-verzió, 2026-12-13-i állapot.</small>
