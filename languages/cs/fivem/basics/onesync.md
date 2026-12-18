---
title: "OneSync"
parent: "Základy FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/cs/fivem/basics/onesync.html"
description: "OneSync je serverová synchronizace FiveM postavená na kódu GTA Online. Server zná každou entitu a rozhoduje, kdo co dostane."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync je serverová synchronizace FiveM postavená na kódu GTA Online. Server zná každou entitu a rozhoduje, kdo co dostane.

| `onesync` | Význam |
|---|---|
| `on` | Plná znalost stavu (Infinity): až 2048 hráčů, entity mimo zónu zájmu o poloměru 424 jednotek se vyřazují. |
| `legacy` | Režim kompatibility, nedoporučuje se. |
| `off` | Peer-to-peer; server pouze přeposílá. |

- Zdarma do 48 slotů; více vyžaduje placenou úroveň Cfx.
- Ve FiveM pro GTA V Enhanced je jediným režimem ten velký.
- Entity vytvářej na serveru pomocí `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` je udrží naživu. Entity vytvořené klientem závisejí na klientovi a mohou selhat.
- `playerEnteredScope` a `playerLeftScope` jsou náročné: preferuj state bagy.

**Routing buckety** rozdělují hráče a entity do oddělených světů (relace, obrazovka postavy, herní režimy), nikoli interiérů. `sv_entityLockdown` nebo `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) určuje, zda klienti smějí vytvářet entity.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Zkopírováno" aria-label="Kopírovat SetPlayerRoutingBucket(source, bucket)" title="Kopírovat"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Zkopírováno" aria-label="Kopírovat GetPlayerRoutingBucket(source)" title="Kopírovat"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Zkopírováno" aria-label="Kopírovat SetEntityRoutingBucket(entity, bucket)" title="Kopírovat"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Zkopírováno" aria-label="Kopírovat SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopírovat"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Zkopírováno" aria-label="Kopírovat SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopírovat"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Zdroje: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Navštíveno 2026-12-13.</small>
