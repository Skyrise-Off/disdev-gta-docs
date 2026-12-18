---
title: "OneSync"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 4
permalink: "/de/fivem/basics/onesync.html"
description: "OneSync ist die serverseitige Synchronisation von FiveM, aufgebaut auf dem Code von GTA Online. Der Server kennt jede Entity und entscheidet, wer was erhält."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync ist die serverseitige Synchronisation von FiveM, aufgebaut auf dem Code von GTA Online. Der Server kennt jede Entity und entscheidet, wer was erhält.

| `onesync` | Bedeutung |
|---|---|
| `on` | Volles State Awareness (Infinity): bis zu 2048 Spieler, Entities außerhalb einer Fokuszone von 424 Einheiten werden ausgeblendet. |
| `legacy` | Kompatibilitätsmodus, nicht empfohlen. |
| `off` | Peer-to-Peer; der Server leitet nur weiter. |

- Kostenlos bis 48 Slots; mehr erfordert eine kostenpflichtige Cfx-Stufe.
- Bei FiveM für GTA V Enhanced ist der große Modus der einzige.
- Erstelle Entities auf dem Server mit `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` hält sie am Leben. Auf dem Client erstellte Entities hängen von einem Client ab und können ausfallen.
- `playerEnteredScope` und `playerLeftScope` sind teuer: Nutze lieber State Bags.

**Routing Buckets** trennen Spieler und Entities in getrennte Welten (Sessions, Charakterauswahl, Spielmodi), nicht in Interiors. `sv_entityLockdown` oder `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) steuert, ob Clients Entities erstellen dürfen.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Kopiert" aria-label="Kopieren SetPlayerRoutingBucket(source, bucket)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Kopiert" aria-label="Kopieren GetPlayerRoutingBucket(source)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Kopiert" aria-label="Kopieren SetEntityRoutingBucket(entity, bucket)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Kopiert" aria-label="Kopieren SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Kopiert" aria-label="Kopieren SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopieren"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Abgerufen am 2026-12-13.</small>
