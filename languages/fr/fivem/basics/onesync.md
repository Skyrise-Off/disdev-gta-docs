---
title: "OneSync"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/fr/fivem/basics/onesync.html"
description: "OneSync est la synchronisation côté serveur de FiveM, bâtie sur le code de GTA Online. Le serveur connaît chaque entité et décide qui reçoit quoi."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync est la synchronisation côté serveur de FiveM, bâtie sur le code de GTA Online. Le serveur connaît chaque entité et décide qui reçoit quoi.

| `onesync` | Sens |
|---|---|
| `on` | Connaissance complète de l'état (Infinity) : jusqu'à 2048 joueurs, entités masquées hors d'une zone de 424 unités. |
| `legacy` | Mode de compatibilité, déconseillé. |
| `off` | Pair à pair ; le serveur ne fait que relayer. |

- Gratuit jusqu'à 48 places ; au-delà, une offre Cfx payante.
- Sur FiveM pour GTA V Enhanced, le grand mode est le seul.
- Créez les entités sur le serveur avec `CreateVehicleServerSetter(model, type, x, y, z, heading)` ; `SetEntityOrphanMode(entity, 2)` les garde en vie. Une entité créée par un client dépend de ce client et peut échouer.
- `playerEnteredScope` et `playerLeftScope` coûtent cher : préférez les state bags.

Les **routing buckets** séparent joueurs et entités en mondes distincts (sessions, écran de personnage, modes de jeu), pas les intérieurs. `sv_entityLockdown` ou `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) dit si les clients peuvent créer des entités.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Copié" aria-label="Copier SetPlayerRoutingBucket(source, bucket)" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Copié" aria-label="Copier GetPlayerRoutingBucket(source)" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Copié" aria-label="Copier SetEntityRoutingBucket(entity, bucket)" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Copié" aria-label="Copier SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Copié" aria-label="Copier SetRoutingBucketPopulationEnabled(bucket, false)" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Sources: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Consulté le 2026-12-13.</small>
