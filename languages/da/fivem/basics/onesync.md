---
title: "OneSync"
parent: "Grundlæggende FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/da/fivem/basics/onesync.html"
description: "OneSync er FiveMs synkronisering på serversiden, bygget på GTA Onlines kode. Serveren kender alle entities og bestemmer, hvem der modtager hvad."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync er FiveMs synkronisering på serversiden, bygget på GTA Onlines kode. Serveren kender alle entities og bestemmer, hvem der modtager hvad.

| `onesync` | Betydning |
|---|---|
| `on` | Fuld tilstandskendskab (Infinity): op til 2048 spillere, entities fravælges uden for en fokuszone på 424 enheder. |
| `legacy` | Kompatibilitetstilstand, anbefales ikke. |
| `off` | Peer-to-peer; serveren videresender kun. |

- Gratis op til 48 pladser; flere kræver et betalt Cfx-niveau.
- På FiveM til GTA V Enhanced er den store tilstand den eneste.
- Opret entities på serveren med `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` holder dem i live. Entities oprettet af clienten afhænger af en client og kan fejle.
- `playerEnteredScope` og `playerLeftScope` er dyre: foretræk state bags.

**Routing buckets** deler spillere og entities op i adskilte verdener (sessioner, karaktervalg, spiltilstande), ikke interiører. `sv_entityLockdown` eller `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) styrer, om clients må oprette entities.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Kopieret" aria-label="Kopiér SetPlayerRoutingBucket(source, bucket)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Kopieret" aria-label="Kopiér GetPlayerRoutingBucket(source)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Kopieret" aria-label="Kopiér SetEntityRoutingBucket(entity, bucket)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Kopieret" aria-label="Kopiér SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Kopieret" aria-label="Kopiér SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopiér"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Kilder: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Set den 2026-12-13.</small>
