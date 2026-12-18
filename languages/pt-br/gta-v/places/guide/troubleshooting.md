---
title: "Solução de problemas"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 5
permalink: "/pt-br/gta-v/places/guide/troubleshooting.html"
description: "Quando um interior está preto, vazio, sem piso, tremulando ou \"misturado\", a causa quase sempre está em uma lista curta. Esta página traz primeiro a tabela…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Solução de problemas

Quando um interior está preto, vazio, sem piso, tremulando ou "misturado", a causa quase sempre está em uma lista curta. Esta página traz primeiro a tabela de sintomas e depois as verificações na ordem que encontra a causa mais rápido.

> Apenas as causas que verificamos nos dados do jogo, na documentação do FiveM ou em código em execução são apresentadas como fato. Causas plausíveis, mas não confirmadas, trazem **provável**. As lacunas são marcadas como **ainda não verificado**.

## Tabela de sintomas

| Sintoma | Causa verificada ou provável | Verificação | Correção |
|---|---|---|---|
| O interior está **preto ou vazio**, sem props | Build do jogo antiga demais para aquele pacote | `GetGameBuildNumber()` do client contra a tabela de pacotes (página 1) | Aumente `sv_enforceGameBuild` para pelo menos a build do pacote, ou oculte o interior em builds mais antigas |
| Igual | O IPL nunca foi requisitado ou foi removido por outro script | `IsIplActive(name)` no console F8 | Requisite-o; descubra quem o remove (veja "dois resources de IPL") |
| Igual | O interior ainda está em streaming | `IsInteriorReady(interior)` é `false` | Espere e tente de novo. O DisDev IPL tenta a cada 250 ms por até 20 s enquanto o jogador está perto |
| Igual | Você buscou o interior na coordenada errada | `GetInteriorAtCoords` retorna `0` | Use um ponto no meio de uma sala |
| Igual, só depois de uma **atualização do jogo** | Um interior id fixado no código não corresponde mais | Procure ids numéricos no seu código | Descubra o id em tempo de execução (causa provável dos mesmos relatos em outro loader, notas de pesquisa do DisDev IPL, §2.6 item 1; provável, não comprovado) |
| Props ou móveis **faltando**, paredes vazias | Entity sets não aplicados, ou aplicados antes de o interior estar pronto | `IsInteriorEntitySetActive(interior, set)` | Aplique depois de `IsInteriorReady` e depois `RefreshInterior` uma vez |
| **Dois estilos um sobre o outro** | Um grupo exclusivo ficou meio ligado | Liste os sets ativos do grupo | Desligue os outros (página 3) |
| **Cor errada** ou sem tint | Set não estava ativo ao colorir, tipo errado passado ou índice fora do intervalo | O nome do set é uma string; o índice está dentro do intervalo do interior | Ative, depois `SetInteriorEntitySetColor`, depois refresh |
| **Buraco no mapa**, piso faltando, prédios pela metade | Os IPLs de correção do mapa base não estão carregados, ou um IPL de "remoção" foi aplicado sem seu substituto | Compare com a lista de correções base de um loader conhecido (`gtav/base.lua`, cujo comentário no manifest diz "Base IPLs to fix holes") | Carregue os IPLs de correção e de LOD do pacote; mantenha remoção e substituto juntos (página 2) |
| **Prédio duplo**, props duplicados, fachada antiga através da nova | Os IPLs do estado original ainda estão carregados | `IsIplActive` para cada IPL do estado antigo | Remova os IPLs do estado antigo (página 2, "IPLs de remoção") |
| LODs quebrados perto de uma vila | O IPL "generic" da vila ainda está carregado quando você está perto | Distância até a vila | Remova-o a cerca de 200 m ou menos e requisite de volta além disso (página 2) |
| **A fachada pisca** ou esconde o interior (agências de The Contract) | Um modelo de fachada cobre o interior e precisa de culling | Você está dentro e a fachada ainda é desenhada | `EnableExteriorCullModelThisFrame(model)` e `DisableOcclusionThisFrame()` a cada frame, apenas enquanto está dentro (veja abaixo) |
| Piscada depois de trocar um estilo | **Provável:** `RefreshInterior` chamado muitas vezes, ou um estado antigo ainda carregado | Conte suas chamadas de `RefreshInterior` | Um refresh por lote; remova o IPL antigo primeiro |
| **Texturas faltando**, props brancos ou sem textura | **Ainda não verificado:** evidências verificadas insuficientes para apontar uma causa. Relatos no rastreador de um loader tratam de LODs e texturas depois de novas builds (issues 123, 185, 187, 189, 192 desse projeto, notas de pesquisa do DisDev IPL, §2.7) | O IPL `*_lod` / `*_legacy_fixes` do pacote está presente? **Provável** | Carregue os IPLs de LOD e de correção do pacote; teste na build exata |
| A placa ou tela de nome está **em branco** | Render target não registrado/ligado, filme não carregado, ou o desenho acontece fora do interior | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Siga a receita 5 da página 4 |
| Archetype **DIFFERENT** no painel de debug do DisDev IPL | Um MLO personalizado está em streaming no mesmo lugar (veja abaixo) | Linha do painel `archetype <name> - DIFFERENT (custom MLO?)` | Deixe um dos dois ser o dono do lugar; o DisDev IPL deixa o interior intocado |
| **Dois resources de IPL** rodando | Os dois carregam e estilizam os mesmos interiores e desfazem o trabalho um do outro | Console do server, lista de resources | Pare todos menos um (veja abaixo) |
| Funciona no Legacy, nada no **Enhanced** | O conteúdo não está na build Enhanced, ou um arquivo está em `stream` | Detecte a plataforma (página 1) | Coloque arquivos exclusivos do Enhanced em `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": um MLO personalizado sobre um interior do jogo

Um pacote de mapas pode colocar em streaming seu próprio interior exatamente onde há um interior do jogo. Então `GetInteriorAtCoords` retorna o handle **deles**, e aplicar os entity sets do jogo a ele não faz nada de útil (ou o quebra).

O DisDev IPL confere o archetype do interior que encontrou com o que espera:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Quando a verificação falha, o resource **deixa aquele interior intocado** e devolve o que carregou ali (`client/apply.lua`: `isOurs`, `markConflict`). Se o archetype de uma entrada é desconhecido, a verificação é pulada para nunca haver falso alarme.

Como ver: o painel de debug do DisDev IPL (desligado por padrão; `setr disdev_ipl_debug true` no `server.cfg`, depois o comando `/ipldebug`, que exige o ACE `command.ipldebug`) mostra o id, o archetype, o hash, os sets ativos e a build, e acrescenta `DIFFERENT (custom MLO?)` quando o archetype não é o esperado.

Para fazer o mesmo no seu próprio script, anote uma vez o hash do archetype do interior do jogo (imprima `GetInteriorLocationAndNamehash` lá dentro em um server sem modificações) e compare em tempo de execução. Você também pode ignorar um interior pelo id com `Config.Disabled` no DisDev IPL.

Combinações típicas em que isso acontece: um MLO de delegacia, concessionária ou hospital substituindo o do jogo base. O rastreador de um loader tem muitos relatos assim (notas de pesquisa do DisDev IPL, §2.7, "Conflits avec des MLO").

## Dois resources de IPL ao mesmo tempo

Dois resources que requisitam e removem IPLs e trocam entity sets dos mesmos interiores desfazem o trabalho um do outro, em uma ordem que depende do momento de início: os resultados mudam de um restart para o outro.

- O DisDev IPL verifica, ao iniciar e quando qualquer resource inicia, a presença destes nomes exatos de resource: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, e mostra o aviso `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). Ele **não** os para, e uma pasta renomeada não é detectada. Apenas o nome `bob74_ipl` foi verificado como resource; os outros nomes foram registrados de listas da comunidade e ainda precisam de nova verificação (notas de pesquisa do DisDev IPL, §2.8).
- **Faça:** rode exatamente um loader de IPL. Remova o outro do `server.cfg` (`ensure`) e reinicie.
- Um resource que **depende** do outro loader (um da lista é descrito como extensão do `bob74_ipl`) não pode simplesmente ser parado; leia primeiro as notas dele.
- Não é um loader de IPL, mas é relacionado: qualquer script que chame `RemoveIpl` para nomes que você também requisita.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) diz se outro resource está rodando (`started`, `starting`).

## Build antiga demais

Em um client com build mais antiga, um interior de um pacote mais novo pode simplesmente não existir. O DisDev IPL compara o `minBuild` do interior com a build (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) e:

- não faz nada com aquele interior (nenhum estado pela metade, nenhum erro de Lua);
- avisa uma vez no console do server: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- o lista como indisponível com o motivo `needs_build` (`ListInteriors` e `GetInterior` o retornam).

Correção: defina `sv_enforceGameBuild <build>` no `server.cfg` (somente na inicialização, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) e reinicie.

## Culling de fachada (agências de The Contract e similares)

Quando um modelo de fachada cobre um interior, avise o renderizador, a cada frame, enquanto o jogador está dentro:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Execute isso em uma thread que existe **apenas enquanto o jogador está dentro** daquele interior (página 4, receita 3). O DisDev IPL usa uma tag `exteriorCull:<model>` por entrada do catálogo para isso. Outro loader roda o mesmo loop com `Wait(0)` enquanto o jogador está no lugar, que é a parte a evitar.

> **Ainda não verificado:** os nomes dos modelos de fachada por agência estão em `data/mpsecurity.json` do DisDev IPL; não os listamos aqui porque só valem para aquela DLC.

## Ordem rápida de diagnóstico

1. A build é alta o suficiente? (`GetGameBuildNumber()` do client)
2. O IPL está ativo? (`IsIplActive`)
3. Você obtém um interior? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. É o interior certo? (`GetInteriorLocationAndNamehash`, compare o hash)
5. Os sets estão ligados? (`IsInteriorEntitySetActive`)
6. Outro resource está mudando isso? (lista de resources; um único loader)

## Erros comuns

- **Depurar os sets antes de verificar se o interior é o certo.**
- **Supor que o problema é o mesmo em todos os clients.** Clients Legacy e Enhanced, e clients em builds diferentes, podem divergir.
- **"Corrigir" um conflito carregando tudo duas vezes.** Pare um dos dois resources.
- **Silenciar o erro em vez de verificar a build.** Um pacote ausente é um fato de configuração, não um bug do script.
- **Deixar a ferramenta de debug ligada** em produção; a do DisDev IPL vem desligada por padrão e não custa nada quando desligada.

## Fontes

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Código-fonte do DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Notas de design do DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, somente leitura): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
