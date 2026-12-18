---
title: "Streaming e limites dos assets"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 9
permalink: "/pt-br/fivem/tutorials/streaming.html"
description: "\"Streaming\" é como o FiveM envia arquivos personalizados do jogo (modelos, texturas, mapas, colisões) aos jogadores e os carrega como se fossem do próprio…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming e limites dos assets

"Streaming" é como o FiveM envia arquivos personalizados do jogo (modelos, texturas, mapas, colisões) aos jogadores e os carrega como se fossem do próprio jogo. É simples de usar, mas assets pesados são a primeira causa de carros invisíveis, texturas ausentes e downloads longos.

## Como funciona a pasta stream

- Todo arquivo dentro da pasta `stream/` de um resource (subpastas incluídas) é enviado aos clients e registrado no jogo. Nenhuma linha no manifest é necessária.
- No FiveM for GTAV Enhanced, uma pasta `stream_enhanced/` é carregada **no lugar de** `stream/` quando existe. Um mesmo resource pode incluir as duas para dar suporte ao Legacy e ao Enhanced.
- Os arquivos são associados **pelo nome**. Dois resources que colocam `police.yft` em streaming brigam: vence o que foi iniciado por último. Um arquivo com o nome de um arquivo do jogo o substitui.
- Arquivos de dados (`.meta`) não são colocados em streaming: declare-os com `files` e `data_file` (veja [Adicionar veículos](vehicles.md)).

| Extensão | Conteúdo |
|---|---|
| `.yft` | Modelo fragment (veículos, objetos quebráveis) |
| `.ydr` | Modelo drawable (props) |
| `.ydd` | Dicionário de drawables (roupas, partes de peds) |
| `.ytd` | Dicionário de texturas |
| `.ybn` | Colisão |
| `.ymap` / `.ytyp` | Posicionamento do mapa / archetypes |
| `.ymt` | Dados de variação de ped (roupas) |
| `.ypt` | Efeitos de partículas |

## 1. Observe os avisos de tamanho

Quando um resource inicia, o console do servidor verifica cada asset em streaming. Acima de um certo tamanho, ele mostra um aviso como:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Atenção:** Trate cada aviso como um bug. A meta da comunidade é **menos de 16 MiB de memória física por asset**; os avisos ficam mais severos acima de 32 e 48 MiB. Esses limites vêm de testes da comunidade, não de uma tabela oficial da Cfx.

## 2. Otimize as texturas

As texturas (`.ytd`) são quase sempre o problema: uma única textura 4096×4096 pesa mais que um carro inteiro bem feito.

1. Abra o `.ytd` em um editor de texturas ([Ferramentas de assets](asset-tools.md): CodeWalker ou OpenIV) e exporte as texturas.
2. Reduza as grandes: de 4096 para 2048 ou 1024 é invisível no jogo para a maioria das superfícies. Mantenha os tamanhos em potências de dois (512, 1024, 2048).
3. Salve em formatos DXT comprimidos: DXT1 (BC1) sem transparência, DXT5 (BC3) com transparência. Formatos sem compressão (A8R8G8B8) são de quatro a oito vezes maiores.
4. Gere mipmaps, senão a textura pisca à distância e consome mais memória.
5. Reimporte no `.ytd` e confira o console de novo.

{: .tip }
**Dica:** Corrija o pacote de origem uma vez, em vez de cada servidor: se você vende ou compartilha assets, entregue-os já abaixo de 16 MiB.

## 3. Mantenha os downloads razoáveis

- Todo jogador baixa tudo o que você coloca em streaming quando entra pela primeira vez, e de novo depois de cada mudança. Remova o que você não usa.
- Agrupe muitos arquivos pequenos em poucos resources, em vez de centenas de resources minúsculos.
- Jogadores com pouca memória podem reduzir `str_maxVehicleTextureRes` (console do client, padrão `1024`) para limitar as texturas de veículos, à custa da qualidade.

## 4. Legacy e Enhanced

Assets feitos para o GTA V Legacy (Gen8) precisam ser convertidos para o FiveM for GTAV Enhanced (Gen9). O **Alchemist** da Cfx (Windows 11, no [Cfx Portal](https://portal.cfx.re/)) converte uma pasta de assets Legacy e também pode limpar ("refinar") assets Legacy feitos com ferramentas antigas. Coloque os arquivos convertidos em `stream_enhanced/`.

## Solução de problemas

| Problema | Solução |
|---|---|
| Carro ou prop invisível, ou apenas com baixo detalhe | Asset grande demais: reduza suas texturas. |
| Texturas aparecem e somem enquanto você dirige | Memória em streaming demais ao redor do jogador: otimize primeiro os maiores arquivos `.ytd`. |
| Dois modelos diferentes aparecem para o mesmo nome | Dois resources colocam em streaming um arquivo com o mesmo nome: renomeie ou remova um. |
| Mudanças não visíveis | Use `refresh`, reinicie o resource e reconecte (os clients guardam em cache os arquivos em streaming). |
| O asset funciona no Legacy, mas não no Enhanced | Não convertido: passe-o pelo Alchemist e use `stream_enhanced/`. |

## Próximos passos

- [Ferramentas de assets](asset-tools.md).

<small>Fontes: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Consultado em 2026-12-13.</small>
