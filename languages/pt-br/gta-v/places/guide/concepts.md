---
title: "Conceitos"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 1
permalink: "/pt-br/gta-v/places/guide/concepts.html"
description: "Você vai encontrar seis termos em toda discussão sobre IPL ou interior: IPL, interior, entity set, MLO, ytyp e archetype. Confundi-los é a primeira causa do…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Conceitos

Você vai encontrar seis termos em toda discussão sobre IPL ou interior: IPL, interior, entity set, MLO, ytyp e archetype. Confundi-los é a primeira causa do "funciona no meu servidor, mas não no seu". Esta página dá a cada termo um significado preciso, mostra como eles se conectam e termina com as regras de build do jogo que decidem se um interior existe ou não.

> Apenas fatos verificados. Tudo o que não conseguimos confirmar nos dados do jogo, na documentação do FiveM ou em código em execução é marcado como **ainda não verificado**.

## O vocabulário

| Termo | O que é | Como acessar pelo Lua |
|---|---|---|
| **IPL** | Um arquivo de mapa com nome que o jogo carrega por streaming. Carregá-lo adiciona (ou, nos IPLs de "remoção", retira) conteúdo do mapa: a colocação de um interior, uma fachada, props, uma correção de LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interior** | Um objeto de runtime que o jogo constrói a partir da definição de um interior do mapa. Você o referencia por um **interior id** inteiro (um handle). `0` significa "nenhum / lado de fora". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Sala (Room)** | Uma subdivisão de um interior (sala de estar, banheiro). As salas têm um índice e um hash de nome dentro de um interior. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Um grupo com nome de props, paredes ou móveis que pertence a um interior e pode ser ligado ou desligado em tempo de execução (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | Interior "Map LOcation": o formato de arquivo de um interior que tem salas, portais e colisão própria. Os interiores da Rockstar são MLOs; os que você compra de criadores de mapas também. | Você não o chama; você o coloca em streaming (pasta `stream/` do resource) |
| **ytyp / archetype** | Um arquivo `.ytyp` declara **archetypes**: as definições (nome, modelo, flags) que o jogo usa para construir objetos de mapa, inclusive um MLO. Uma colocação no mapa (`.ymap` ou um IPL) aponta então para um archetype pelo nome. | `GetInteriorLocationAndNamehash` retorna o hash do nome do archetype de um interior |

O manual de assets do FiveM descreve a mesma relação entre ytyp e archetype do ponto de vista do criador de mapas: um ytyp é criado na ferramenta, archetypes são adicionados a ele e as entidades colocadas escolhem um archetype pelo nome ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Como eles se conectam

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

O par "nome do IPL + nome do archetype" acima vem da entrada `biker.clubhouse.1` do catálogo do DisDev IPL (`mpbiker.json`: `ipls.base` e `archetype`), conferida com o jogo. Os dados da lista de IPLs também trazem o nome do MLO de cada IPL de colocação (notas de design do DisDev IPL, §1, fonte D1).

## Interior id versus sala

O **interior id** identifica o interior inteiro. Uma **sala** só existe em relação a um interior:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Adaptado do exemplo em [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) e `GetInteriorRoomName.md`.)

As salas importam para efeitos no nível da sala, como um timecycle modifier: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` e depois `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Nunca fixe um interior id no código.** A pesquisa do DisDev IPL leu o código do loader mais usado e encontrou ids escritos como literais (`interiorId = 246273`). Os ids dependem da build e da ordem de carregamento, e o rastreador de issues do loader tem relatos de interiores quebrados depois de novas builds do jogo (issues 183 e 186 desse projeto). A causa provável são esses literais (notas de design do DisDev IPL, §2.6 item 1 e §2.7; "provável", não comprovado). Descubra o id em tempo de execução com `GetInteriorAtCoords(x, y, z)` e uma coordenada que esteja dentro do interior (veja a página 3).

## Por que alguns interiores existem sem nenhum IPL

Nem todo interior é ligado por um IPL. Dois casos estão verificados:

1. **Interiores que fazem parte do mapa base.** As casas dos três protagonistas, a garagem do primeiro e outros não têm IPL para requisitar. No catálogo do DisDev, são entradas com uma lista de IPLs vazia (`"ipls": { "base": [], "byStyle": {} }`) e apenas um archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) em `data/basegame.json`. Eles existem assim que o mundo é carregado por streaming; os entity sets dentro deles ainda podem ser trocados.
2. **Interiores adicionados por um resource de MLO personalizado.** Um resource de mapa que coloca em streaming um `.ytyp` e um `.ymap` cria seu interior sem nenhum IPL (ele não está na lista de IPLs do jogo). Veja a página 5 para saber o que acontece quando um MLO assim fica onde estaria um interior do jogo.

Por outro lado, uma entrada do catálogo pode **não ter nenhum entity set** e ser apenas IPLs (uma fachada, uma placa, uma correção de mapa). O código do DisDev lida com isso não pedindo um handle de interior nesse caso.

> **Ainda não verificado:** a regra interna exata que decide quando o jogo instancia um interior a partir de uma colocação (distância, prioridade de streaming). Não documentada em nossas fontes; o comportamento observado está na página 2.

## Requisitos de build: `minBuild`, Legacy e Enhanced

Cada DLC adiciona interiores. Um servidor FiveM escolhe a build do jogo com que os clients rodam por meio de `sv_enforceGameBuild`, e "cada build inclui todo o conteúdo e as mudanças das builds anteriores" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Assim, um interior introduzido por um pacote exige **no mínimo** a build desse pacote:

| `sv_enforceGameBuild` | Pacote | Nome comercial |
|---|---|---|
| 1 | base | Jogo base sem nenhuma DLC |
| 1604 | mpchristmas2018 | Arena War (e todos os pacotes anteriores) |
| 2060 | mpsum | Summer Special (inclui o conteúdo do cassino e do assalto ao cassino) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (sem nome na tabela do FiveM) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Fonte: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` também lista 3323 e 3788 entre os valores possíveis do FiveM ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), mas eles não são opções de `sv_enforceGameBuild` nessa tabela. O valor 3717, visto em alguns data dumps e em um comentário do manifest de um loader, não é uma opção de servidor (notas de design do DisDev IPL, §3).

Como ler a build em um script:

| Lado | Chamada | Resultado |
|---|---|---|
| Cliente | `GetGameBuildNumber()` | A build em execução. Compare com `>=`: existem builds internas mais altas que as públicas (notas de pesquisa do DisDev IPL, §3). |
| Servidor | `GetGameBuildNumber()` | Sempre `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Leia a convar: `GetConvarInt('sv_enforceGameBuild', 0)`, em que `0` ou não definida significa a build padrão do FiveM (1604 no `shared/build.lua` do DisDev IPL). |

`GetConvarInt` está documentada em [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy versus Enhanced

O FiveM para GTA V Enhanced suporta apenas a build mais recente (The Kortz Center Heist no momento em que escrevemos); essa build é carregada por padrão, e `sv_enforceGameBuild 1` carrega o jogo base sem DLC. As builds mais antigas da tabela valem somente para o Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Para interiores, isso significa: no Enhanced, todo interior da build mais recente está disponível, e um resource pode incluir arquivos de streaming exclusivos do Enhanced em uma pasta `stream_enhanced` que substitui `stream` nos clients Enhanced (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**Não há uma native oficial "este client é Enhanced?" em nossas fontes.** O DisDev IPL detecta isso no client perguntando se um modelo que existe só no pacote Enhanced está nos dados do jogo:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` está documentada em [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). O server não enxerga os arquivos do jogo do client, então assume Legacy e deixa cada client pular o que não consegue mostrar.

> **Ainda não verificado:** confirmar com um client Enhanced de verdade que `s95` continua sendo a melhor sonda na build mais recente; o DisDev IPL ainda não relatou nenhum interior exclusivo do Enhanced (notas de pesquisa do DisDev IPL, §4).

## Erros comuns

- **Tratar "interior" e "IPL" como a mesma coisa.** Um IPL pode ser só uma fachada ou uma correção; um interior pode existir sem IPL.
- **Fixar um interior id** copiado de uma lista de coordenadas ou de outro script. Descubra-o a partir de coordenadas em tempo de execução.
- **Pedir um interior de DLC em uma build que não o tem.** Verifique a build primeiro. `GetInteriorAtCoords` retorna `0` quando não há interior nas coordenadas ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); sempre teste `0` antes de usar o handle.
- **Chamar `GetGameBuildNumber()` no server** e concluir "build 0".
- **Comparar a build com `==`.** Use `>=`.
- **Supor que um MLO personalizado e o interior do jogo podem dividir o mesmo lugar.** Não podem; veja a página 5.

## Fontes

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Código-fonte do DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) e notas de design do DisDev IPL
