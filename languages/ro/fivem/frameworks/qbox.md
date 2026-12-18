---
title: "Qbox"
parent: "Frameworkuri"
grand_parent: "FiveM"
nav_order: 3
permalink: "/ro/fivem/frameworks/qbox.html"
description: "Un fork al QBCore realizat de foști contribuitori QBCore, axat pe performanță și securitate și construit pe ox_lib și ox_inventory. O punte (bridge)…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Qbox

Un fork al QBCore realizat de foști contribuitori QBCore, axat pe performanță și securitate și construit pe ox_lib și ox_inventory. O punte (bridge) păstrează funcționale majoritatea scripturilor QBCore: `qbx_core` oferă `qb-core`.

<dl class="dd-facts">
<div><dt>Licență</dt><dd><span class="vval">GPL-3.0</span></dd></div>
<div><dt>Versiune</dt><dd><span class="vval">v1.24.1 (2026-10-30)</span></dd></div>
<div><dt>Depozit</dt><dd><span class="vval"><a href="https://github.com/Qbox-project/qbx_core" rel="noopener">github.com/Qbox-project/qbx_core</a></span></dd></div>
<div><dt>Documentație</dt><dd><span class="vval"><a href="https://docs.qbox.re/" rel="noopener">docs.qbox.re</a></span></dd></div>
<div><dt>Dependențe</dt><dd><span class="vval"><code>ox_lib</code>, <code>oxmysql</code>, <code>ox_inventory</code>, <code>/onesync</code></span></dd></div>
</dl>

## Instalare

Folosește rețeta Qbox din txAdmin. Serverul refuză să pornească fără OneSync, fără un ox_lib recent și ox_inventory, și fără `setr inventory:framework "qbx"`. Ordinea de pornire: `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

## Noțiuni cheie

| Sarcină | Code |
|---|---|
| Obiect principal | <code>-- no core object: call the exports of qbx_core</code><button type="button" class="vcopy" data-copy="-- no core object: call the exports of qbx_core" data-done="Copiat" aria-label="Copiază -- no core object: call the exports of qbx_core" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Jucător (server) | <code>local player = exports.qbx_core:GetPlayer(source)</code><button type="button" class="vcopy" data-copy="local player = exports.qbx_core:GetPlayer(source)" data-done="Copiat" aria-label="Copiază local player = exports.qbx_core:GetPlayer(source)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Identificator | <code>player.PlayerData.citizenid</code><button type="button" class="vcopy" data-copy="player.PlayerData.citizenid" data-done="Copiat" aria-label="Copiază player.PlayerData.citizenid" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Job | <code>player.PlayerData.job -- name, label, onduty, isboss, grade.level</code><button type="button" class="vcopy" data-copy="player.PlayerData.job -- name, label, onduty, isboss, grade.level" data-done="Copiat" aria-label="Copiază player.PlayerData.job -- name, label, onduty, isboss, grade.level" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Setează jobul | <code>exports.qbx_core:SetJob(source, 'police', 0)</code><button type="button" class="vcopy" data-copy="exports.qbx_core:SetJob(source, 'police', 0)" data-done="Copiat" aria-label="Copiază exports.qbx_core:SetJob(source, 'police', 0)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Citește banii | <code>exports.qbx_core:GetMoney(source, 'bank')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:GetMoney(source, 'bank')" data-done="Copiat" aria-label="Copiază exports.qbx_core:GetMoney(source, 'bank')" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Adaugă bani | <code>exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" data-done="Copiat" aria-label="Copiază exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Scade bani | <code>exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')</code><button type="button" class="vcopy" data-copy="exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" data-done="Copiat" aria-label="Copiază exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Dă un obiect | <code>exports.ox_inventory:AddItem(source, 'bread', 1)</code><button type="button" class="vcopy" data-copy="exports.ox_inventory:AddItem(source, 'bread', 1)" data-done="Copiat" aria-label="Copiază exports.ox_inventory:AddItem(source, 'bread', 1)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Obiect utilizabil | <code>-- usable items are defined in ox_inventory (data/items.lua)</code><button type="button" class="vcopy" data-copy="-- usable items are defined in ox_inventory (data/items.lua)" data-done="Copiat" aria-label="Copiază -- usable items are defined in ox_inventory (data/items.lua)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Callback de server | <code>lib.callback.register('res:name', function(source, ...) return true end)</code><button type="button" class="vcopy" data-copy="lib.callback.register('res:name', function(source, ...) return true end)" data-done="Copiat" aria-label="Copiază lib.callback.register('res:name', function(source, ...) return true end)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Apel din client | <code>lib.callback.await('res:name', false, ...)</code><button type="button" class="vcopy" data-copy="lib.callback.await('res:name', false, ...)" data-done="Copiat" aria-label="Copiază lib.callback.await('res:name', false, ...)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Datele jucătorului (client) | <code>exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge</code><button type="button" class="vcopy" data-copy="exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" data-done="Copiat" aria-label="Copiază exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| Conturi de bani | `cash`, `bank`, `crypto` (ca la QBCore); banii murdari sunt obiectul ox_inventory `black_money` din rețetă |
| Tabele din baza de date | `players` (ca la QBCore), `player_vehicles` din qbx_vehicles (număr de înmatriculare unic). |

## Evenimente

| Event | Parte | Argumente |
|---|---|---|
| <code>QBCore:Server:PlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Server:PlayerLoaded" data-done="Copiat" aria-label="Copiază QBCore:Server:PlayerLoaded" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `Player` |
| <code>QBCore:Client:OnPlayerLoaded</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnPlayerLoaded" data-done="Copiat" aria-label="Copiază QBCore:Client:OnPlayerLoaded" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `—` |
| <code>QBCore:Client:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Client:OnJobUpdate" data-done="Copiat" aria-label="Copiază QBCore:Client:OnJobUpdate" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | `job` |
| <code>QBCore:Server:OnJobUpdate</code><button type="button" class="vcopy" data-copy="QBCore:Server:OnJobUpdate" data-done="Copiat" aria-label="Copiază QBCore:Server:OnJobUpdate" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | `source, job` |
| <code>qbx_core:server:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:server:onGroupUpdate" data-done="Copiat" aria-label="Copiază qbx_core:server:onGroupUpdate" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nespecificat |
| <code>qbx_core:client:onGroupUpdate</code><button type="button" class="vcopy" data-copy="qbx_core:client:onGroupUpdate" data-done="Copiat" aria-label="Copiază qbx_core:client:onGroupUpdate" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | client | nespecificat |
| <code>qbx_core:server:playerLoggedOut</code><button type="button" class="vcopy" data-copy="qbx_core:server:playerLoggedOut" data-done="Copiat" aria-label="Copiază qbx_core:server:playerLoggedOut" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | server | nespecificat |

## Note

- Jucătorii pot avea mai multe joburi și gang-uri (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).
- Puntea `qb-core` poate fi oprită cu `setr qbx:enableBridge "false"`.

<small>Versiuni: ultima lansare sau versiunea din manifest, văzută pe 2026-12-13. Surse: <a href="https://docs.qbox.re/" rel="noopener">Documentație</a>, <a href="https://github.com/Qbox-project/qbx_core" rel="noopener">GitHub</a>.</small>
