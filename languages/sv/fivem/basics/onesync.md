---
title: "OneSync"
parent: "Grunderna i FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/sv/fivem/basics/onesync.html"
description: "OneSync är FiveMs synkronisering på serversidan, byggd på GTA Onlines kod. Servern känner till varje entitet och bestämmer vem som får vad."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync är FiveMs synkronisering på serversidan, byggd på GTA Onlines kod. Servern känner till varje entitet och bestämmer vem som får vad.

| `onesync` | Betydelse |
|---|---|
| `on` | Full tillståndskännedom (Infinity): upp till 2048 spelare, entiteter utanför en fokuszon på 424 enheter tas bort. |
| `legacy` | Kompatibilitetsläge, rekommenderas inte. |
| `off` | Peer-to-peer; servern vidarebefordrar bara. |

- Gratis upp till 48 platser; fler kräver en betald Cfx-nivå.
- På FiveM för GTA V Enhanced är det stora läget det enda.
- Skapa entiteter på servern med `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` håller dem vid liv. Entiteter som skapas av klienten beror på en klient och kan misslyckas.
- `playerEnteredScope` och `playerLeftScope` är dyra: föredra state bags.

**Routing buckets** delar upp spelare och entiteter i separata världar (sessioner, karaktärsskärm, spellägen), inte interiörer. `sv_entityLockdown` eller `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) styr om klienter får skapa entiteter.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Kopierat" aria-label="Kopiera SetPlayerRoutingBucket(source, bucket)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Kopierat" aria-label="Kopiera GetPlayerRoutingBucket(source)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Kopierat" aria-label="Kopiera SetEntityRoutingBucket(entity, bucket)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Kopierat" aria-label="Kopiera SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Kopierat" aria-label="Kopiera SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopiera"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Källor: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Hämtad 2026-12-13.</small>
