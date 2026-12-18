---
title: "Desempenho e boas práticas"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 6
permalink: "/pt-br/gta-v/places/guide/performance.html"
description: "Um script de interior deve custar nada quando ninguém está perto de um interior, pouco quando alguém está e deixar o mundo como o encontrou quando para.…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Desempenho e boas práticas

Um script de interior deve custar nada quando ninguém está perto de um interior, pouco quando alguém está e deixar o mundo como o encontrou quando para. Esta página lista as regras, cada uma com o padrão de código que a segue.

> Os números abaixo vêm das metas de design do próprio DisDev IPL e de um benchmark offline do tick de seu watcher, não de uma medição publicada em jogo. Os valores de `resmon` em jogo ainda precisam ser coletados (**ainda não verificado**, listado nas notas de design do DisDev IPL). Use `resmon` no seu servidor para confirmar.

## As regras

### 1. Custo zero em repouso

O estado padrão de um script de interior é dormir. Um loop que acorda a cada frame para perguntar "estou perto de algo?" é a causa habitual de um resource caro.

- **Nenhum `Wait(0)`, a menos que algo seja desenhado naquele frame.** Desenhar uma placa, fazer culling de uma fachada e natives por frame semelhantes são legítimos; verificações de posição não são.
- **Durma por muito tempo quando estiver longe.** O DisDev IPL dorme 1500 ms quando nenhum interior está nas 9 células da grade (256 m cada) ao redor do jogador e lê apenas essas células (`client/watcher.lua`). Um benchmark offline desse tick mediu cerca de 0,006 ms por tick, ou seja, cerca de 0,00 ms no `resmon` (`AUDIT-PERF.md`).
- **Durma menos apenas enquanto algo está carregando**: 250 ms perto de um interior que o jogo ainda não terminou de carregar, por no máximo 20 s, e depois volte ao repouso.
- **Nenhum loop quando nada está configurado.** Uma thread de placa só inicia se houver texto de placa definido; a thread de culling só existe para entradas que precisam dela.

### 2. Trabalho por frame apenas lá dentro

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Sem essa verificação, um loop filtrado apenas por distância continua desenhando enquanto o jogador está na rua dentro do raio (página 4, receita 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Aplique a diferença, faça refresh uma vez

- Compare o estado alvo com `IsInteriorEntitySetActive` e mude apenas o que difere (página 3).
- Um `RefreshInterior(interior)` por lote, e nenhum quando nada mudou.
- Agrupe as escritas no server: uma escrita de state bag por tick, ou por 250 ms no máximo, não importa quantas mudanças ocorreram (página 4, receita 2).
- Uma chamada que não muda nada deve retornar imediatamente e não publicar nada (a API do DisDev IPL ignora uma chamada que não muda nada; README).

### 4. Não carregue o que o jogador não pode ver

- Mantenha cenas distantes desligadas por padrão (North Yankton, a ilha de Cayo Perico: `northyankton = false`, `cayoperico = false` no `config.lua`).
- Peça entity sets, tints e timecycles **apenas quando o jogador estiver perto** (os próprios IPLs são requisitados cedo e carregados pelo jogo por distância; os sets são aplicados na aproximação). Esse é o design de `client/watcher.lua` e `client/apply.lua`.
- Pule interiores que a build não consegue mostrar (página 1). Nunca peça um pacote ausente.

### 5. Descarregue e devolva as coisas

Tudo o que você registrar deve ser devolvido na saída ou quando o resource parar.

| O que você pegou | Devolva com |
|---|---|
| Um render target | `ReleaseNamedRendertarget(name)`, apenas se você o registrou, e quando seu último usuário parar (página 4) |
| Um filme scaleform | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Um modelo que você requisitou | `SetModelAsNoLongerNeeded(hash)` |
| Um objeto que você criou | `DeleteObject` / excluir em `onResourceStop` |
| Um IPL que você removeu (um "estado antigo") | `RequestIpl(name)` de novo quando seu estado for desligado (`client/apply.lua`: `removedIpls`) |
| Um IPL que você requisitou | `RemoveIpl(name)` quando não for mais desejado, e apenas nomes que você requisitou |
| Uma thread | Uma flag `stop` que a thread lê; defina-a na saída |
| Uma flag de mundo definida para um lugar | A flag inversa (o minimapa da ilha e do prólogo do DisDev IPL só é ativado enquanto o jogador está perto e desligado depois, `client/specials.lua`) |

Quando o resource para, desfaça suas mudanças (`onResourceStop`): o DisDev IPL para suas placas e devolve o que mudou (`Watcher.stop`, `Signage.stopAll`).

> **Ainda não verificado:** se o próprio jogo descarrega e recarrega um interior quando o jogador sai não está documentado em nossas fontes. O DisDev IPL assume que pode acontecer ("the game may unload it") e reaplica na volta. Faça o mesmo e não guarde em cache o estado dos entity sets entre visitas.

### 6. Persistência

O **server** é dono do estado escolhido; o **client** apenas o exibe.

- Guarde a escolha no server: o DisDev IPL usa o key-value store do resource, uma chave por interior alterado, com tamanho limitado (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Não é preciso SQL para um estado pequeno; use seu banco de dados se o estado pertence a um jogador ou a uma propriedade.
- Valide o que você lê de volta: ids desconhecidos e valores inválidos são ignorados, chaves ruins são apagadas (`Persist.readAll`).
- **Não** salve a cada mudança em uma rajada. Use debounce, ou salve apenas as chaves que diferem do padrão.
- Um client nunca decide o estado salvo.

### 7. Seja um bom vizinho

- **Um loader de IPL por servidor** (página 5).
- **Não mexa em IPLs que você não requisitou.** Acompanhe seu próprio conjunto.
- **Nenhum arquivo do jogo no seu resource.** O DisDev IPL não inclui nenhum arquivo da Rockstar: IPLs, interiores e entity sets são carregados pelo nome a partir do jogo do próprio jogador.
- **Não faça testes parte do client distribuído**; mantenha a ferramenta de debug desligada por padrão e sem custo quando desligada (DisDev IPL: nenhuma thread roda quando `disdev_ipl_debug` está desligado).
- **Documente cada nome que você usa** (IPL, set, archetype) com a build de que precisa, para que o próximo desenvolvedor não precise adivinhar.

## Medição

- `resmon true` no console F8 abre o monitor de resources (uso `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); exige o client em modo desenvolvedor). Olhe a coluna de CPU do seu resource parado na rua, na porta e lá dentro.
- Teste uma rajada (40 mudanças de estilo seguidas) para ver o que as mudanças custam, não só o estado estável. Esse é o plano que a auditoria de desempenho do DisDev IPL prescreve.

> **Ainda não verificado:** o plano de auditoria também usa o comando `profiler` para uma visão por função. Esse comando não está em nossa documentação local do FiveM, então não é descrito aqui; confira a documentação oficial antes de acrescentá-lo.

## Erros comuns

- **`Wait(0)` para detectar posição.** Consulte devagar e filtre o trabalho por frame.
- **Verificar todos os interiores do catálogo a cada tick** em vez das células ao redor do jogador.
- **Um refresh por set** em vez de um por lote.
- **Recarregar o estado completo toda vez que o jogador se move.** Aplique a diferença.
- **Vazar um render target, um filme, um modelo ou uma thread** quando o jogador sai ou o resource para.
- **Remover IPLs que você não requisitou** para "limpar".
- **Escrever o estado salvo a partir do client** ou salvar a cada tecla digitada.
- **Persistir valores só de runtime** (handles, ids de thread). Persista apenas nomes e escolhas.

## Fontes

- Código-fonte do DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Notas de design do DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
