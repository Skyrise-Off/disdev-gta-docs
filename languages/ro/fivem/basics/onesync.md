---
title: "OneSync"
parent: "Noțiuni de bază FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/ro/fivem/basics/onesync.html"
description: "OneSync este sincronizarea de pe partea serverului din FiveM, construită pe codul din GTA Online. Serverul cunoaște fiecare entitate și decide cine primește ce."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync este sincronizarea de pe partea serverului din FiveM, construită pe codul din GTA Online. Serverul cunoaște fiecare entitate și decide cine primește ce.

| `onesync` | Semnificație |
|---|---|
| `on` | Cunoaștere completă a stării (Infinity): până la 2048 de jucători, entități eliminate în afara unei zone de focus de 424 de unități. |
| `legacy` | Mod de compatibilitate, nerecomandat. |
| `off` | Peer-to-peer; serverul doar retransmite. |

- Gratuit până la 48 de sloturi; mai multe cer un nivel Cfx plătit.
- Pe FiveM pentru GTA V Enhanced, modul mare este singurul.
- Creează entitățile pe server cu `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` le păstrează în viață. Entitățile create de client depind de un client și pot eșua.
- `playerEnteredScope` și `playerLeftScope` sunt costisitoare: preferă state bags.

**Routing buckets** împart jucătorii și entitățile în lumi separate (sesiuni, ecranul de personaje, moduri de joc), nu interioare. `sv_entityLockdown` sau `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) controlează dacă clienții pot crea entități.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Copiat" aria-label="Copiază SetPlayerRoutingBucket(source, bucket)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Copiat" aria-label="Copiază GetPlayerRoutingBucket(source)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Copiat" aria-label="Copiază SetEntityRoutingBucket(entity, bucket)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Copiat" aria-label="Copiază SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Copiat" aria-label="Copiază SetRoutingBucketPopulationEnabled(bucket, false)" title="Copiază"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Surse: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Consultat la 2026-12-13.</small>
