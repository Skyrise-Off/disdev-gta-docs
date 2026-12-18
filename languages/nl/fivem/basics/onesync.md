---
title: "OneSync"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 4
permalink: "/nl/fivem/basics/onesync.html"
description: "OneSync is the server-side sync of FiveM, built on GTA Online's code. The server knows every entity and decides who receives what."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync is the server-side sync of FiveM, built on GTA Online's code. The server knows every entity and decides who receives what.

| `onesync` | Meaning |
|---|---|
| `on` | Full state awareness (Infinity): up to 2048 players, entities culled outside a 424-unit focus zone. |
| `legacy` | Compatibility mode, not recommended. |
| `off` | Peer-to-peer; the server only relays. |

- Free up to 48 slots; more needs a paid Cfx tier.
- On FiveM for GTA V Enhanced, the big mode is the only one.
- Create entities on the server with `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` keeps them alive. Client-created entities depend on a client and can fail.
- `playerEnteredScope` and `playerLeftScope` are costly: prefer state bags.

**Routing buckets** split players and entities into separate worlds (sessions, character screen, game modes), not interiors. `sv_entityLockdown` or `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) controls whether clients may create entities.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Gekopieerd" aria-label="Kopiëren SetPlayerRoutingBucket(source, bucket)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Gekopieerd" aria-label="Kopiëren GetPlayerRoutingBucket(source)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Gekopieerd" aria-label="Kopiëren SetEntityRoutingBucket(entity, bucket)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Gekopieerd" aria-label="Kopiëren SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Gekopieerd" aria-label="Kopiëren SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopiëren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Geraadpleegd op 2026-12-13.</small>
