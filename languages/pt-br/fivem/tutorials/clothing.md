---
title: "Adicionar roupas"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 8
permalink: "/pt-br/fivem/tutorials/clothing.html"
description: "Roupas add-on acrescentam novas peças aos personagens multiplayer (mp_m_freemode_01 para homens, mp_f_freemode_01 para mulheres) sem substituir as roupas do…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Adicionar roupas

Roupas add-on acrescentam novas peças aos personagens multiplayer (`mp_m_freemode_01` para homens, `mp_f_freemode_01` para mulheres) sem substituir as roupas do próprio jogo. Pacotes de uniformes (muitas vezes chamados de pacotes estilo EUP) funcionam assim.

{: .warning }
**Atenção:** Use apenas pacotes que você tem o direito de usar. Muitos pacotes de uniformes seguem os termos de seus autores; não coloque em streaming conteúdo extraído de pacotes pagos ou vazados.

## Como um pacote add-on é nomeado

Todo pacote tem um **nome de coleção**, por exemplo `mp_m_freemode_01_mypack`. Todos os arquivos do pacote começam com ele:

| Arquivo | Função |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Lista dos drawables e texturas do pacote para o modelo masculino |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 do componente `jbib` (camisas) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textura `a` desse drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Um prop (chapéus: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (opcional) | Dados de loja (`SHOP_PED_APPAREL_META_FILE`) |

O mesmo conjunto existe com `mp_f_freemode_01` para o modelo feminino. Todos os nomes são em minúsculas.

## 1. Monte o resource

Ferramentas como grzyClothTool ou durty-cloth-tool geram o resource inteiro a partir dos seus modelos. Um resultado típico:

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← subfolders are allowed in stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**Nota:** Os arquivos `.meta` só são necessários para dados de loja (nomes, preços, conjuntos usados pelas lojas do próprio jogo). Sem eles, as peças continuam em streaming e selecionáveis por índice.

## 2. Inicie-o

```cfg
ensure mypack
```

Inicie os pacotes de roupas antes do resource do seu menu de roupas. Reconecte para carregá-los.

## 3. Conheça os limites

| Limite | Valor (testado pela comunidade, varia com a build) |
|---|---|
| Drawables por componente, por `.ymt` | 128 (`000` a `127`); divida conjuntos maiores em vários pacotes |
| Texturas por drawable | 26 (`a` a `z`) |
| Arquivos `.ymt` por gênero | cerca de 80 a 100 no total, jogo incluído; muitos causam crash em `SetPlayerModel` |
| Props em todo o jogo, por gênero | cerca de 255 (jogo e add-ons juntos) |

{: .tip }
**Dica:** Una pacotes pequenos em alguns maiores com uma ferramenta de roupas: o número de arquivos `.ymt` é o limite que os servidores atingem primeiro.

## 4. Salve roupas do jeito certo nos scripts

Cada atualização do jogo acrescenta coleções oficiais **antes** das personalizadas, então o índice global de uma peça add-on muda depois de uma mudança de [build](../basics/sv-enforcegamebuild.md). Salve uma peça como **nome da coleção + índice local** com as natives de coleção (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), e os conjuntos continuam funcionando depois das atualizações.

## Solução de problemas

| Problema | Solução |
|---|---|
| As peças não aparecem no menu | Pacote não iniciado, nomes que não correspondem ao nome da coleção do `.ymt`, ou o menu guarda em cache contagens antigas: reinicie-o. |
| Crash ao trocar o modelo do jogador | Arquivos `.ymt` demais por gênero: una os pacotes. |
| Partes do corpo invisíveis ou buracos | A peça esconde pele que não deveria, ou uma variante `_u`/`_r` errada; corrija na ferramenta de roupas. |
| Peças erradas depois de uma mudança de build | Os índices globais mudaram: use o salvamento baseado em coleção (passo 4). |
| Texturas borradas ou ausentes | `.ytd` grande demais: veja [Streaming e limites de assets](streaming.md). |

## Próximos passos

- [Streaming e limites de assets](streaming.md).

<small>Fontes: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Consultado em 2026-12-13.</small>
