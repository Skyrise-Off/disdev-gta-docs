---
title: "Carregar e remover IPLs"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 2
permalink: "/pt-br/gta-v/places/guide/loading-ipls.html"
description: "Um IPL é carregado pelo nome, no client, com três natives. O difícil não são as chamadas: é saber quais IPLs andam juntos, quais você precisa remover e como…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Carregar e remover IPLs

Um IPL é carregado pelo nome, no client, com três natives. O difícil não são as chamadas: é saber quais IPLs andam juntos, quais você precisa remover e como impedir que vários scripts desfaçam o trabalho uns dos outros. Esta página cobre as natives, a ordem, os IPLs de "remoção" que impedem prédios antigos de aparecerem por baixo e o que os próprios scripts do jogo nos mostram.

## As três natives

| Native | Assinatura | Lado | Arquivo |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

O lado (somente client) vem da tabela de natives da pesquisa do DisDev IPL, conferida com o banco de dados de natives (notas de design do DisDev IPL, §5; o banco de dados de natives). As páginas em `natives-gta` dão apenas os nomes e um exemplo, então o comportamento abaixo é o que os loaders em execução fazem.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

O nome de IPL acima é o estilo "rich" do escritório Arcadius em `data/mpexecutive.json` do DisDev IPL.

O que as natives **não** fazem por você:

- A lista de IPLs não está na documentação: os nomes vêm de data dumps. O DisDev IPL traz 895 nomes de IPL endereçáveis (notas de design do DisDev IPL, §7.6) em seu catálogo.
- O IPL só existe se o jogo do jogador tiver a DLC. Em uma build mais antiga, a requisição não faz nada útil, então condicione-a à build (página 1).
- Os dois loaders que lemos chamam `RequestIpl` para todo IPL necessário quando o client inicia e deixam o jogo carregá-los por streaming conforme a distância. Comentário do DisDev IPL: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Ordem e dependências

As natives recebem um nome por vez e não garantem ordem entre a colocação do interior e a fachada. O que o código que lemos faz:

1. **Requisitar todos os IPLs do estado desejado de uma só vez** (uma tabela de nomes) e deixar o jogo fazer o streaming. Nenhum `Wait` entre as chamadas foi necessário em nenhum dos loaders.
2. **Requisitar um estado e só depois mexer no interior.** Entity sets e tints só podem ser definidos em um interior que existe e está pronto. Verifique `IsInteriorReady(interior)` antes de aplicá-los (página 3).
3. **Remover primeiro e depois requisitar o substituto** quando dois estados se excluem (veja abaixo), para que a colocação antiga nunca fique visível junto com a nova.

> **Ainda não verificado:** nenhuma fonte que temos diz se `RequestIpl` seguido imediatamente de uma native de interior no mesmo frame pode falhar. Os dois loaders evitam isso esperando por `IsInteriorReady`. Faça o mesmo.

### Sem estado: acompanhe o que você carregou

`IsIplActive` é barata, e o helper comum é:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Esse é o helper do loader usado pela maioria dos servidores (`lib/common.lua`, função `EnableIpl`). O DisDev IPL mantém sua própria tabela do que requisitou e chama `RemoveIpl` apenas para nomes que ele requisitou, além das listas explícitas de "remoção" descritas a seguir. Motivo: se dois resources dividem o mundo, "remover tudo o que parece meu" quebra o outro.

> **Ainda não verificado:** se chamadas repetidas de `RequestIpl` para um IPL já carregado são inofensivas não está documentado. Evite-as.

## IPLs de remoção: prédios antigos, duplicatas e buracos

Algumas atualizações do mapa substituem um prédio. O novo estado é um IPL e o estado antigo são outros IPLs que devem ser **removidos**, senão você tem geometria sobreposta (duplicatas), tremulação ou o interior antigo visível através do novo.

Um exemplo verificado do catálogo do DisDev (`data/basegame.json`, entrada `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Significado: requisite a colocação "remove" e retire os dois IPLs do canteiro de obras. Um maior (`data/mp2025_02.json`, entrada `mansions.villa.vinewood`) requisita a nova vila e seus LODs e remove a mansão original, os props originais, os guarda-corpos originais, as persianas e as estradas originais:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

As regras que o DisDev IPL aplica (`client/apply.lua`, `Apply.iplPlan` e `Apply.syncIpls`):

- um IPL desejado por qualquer estado ativo nunca é removido por outro (o desejado vence);
- um IPL listado em `remove` só é removido enquanto seu interior está ativo e é **requisitado de volta** quando o interior é desligado;
- os IPLs dos outros estados exclusivos do mesmo lugar são removidos se estiverem carregados (`exclusiveWith`), de modo que um lugar nunca tenha dois estados ao mesmo tempo.

### A troca do IPL "generic" (buracos de LOD)

Algumas vilas têm um IPL "generic" que precisa ser removido enquanto o jogador está perto, senão os LODs quebram. Um loader o remove quando o jogador está a menos de 200 m e o requisita de volta além disso. É uma regra escrita à mão (`client/specials.lua`, tag `mansionGenericSwap`; o outro loader tem a mesma regra em `lib/observers/mansionCullHandler.lua`, consultando a cada 1000 ms). Ela é verificada apenas em um tick lento, não a cada frame.

## O que os próprios scripts do jogo fazem

Lemos scripts decompilados do jogo apenas para obter fatos (nenhum código é copiado). Fatos verificados relevantes para o carregamento:

- Os scripts do jogo que controlam interiores (por exemplo `am_mp_biker_warehouse` para os laboratórios de motoqueiros) trocam **entity sets** no interior e adicionam timecycles de sala; os estágios das plantas de cannabis são **cumulativos** (estágio 1, depois 1 e 2, depois 1 a 3) (notas de design do DisDev IPL, §6.1, da documentação do FiveM).
- O jogo desenha os nomes da organização e do clube com filmes scaleform em render targets (página 4), em scripts como `am_mp_property_int` (cabeçalho de `client/signage.lua`).

> **Ainda não verificado:** quais IPLs o script freemode requisita ou remove no início da sessão e em que ordem. Não extraímos essa lista dos scripts decompilados (os arquivos são muito grandes; veja as notas de pesquisa do DisDev IPL, §1 "Limite de cette session"). Não confie em nenhuma afirmação sobre isso até que seja lida.

## Erros comuns

- **Dois resources carregando os mesmos IPLs** (um loader clássico mais o seu próprio). Eles brigam: um remove o que o outro requisita. Rode um único resource de IPL (página 5).
- **Remover um IPL que você não requisitou**, o que quebra outro resource ou os IPLs de correção do próprio mapa.
- **Esquecer a lista de remoção de uma substituição**, e ver um prédio duplicado ou a fachada original através da nova.
- **Requisitar um IPL em uma build que não o tem**, e depois depurar um interior "vazio" (página 5).
- **Não devolver um estado exclusivo**: trocar o estilo de um escritório apenas requisitando o novo IPL deixa o antigo carregado. Remova primeiro o IPL do estilo antigo.
- **Carregar tudo para todos os jogadores**, inclusive cenas distantes (North Yankton, a ilha de Cayo Perico). O DisDev IPL as mantém desligadas por padrão (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Fontes

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Notas de design do DisDev IPL
- Código-fonte do DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, o formato de catálogo do DisDev IPL
- `bob74_ipl` (MIT, somente leitura): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- a documentação do FiveM
