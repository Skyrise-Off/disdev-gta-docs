---
title: "Qbox"
parent: "Keretrendszerek"
grand_parent: "FiveM"
nav_order: 3
permalink: "/hu/fivem/frameworks/qbox.html"
description: "A QBCore egykori közreműködői által készített QBCore-fork, amely a teljesítményre és a biztonságra összpontosít, és az ox_lib-re és az ox_inventoryra épül.…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Qbox

A QBCore egykori közreműködői által készített QBCore-fork, amely a teljesítményre és a biztonságra összpontosít, és az ox_lib-re és az ox_inventoryra épül. Egy híd a legtöbb QBCore scriptet működőképesen tartja: a `qbx_core` biztosítja a `qb-core`-t.

<dl class="dd-facts">
<div><dt>Licenc</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Verzió</dt><dd><span class="vval">v1.24.1 (2026-10-30)</span></dd></div>
<div><dt>Tároló</dt><dd><span class="vval"><a href="https://github.com/Qbox-project/qbx_core" rel="noopener">github.com/Qbox-project/qbx_core</a></span></dd></div>
<div><dt>Dokumentáció</dt><dd><span class="vval"><a href="https://docs.qbox.re/" rel="noopener">docs.qbox.re</a></span></dd></div>
<div><dt>Függőségek</dt><dd><span class="vval"><code>ox_lib</code>, <code>oxmysql</code>, <code>ox_inventory</code>, <code>/onesync</code></span></dd></div>
</dl>

## Telepítés

Használd a txAdmin Qbox recipe-jét. A szerver nem indul el OneSync, friss ox_lib és ox_inventory, valamint `setr inventory:framework "qbx"` nélkül. Indítási sorrend: `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

## Kulcsfogalmak

| Feladat | Code |
|---|---|
| Fő objektum | <code>-- no core object: call the exports of qbx_core</code><button type="button" class="vcopy" data-copy="-- no core object: call the exports of qbx_core" data-done="Másolva" aria-label="Másolás -- no core object: call the exports of qbx_core" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Játékos (szerver) | <code>local player = exports.qbx_core:GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = exports.qbx_core:GetPlayer(source)" data-done="Másolva" aria-label="Másolás local player = exports.qbx_core:GetPlayer(source)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Azonosító | <code>player.PlayerData.citizenid</code><button type="button" class="vcopy" data-copy="player.PlayerData.citizenid" data-done="Másolva" aria-label="Másolás player.PlayerData.citizenid" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Munka | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code><button type="button" class="vcopy" data-copy="player.PlayerData.job -- name, label, onduty, isboss, grade.level" data-done="Másolva" aria-label="Másolás player.PlayerData.job -- name, label, onduty, isboss, grade.level" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Munka beállítása | <code>exports.qbx_core:SetJob(source, 'police', 0)</code><button type="button" class="vcopy" data-copy="exports.qbx_core:SetJob(source, 'police', 0)" data-done="Másolva" aria-label="Másolás exports.qbx_core:SetJob(source, 'police', 0)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz lekérése | <code>exports.qbx_core:GetMoney(source, 'bank')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:GetMoney(source, 'bank')" data-done="Másolva" aria-label="Másolás exports.qbx_core:GetMoney(source, 'bank')" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz hozzáadása | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" data-done="Másolva" aria-label="Másolás exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénz levonása | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" data-done="Másolva" aria-label="Másolás exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Tárgy adása | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Másolva" aria-label="Másolás exports.ox_inventory:AddItem(source, 'bread', 1)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Használható tárgy | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Másolva" aria-label="Másolás -- usable items are defined in ox_inventory (data/items.lua)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Szerver-callback | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Másolva" aria-label="Másolás lib.callback.register('res:name', function(source, ...) return true end)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Hívás a kliensről | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Másolva" aria-label="Másolás lib.callback.await('res:name', false, ...)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Játékosadatok (kliens) | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code><button type="button" class="vcopy" data-copy="exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" data-done="Másolva" aria-label="Másolás exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Pénzszámlák | `cash`, `bank`, `crypto` (mint a QBCore-ban); a piszkos pénz a recipe-ben az ox_inventory `black_money` tárgya |
| Adatbázistáblák | `players` (mint a QBCore-ban), `player_vehicles` a qbx_vehicles-ből (egyedi rendszám). |

## Eventek

| Event | Oldal | Argumentumok |
|---|---|---|
| <code>QBCore:Server:PlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Server:PlayerLoaded" data-done="Másolva" aria-label="Másolás QBCore:Server:PlayerLoaded" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `Player` |
| <code>QBCore:Client:OnPlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnPlayerLoaded" data-done="Másolva" aria-label="Másolás QBCore:Client:OnPlayerLoaded" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `—` |
| <code>QBCore:Client:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnJobUpdate" data-done="Másolva" aria-label="Másolás QBCore:Client:OnJobUpdate" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job` |
| <code>QBCore:Server:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Server:OnJobUpdate" data-done="Másolva" aria-label="Másolás QBCore:Server:OnJobUpdate" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `source, job` |
| <code>qbx_core:server:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:server:onGroupUpdate" data-done="Másolva" aria-label="Másolás qbx_core:server:onGroupUpdate" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nincs megadva |
| <code>qbx_core:client:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:client:onGroupUpdate" data-done="Másolva" aria-label="Másolás qbx_core:client:onGroupUpdate" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | nincs megadva |
| <code>qbx_core:server:playerLoggedOut</code><button type="button" class="vcopy" data-copy="qbx_core:server:playerLoggedOut" data-done="Másolva" aria-label="Másolás qbx_core:server:playerLoggedOut" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nincs megadva |

## Megjegyzések

- A játékosoknak több munkájuk és bandájuk is lehet (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).
- A `qb-core` híd kikapcsolható a `setr qbx:enableBridge "false"` paranccsal.

<small>Verziók: a legutóbbi kiadás vagy manifest-verzió, 2026-12-13-i állapot. Források: <a href="https://docs.qbox.re/" rel="noopener">Dokumentáció</a>, <a href="https://github.com/Qbox-project/qbx_core" rel="noopener">GitHub</a>.</small>
