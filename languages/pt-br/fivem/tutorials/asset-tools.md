---
title: "Ferramentas de assets"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 10
permalink: "/pt-br/fivem/tutorials/asset-tools.html"
description: "Os programas que a comunidade usa para abrir, editar e criar assets do GTA V, e para que serve cada um. Mais links em Ferramentas para desenvolvedores."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ferramentas de assets

Os programas que a comunidade usa para abrir, editar e criar assets do GTA V, e para que serve cada um. Mais links em [Ferramentas para desenvolvedores](../tools.md).

| Ferramenta | Use para | Preço, licença |
|---|---|---|
| **CodeWalker** | Explorar os arquivos do jogo (RPF Explorer), ver e editar o mapa em 3D, posicionar props, editar `.ymap`/`.ytyp`, ver e editar texturas, exportar e importar XML | Gratuito, código aberto (GitHub); releases e nametables no Discord dele |
| **OpenIV** | Navegar e extrair os arquivos do jogo, ver modelos e texturas, editar `.ytd` e arquivos meta | Download gratuito, código fechado; última versão 4.1 (janeiro de 2022) |
| **Blender + Sollumz** | Criar ou modificar modelos (veículos, props, MLOs, roupas), colisões e LODs e exportá-los nos formatos do GTA | Ambos gratuitos; Blender é GPL, Sollumz é um add-on de código aberto do Blender (GitHub) |
| **Alchemist** (Cfx) | Converter assets Legacy para o FiveM for GTAV Enhanced e corrigir ("refinar") assets Legacy antigos | Gratuito, Windows 11, no Cfx Portal |
| **Catalyst** (Cfx) | Criar efeitos de partículas (`.ypt`) como grafos de nós com prévia ao vivo, para Legacy e Enhanced | Da Cfx |
| **Ferramentas de roupas** (grzyClothTool, durty-cloth-tool) | Montar pacotes de roupas add-on e seus `.ymt` | Ferramentas da comunidade; leia cada licença |

## Configure um ambiente de trabalho (manual de assets da Cfx, parte 1)

1. **CodeWalker:** baixe a release mais recente no Discord dele (`#releases`), extraia, inicie o *CodeWalker RPF Explorer*, aponte para a sua pasta do GTA V e ative *Options → Start in Edit Mode*. Baixe o `nametables.rpf` atualizado que ele indica, para que os nomes dos assets sejam resolvidos.
2. **Blender:** instale a versão atual em [blender.org](https://www.blender.org/download/).
3. **Sollumz:** baixe o `Sollumz.zip` nas [releases](https://github.com/Sollumz/Sollumz/releases) e, no Blender, use *Edit → Preferences → Get Extensions → Install from Disk*. Aceite a biblioteca nativa opcional quando solicitado: ela permite importação e exportação binária direta.

{: .warning }
**Atenção:** Trabalhe em cópias. Nunca edite os arquivos RPF da instalação do GTA V com a qual você joga FiveM: o FiveM coloca em streaming suas mudanças a partir de resources, e uma instalação do jogo modificada pode quebrar ou ser sinalizada. Exporte o que precisa, edite e coloque o resultado na pasta `stream/` de um resource.

{: .note }
**Nota:** O OpenIV e o CodeWalker leem os arquivos do jogo para você; os assets que você extrai continuam pertencendo à Rockstar Games. Compartilhe suas próprias criações, não os arquivos do jogo.

## Qual ferramenta para qual tarefa

| Tarefa | Ferramenta |
|---|---|
| Encontrar o nome e a posição de um prop | CodeWalker (visão do mundo, seleção) |
| Reduzir uma textura grande demais | Editor de texturas do CodeWalker ou do OpenIV (veja [Streaming e limites de assets](streaming.md)) |
| Mover ou adicionar objetos no mapa | CodeWalker (edição de ymap) e depois salvar o `.ymap` em um resource |
| Criar um MLO ou um novo modelo | Blender + Sollumz e depois o CodeWalker para posicioná-lo |
| Fazer um pacote de roupas | Blender + Sollumz para os modelos, uma ferramenta de roupas para o pacote |
| Rodar assets Legacy no Enhanced | Alchemist |

## Próximos passos

- [Adicionar mapas e MLOs](maps.md), [Adicionar veículos](vehicles.md), [Adicionar roupas](clothing.md).

<small>Fontes: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Consultado em 2026-12-13.</small>
