---
title: "OneSync"
parent: "Noções básicas de FiveM"
grand_parent: "FiveM"
nav_order: 4
permalink: "/pt-br/fivem/basics/onesync.html"
description: "OneSync é a sincronização do FiveM no lado do servidor, baseada no código do GTA Online. O servidor conhece todas as entidades e decide quem recebe o quê."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# OneSync

OneSync é a sincronização do FiveM no lado do servidor, baseada no código do GTA Online. O servidor conhece todas as entidades e decide quem recebe o quê.

| `onesync` | Significado |
|---|---|
| `on` | Conhecimento total do estado (Infinity): até 2048 jogadores, entidades removidas fora de uma zona de foco de 424 unidades. |
| `legacy` | Modo de compatibilidade, não recomendado. |
| `off` | Peer-to-peer; o servidor apenas repassa. |

- Gratuito até 48 slots; acima disso é preciso um plano pago da Cfx.
- No FiveM para GTA V Enhanced, o modo grande é o único disponível.
- Crie entidades no servidor com `CreateVehicleServerSetter(model, type, x, y, z, heading)`; `SetEntityOrphanMode(entity, 2)` as mantém vivas. Entidades criadas no client dependem de um client e podem falhar.
- `playerEnteredScope` e `playerLeftScope` são custosos: prefira state bags.

**Routing buckets** separam jogadores e entidades em mundos distintos (sessões, tela de personagem, modos de jogo), não interiores. `sv_entityLockdown` ou `SetRoutingBucketEntityLockdownMode` (`strict`, `relaxed`, `inactive`) controla se os clients podem criar entidades.

| Native |
|---|
| <code>SetPlayerRoutingBucket(source, bucket)</code><button type="button" class="vcopy" data-copy="SetPlayerRoutingBucket(source, bucket)" data-done="Copiado" aria-label="Copiar SetPlayerRoutingBucket(source, bucket)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>GetPlayerRoutingBucket(source)</code><button type="button" class="vcopy" data-copy="GetPlayerRoutingBucket(source)" data-done="Copiado" aria-label="Copiar GetPlayerRoutingBucket(source)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetEntityRoutingBucket(entity, bucket)</code><button type="button" class="vcopy" data-copy="SetEntityRoutingBucket(entity, bucket)" data-done="Copiado" aria-label="Copiar SetEntityRoutingBucket(entity, bucket)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketEntityLockdownMode(bucket, 'strict')</code><button type="button" class="vcopy" data-copy="SetRoutingBucketEntityLockdownMode(bucket, 'strict')" data-done="Copiado" aria-label="Copiar SetRoutingBucketEntityLockdownMode(bucket, 'strict')" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |
| <code>SetRoutingBucketPopulationEnabled(bucket, false)</code><button type="button" class="vcopy" data-copy="SetRoutingBucketPopulationEnabled(bucket, false)" data-done="Copiado" aria-label="Copiar SetRoutingBucketPopulationEnabled(bucket, false)" title="Copiar"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> |

<small>Fontes: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/onesync/). Consultado em 2026-12-13.</small>
