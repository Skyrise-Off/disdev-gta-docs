---
title: "OneSync"
parent: "Basi di FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/it/fivem/basics/onesync.html"
description: "OneSync è la sincronizzazione lato server di FiveM, basata sul codice di GTA Online. Il server conosce ogni entità e decide chi riceve cosa."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync è la sincronizzazione lato server di FiveM, basata sul codice di GTA Online. Il server conosce ogni entità e decide chi riceve cosa.

| `onesync` | Significato |
|---|---|
| `on` | Piena conoscenza dello stato (Infinity): fino a 2048 giocatori, entità escluse fuori da una zona di focus di 424 unità. |
| `legacy` | Modalità di compatibilità, sconsigliata. |
| `off` | Peer-to-peer; il server si limita a inoltrare. |

- Gratis fino a 48 slot; oltre serve un livello Cfx a pagamento.
- Su FiveM per GTA V Enhanced, la modalità grande è l'unica disponibile.
- Crea le entità sul server con `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` le mantiene in vita. Le entità create dal client dipendono da un client e possono fallire.
- `playerEnteredScope` e `playerLeftScope` sono costosi: preferisci gli state bag.

I **routing bucket** dividono giocatori ed entità in mondi separati (sessioni, schermata dei personaggi, modalità di gioco), non gli interni. `sv_entityLockdown` o `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) controlla se i client possono creare entità.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Copiato" aria-label="Copia SetPlayerRoutingBucket(source, bucket)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Copiato" aria-label="Copia GetPlayerRoutingBucket(source)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Copiato" aria-label="Copia SetEntityRoutingBucket(entity, bucket)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Copiato" aria-label="Copia SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Copiato" aria-label="Copia SetRoutingBucketPopulationEnabled(bucket, false)" title="Copia"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Fonti: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Consultato il 2026-12-13.</small>
