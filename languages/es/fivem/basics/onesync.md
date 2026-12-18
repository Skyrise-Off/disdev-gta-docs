---
title: "OneSync"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/es/fivem/basics/onesync.html"
description: "OneSync es la sincronización del lado del servidor de FiveM, basada en el código de GTA Online. El servidor conoce todas las entidades y decide quién recibe…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync es la sincronización del lado del servidor de FiveM, basada en el código de GTA Online. El servidor conoce todas las entidades y decide quién recibe qué.

| `onesync` | Significado |
|---|---|
| `on` | Conocimiento completo del estado (Infinity): hasta 2048 jugadores, entidades descartadas fuera de una zona de enfoque de 424 unidades. |
| `legacy` | Modo de compatibilidad, no recomendado. |
| `off` | Peer-to-peer; el servidor solo retransmite. |

- Gratis hasta 48 plazas; más requiere un nivel de pago de Cfx.
- En FiveM para GTA V Enhanced, el modo grande es el único.
- Crea las entidades en el servidor con `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` las mantiene vivas. Las entidades creadas por el cliente dependen de un cliente y pueden fallar.
- `playerEnteredScope` y `playerLeftScope` son costosos: es mejor usar state bags.

**Los routing buckets** separan jugadores y entidades en mundos distintos (sesiones, pantalla de personaje, modos de juego), no interiores. `sv_entityLockdown` o `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) controla si los clientes pueden crear entidades.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Copiado" aria-label="Copiar SetPlayerRoutingBucket(source, bucket)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Copiado" aria-label="Copiar GetPlayerRoutingBucket(source)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Copiado" aria-label="Copiar SetEntityRoutingBucket(entity, bucket)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Copiado" aria-label="Copiar SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Copiado" aria-label="Copiar SetRoutingBucketPopulationEnabled(bucket, false)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Consultado el 2026-12-13.</small>
