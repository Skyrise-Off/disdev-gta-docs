---
title: "Usar o DisDev IPL"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 7
permalink: "/pt-br/gta-v/places/guide/using-disdev-ipl.html"
description: "O DisDev IPL é um resource independente (sem framework, sem dependências) que carrega interiores e estados de mapa do GTA V e do GTA Online a partir de um…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Usar o DisDev IPL

O DisDev IPL é um resource independente (sem framework, sem dependências) que carrega interiores e estados de mapa do GTA V e do GTA Online a partir de um catálogo, sincroniza as escolhas de estilo a partir do server e expõe um pequeno conjunto de exports. Se você prefere não escrever por conta própria o carregamento, a ordem, a detecção de conflitos e a sincronização descritos nas páginas 2 a 6, pode pedir que ele faça o trabalho. Licença MIT.

Esta página é uma referência rápida. A lista completa de interiores e os estilos e coordenadas de cada um estão na documentação do repositório do DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Ele não inclui nenhum arquivo do jogo: todo IPL, interior e entity set é carregado pelo nome a partir do jogo do próprio jogador. Sem afiliação nem aval da Rockstar Games ou da Take-Two Interactive.

## Instalação

1. Coloque a pasta `disdev-ipl` em `resources`.
2. Adicione `ensure disdev-ipl` ao `server.cfg`, **depois de parar qualquer outro loader de IPL** (página 5).
3. Inicie o server. O console mostra uma linha, por exemplo `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Nada mais é necessário. O `config.lua` opcional tem os grupos a carregar (`world`, `online`, `northyankton`, `cayoperico`), escolhas por interior, uma lista de interiores que nunca são tocados, persistência e placas. Um comando do console do server, `ipl`, muda os estilos para todos e os mantém depois de um restart (ACE `command.ipl`).

## Ids de interiores

Os interiores são endereçados por um id em string do catálogo, como `executive.office.arcadius` ou `biker.clubhouse.1`. Liste-os pelo código:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exports do server

| Export | Retorna |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, ou `false, reason, detail` |
| `GetStyle(id)` | as escolhas efetivas, ou `nil, reason` |
| `ResetStyle(id)` | `true`, ou `false, reason` |
| `SetEnabled(id, state)` | `true`, ou `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, ou `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, ou `false, reason, detail` (`choices` nil limpa a visão) |
| `ListInteriors(filter?)` | lista de `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | entrada do catálogo mais o estado atual, ou `nil, reason` |

`choices` aceita os campos `style`, `tint`, `tints`, `variants`, `options` e `sign` (qualquer outro campo é recusado). `options` é `{ name = boolean }` com os nomes de opção da entrada do catálogo do interior (para o escritório Arcadius: `chairs`, `booze`, `cash_01` a `cash_24`, `swag_art`...). `sign` é texto simples nos interiores que têm uma placa. `opts.persist = false` mantém uma mudança fora do estado salvo.

Motivos retornados em caso de falha: `unknown_interior`, `invalid_choice`, `needs_build` (o detalhe é a build necessária), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Comportamento que vale conhecer:

- Toda chamada é validada; uma inválida não muda nada.
- Uma chamada feita antes de o resource estar pronto entra em uma fila e retorna `true, 'queued'` (a fila tem limite).
- O evento local de server `disdev-ipl:ready` dispara quando o estado está pronto, a cada início do resource.
- Uma chamada que não muda nada é ignorada; as mudanças reais são publicadas no máximo a cada 250 ms.
- **Se um jogador pode acionar uma das suas chamadas** (um botão, um menu), limite-a do seu lado, por exemplo uma chamada por jogador a cada poucos segundos. Cada mudança real chega a todos os jogadores.
- O texto de uma placa é texto simples: `~`, `<` e `>` (códigos de formatação do jogo) são recusados.

## Exports do client

Locais ao jogador.

| Export | Função |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Prévia local, removida quando o jogador sai do interior (no máximo 32 ao mesmo tempo) |
| `GetActive(id)` | Escolhas efetivas neste client, ou `nil, reason` |
| `IsReady(id)` | `true` quando o interior está carregado e configurado |
| `OnReady(id, cb)` | Chama `cb(interiorHandle)` uma vez, quando o interior está carregado e configurado |
| `GetInteriorAt(coords)` | Id do catálogo do interior gerenciado nessas coordenadas, ou `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Qualquer IPL do jogo pelo nome, com verificação de build quando a build é conhecida |
| `ListInteriors(filter?)` / `GetInterior(id)` | Como no server, com a disponibilidade conferida no jogo deste client |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

O evento local de client `disdev-ipl:applied` (`id`, `choices`) dispara na entrada e depois de cada mudança real, para que os scripts que colocam objetos não os refaçam à toa.

## Quando usar e quando não usar

Use-o se você precisa de interiores com estilo e sincronizados sem escrever a lógica de carregamento. Escreva a sua se você só precisa de um IPL em uma build e quer zero dependência extra: as páginas 2 e 3 bastam. Nos dois casos, rode **um** loader de IPL (página 5).

## Erros comuns

- **Rodar o DisDev IPL junto com outro loader de IPL.** Ele avisa, mas não para o outro.
- **Chamar `SetStyle` em um loop** ou a partir de um evento acionado pelo client sem limite do seu lado.
- **Colocar props antes de `OnReady`** (o interior pode ainda não estar carregado).
- **Supor que o interior existe em todas as builds.** Confira `available` / `reason` em `ListInteriors` ou `GetInterior`.
- **Fixar ids de outro loader no código.** Use os ids do catálogo.

## Fontes

Código-fonte do DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
