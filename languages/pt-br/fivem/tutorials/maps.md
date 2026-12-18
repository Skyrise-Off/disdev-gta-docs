---
title: "Adicionar mapas e MLOs"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 7
permalink: "/pt-br/fivem/tutorials/maps.html"
description: "Mapas mudam o mundo: novos prédios, props, ruas ou MLOs (interiores personalizados em que você pode entrar). Como os veículos, são resources com uma pasta…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Adicionar mapas e MLOs

Mapas mudam o mundo: novos prédios, props, ruas ou **MLOs** (interiores personalizados em que você pode entrar). Como os veículos, são resources com uma pasta `stream`.

## Os arquivos

| Arquivo | Função |
|---|---|
| `.ymap` | Posicionamento: quais objetos vão onde, entidades, distâncias de LOD, zonas de timecycle |
| `.ytyp` | Archetypes: definições dos objetos e do interior (salas, portais) de um MLO |
| `.ydr` / `.ydd` / `.yft` | Modelos |
| `.ytd` | Texturas |
| `.ybn` | Colisões (sem elas você atravessa o chão) |
| `.ymf` (opcional) | Manifest das dependências do mapa, geralmente `_manifest.ymf` |

{: .note }
**Nota:** O FiveM também lê arquivos `.ymap` e `.ytyp` salvos como XML bruto, desde que o arquivo se chame `name.ymap` (sem `.xml` no final). O parser do jogo os lê, então o comportamento pode diferir um pouco do CodeWalker.

## 1. Monte o resource

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

A maioria dos mapas não precisa de mais nada: os arquivos `.ytyp` em `stream/` são carregados automaticamente. Alguns pacotes pedem uma linha explícita, como `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: siga o manifest do autor.

## 2. Inicie-o

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Resources de mapa só precisam ser iniciados; os jogadores precisam se reconectar para ver as mudanças feitas enquanto estavam no servidor.

## 3. IPLs e interiores do jogo

Muitos interiores do GTA V (apartamentos, escritórios, bunkers, casas noturnas, North Yankton…) não são carregados por padrão. São **IPLs**, carregados com `RequestIpl` (lista e código do loader em nossas [páginas de IPL](../../gta-v/places/ipls/index.md)).

O [bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) carrega as partes que faltam do mapa e permite estilizar muitos interiores do modo história e do Online a partir dos seus próprios resources:

1. Baixe a release mais recente e copie a pasta `bob74_ipl` para `resources/`.
2. Adicione `ensure bob74_ipl` ao `server.cfg`, antes dos mapas que alteram os mesmos lugares.

{: .warning }
**Atenção:** Um MLO personalizado colocado onde já existe um interior do jogo ou um IPL causa buracos, tremulação ou paredes duplicadas. Leia o README do MLO: ele costuma dizer qual IPL desativar (com `RemoveIpl`) ou qual opção do bob74_ipl desligar.

## 4. Confira no jogo

1. Vá até o lugar (`/tp x y z` com suas ferramentas de admin, ou um waypoint).
2. Entre: as paredes devem estar sólidas, e as luzes e os sons coerentes.
3. Observe o F8 em busca de avisos de streaming.

## Solução de problemas

| Problema | Solução |
|---|---|
| Mapa não visível | Resource não iniciado, arquivos fora de `stream/`, ou `this_is_a_map` ausente em um mapa que precisa dele. |
| Você atravessa o chão | Colisão `.ybn` ausente ou não carregada; baixe o pacote completo. |
| Prédios tremulando ou duplicados | Dois mapas editam o mesmo lugar, ou o prédio original ainda está lá: remova um deles, ou o IPL em conflito. |
| Interior escuro ou vazio | O interior do jogo precisa do seu IPL ou de entity sets: carregue-os com o bob74_ipl ou `RequestIpl`. |
| Texturas borradas ou ausentes perto do mapa | Texturas grandes demais: veja [Streaming e limites de assets](streaming.md). |
| Falta o mapa de uma atualização recente | A [build do jogo](../basics/sv-enforcegamebuild.md) está baixa demais. |

## Próximos passos

- [Ferramentas de assets](asset-tools.md) para editar ou criar mapas (CodeWalker, Blender com Sollumz).

<small>Fontes: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Consultado em 2026-12-13.</small>
