---
title: "OneSync"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 4
permalink: "/nl/fivem/basics/onesync.html"
description: "OneSync is de synchronisatie aan de serverkant van FiveM, gebouwd op de code van GTA Online. De server kent elke entiteit en beslist wie wat ontvangt."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync is de synchronisatie aan de serverkant van FiveM, gebouwd op de code van GTA Online. De server kent elke entiteit en beslist wie wat ontvangt.

| `onesync` | Betekenis |
|---|---|
| `on` | Volledig overzicht van de status (Infinity): tot 2048 spelers, entiteiten buiten een focuszone van 424 eenheden worden weggefilterd. |
| `legacy` | Compatibiliteitsmodus, niet aanbevolen. |
| `off` | Peer-to-peer; de server geeft alleen door. |

- Gratis tot 48 slots; meer vraagt een betaald Cfx-niveau.
- Op FiveM voor GTA V Enhanced is de grote modus de enige.
- Maak entiteiten aan op de server met `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` houdt ze in leven. Entiteiten die door een client zijn gemaakt hangen van die client af en kunnen verdwijnen.
- `playerEnteredScope` en `playerLeftScope` zijn duur: gebruik liever state bags.

**Routing buckets** verdelen spelers en entiteiten over aparte werelden (sessies, karakterscherm, spelmodi), niet over interieurs. `sv_entityLockdown` of `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) bepaalt of clients entiteiten mogen aanmaken.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Gekopieerd" aria-label="Kopiëren SetPlayerRoutingBucket(source, bucket)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Gekopieerd" aria-label="Kopiëren GetPlayerRoutingBucket(source)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Gekopieerd" aria-label="Kopiëren SetEntityRoutingBucket(entity, bucket)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Gekopieerd" aria-label="Kopiëren SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Gekopieerd" aria-label="Kopiëren SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Geraadpleegd op 2026-12-13.</small>
