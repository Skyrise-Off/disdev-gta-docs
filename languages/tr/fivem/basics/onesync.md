---
title: "OneSync"
parent: "FiveM temelleri"
grand_parent: "FiveM"
nav_order: 4
permalink: "/tr/fivem/basics/onesync.html"
description: "OneSync, FiveM'in GTA Online kodu üzerine kurulu server taraflı senkronizasyonudur. Server her entity'yi bilir ve kimin neyi alacağına karar verir."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync, FiveM'in GTA Online kodu üzerine kurulu server taraflı senkronizasyonudur. Server her entity'yi bilir ve kimin neyi alacağına karar verir.

| `onesync` | Anlamı |
|---|---|
| `on` | Tam durum farkındalığı (Infinity): 2048 oyuncuya kadar, 424 birimlik odak alanı dışındaki entity'ler elenir. |
| `legacy` | Uyumluluk modu, önerilmez. |
| `off` | Peer-to-peer; server yalnızca iletir. |

- 48 slota kadar ücretsiz; fazlası ücretli bir Cfx kademesi gerektirir.
- GTA V Enhanced için FiveM'de yalnızca büyük mod vardır.
- Entity'leri server'da `CreateVehicleServerSetter(model, type, x, y, z, heading)` ile oluştur; `SetEntityOrphanMode(entity, 2)` onları canlı tutar. Client'ta oluşturulan entity'ler bir client'a bağlıdır ve başarısız olabilir.
- `playerEnteredScope` ve `playerLeftScope` maliyetlidir: state bag'leri tercih et.

**Routing bucket'lar** oyuncuları ve entity'leri ayrı dünyalara böler (oturumlar, karakter ekranı, oyun modları); interiorları değil. `sv_entityLockdown` veya `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) client'ların entity oluşturup oluşturamayacağını belirler.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Kopyalandı" aria-label="Kopyala SetPlayerRoutingBucket(source, bucket)" title="Kopyala"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Kopyalandı" aria-label="Kopyala GetPlayerRoutingBucket(source)" title="Kopyala"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Kopyalandı" aria-label="Kopyala SetEntityRoutingBucket(entity, bucket)" title="Kopyala"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Kopyalandı" aria-label="Kopyala SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Kopyala"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Kopyalandı" aria-label="Kopyala SetRoutingBucketPopulationEnabled(bucket, false)" title="Kopyala"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Kaynaklar: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Erişim tarihi: 2026-12-13.</small>
