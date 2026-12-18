---
title: "OneSync"
parent: "FiveM alapok"
grand_parent: "FiveM"
nav_order: 4
permalink: "/hu/fivem/basics/onesync.html"
description: "A OneSync a FiveM szerveroldali szinkronizálása, a GTA Online kódjára építve. A szerver minden entitást ismer, és ő dönti el, ki mit kap."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

A OneSync a FiveM szerveroldali szinkronizálása, a GTA Online kódjára építve. A szerver minden entitást ismer, és ő dönti el, ki mit kap.

| `onesync` | Jelentés |
|---|---|
| `on` | Teljes állapottudatosság (Infinity): legfeljebb 2048 játékos, a 424 egység sugarú fókuszzónán kívüli entitások kiszűrve. |
| `legacy` | Kompatibilitási mód, nem ajánlott. |
| `off` | Peer-to-peer; a szerver csak továbbít. |

- 48 slotig ingyenes; efölött fizetős Cfx-csomag kell.
- A FiveM for GTA V Enhanced esetén a nagy mód az egyetlen.
- Entitásokat a szerveren hozz létre a `CreateVehicleServerSetter(model, type, x, y, z, heading)` hívással; a `SetEntityOrphanMode(entity, 2)` életben tartja őket. A kliens által létrehozott entitások egy klienstől függenek, és meghibásodhatnak.
- A `playerEnteredScope` és a `playerLeftScope` költséges: részesítsd előnyben a state bageket.

A **routing bucketek** külön világokra osztják a játékosokat és az entitásokat (munkamenetek, karakterválasztó, játékmódok), nem az interiorokat. Az `sv_entityLockdown` vagy a `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) szabályozza, hogy a kliensek létrehozhatnak-e entitásokat.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Másolva" aria-label="Másolás SetPlayerRoutingBucket(source, bucket)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Másolva" aria-label="Másolás GetPlayerRoutingBucket(source)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Másolva" aria-label="Másolás SetEntityRoutingBucket(entity, bucket)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Másolva" aria-label="Másolás SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Másolva" aria-label="Másolás SetRoutingBucketPopulationEnabled(bucket, false)" title="Másolás"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Források: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Megtekintve: 2026-12-13.</small>
