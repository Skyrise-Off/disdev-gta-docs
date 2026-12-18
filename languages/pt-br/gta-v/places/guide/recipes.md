---
title: "Receitas"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 4
permalink: "/pt-br/gta-v/places/guide/recipes.html"
description: "Receitas curtas de padrões testados: carregar uma propriedade com um estilo, trocar o estilo para todos a partir do server, detectar \"o jogador está dentro\"…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Receitas

Receitas curtas de padrões testados: carregar uma propriedade com um estilo, trocar o estilo para todos a partir do server, detectar "o jogador está dentro" sem um loop por frame, teletransportar com segurança e desenhar o nome de uma organização ou de um clube em sua placa. Os trechos são versões enxutas do que o DisDev IPL faz; eles pressupõem o helper `setActive` da página 3.

## 1. Carregar uma propriedade com um estilo (client)

Exemplo: o escritório de CEO Arcadius. Cada estilo é um IPL (nomes de `data/mpexecutive.json` do DisDev IPL).

```lua
local OFFICE = {
    coords = vec3(-141.1987, -620.913, 168.8205),   -- a point inside the office
    styles = {
        warm = 'ex_dt1_02_office_01a', classical = 'ex_dt1_02_office_01b', vintage = 'ex_dt1_02_office_01c',
        contrast = 'ex_dt1_02_office_02a', rich = 'ex_dt1_02_office_02b', cool = 'ex_dt1_02_office_02c',
        ice = 'ex_dt1_02_office_03a', conservative = 'ex_dt1_02_office_03b', polished = 'ex_dt1_02_office_03c',
    },
}

local function loadOffice(style)
    for name, ipl in pairs(OFFICE.styles) do
        if name ~= style and IsIplActive(ipl) then RemoveIpl(ipl) end   -- one style at a time
    end
    local wanted = OFFICE.styles[style]
    if wanted and not IsIplActive(wanted) then RequestIpl(wanted) end
end

-- later, when the player is near (see recipe 3), with the interior ready:
local function decorate(interior, withCash)
    setActive(interior, 'office_chairs', true)
    setActive(interior, 'cash_set_01', withCash)
    RefreshInterior(interior)
end
```

Verifique a build primeiro: este escritório exige a build 1604 ou superior (`minBuild` no catálogo).

## 2. Trocar o estilo em tempo de execução, para todos

Você quer que o **server** decida (um comando de admin, uma compra, um evento de job) e que **todos** os clients, inclusive quem entra depois, mostrem o resultado.

### State bag ou evento?

| | State bag (`GlobalState`) | Evento de rede |
|---|---|---|
| Quem entra depois | Lê o valor atual (o DisDev IPL o lê uma vez ao iniciar o client) | Perde o evento, a menos que você o reenvie na entrada |
| Várias mudanças em um tick | Você escolhe quando escrever (o DisDev IPL agrupa as escritas, veja abaixo) | Um evento para cada |
| `sv_stateBagStrictMode true` | Só o server escreve: é o que você quer | Não afetado |

Para um **estado de mundo compartilhado e persistente**, o state bag é a melhor opção. Use um evento para efeitos pontuais. Fontes: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (o estado global é "definido pelo server, lido pelo client"; com `sv_stateBagStrictMode` apenas o server pode modificar um state bag).

### Servidor

```lua
-- server: the only writer. Validate everything, a client never sends this value.
local STYLES = { warm = true, classical = true, vintage = true, contrast = true, rich = true,
                 cool = true, ice = true, conservative = true, polished = true }

local function setOfficeStyle(style, cash)
    if not STYLES[style] then return false, 'invalid_style' end
    GlobalState['myres:office'] = { style = style, cash = cash == true }   -- replicated to all clients
    return true
end
```

### Cliente

```lua
-- apply the value when it changes AND once at start (read the current value; do not wait for a change)
local function apply(value)
    if type(value) ~= 'table' then return end
    -- validate: the server is trusted, but a client script must never break on a bad value
    loadOffice(value.style)
    state.wantedCash = value.cash
    state.dirty = true            -- the watcher (recipe 3) re-applies when the player is near
end

AddStateBagChangeHandler('myres:office', 'global', function(_, _, value) apply(value) end)
CreateThread(function() apply(GlobalState['myres:office']) end)
```

Detalhes que valem copiar do DisDev IPL:

- **O handler recebe o novo `value` como argumento.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): não leia `GlobalState[...]` dentro do handler.
- **Leia o valor atual uma vez ao iniciar** (`GlobalState['...']`) e depois acompanhe as mudanças (`client/main.lua`).
- **Agrupe as mudanças.** O DisDev IPL escreve o bag no máximo a cada 250 ms e o client pede uma sincronização por tick, não importa quantas coisas mudaram (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Valide dos dois lados.** O client confere cada id e escolha com seu próprio catálogo, para que um bag forjado ou incompatível não o quebre (`client/apply.lua`, `validLayers`).
- **Persista no server** se a escolha deve sobreviver a um restart: o DisDev IPL usa o key-value store do resource, uma chave por interior alterado (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Visão por jogador** (um visitante vê a decoração do dono): escreva `Player(src).state:set('myres:view', value, true)` no server e escute com o filtro de bag `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Não confie em um pedido do client para mudar o estilo.** Se um jogador pode acioná-lo (um menu), valide, limite a frequência e confira a propriedade no server antes de escrever o bag.

## 3. Detectar "o jogador está dentro" de forma barata

Você não precisa de um loop com `Wait(0)` e raramente precisa de um loop rápido.

**Opção A: consulte em um tick lento**, comparando o handle que lhe interessa:

```lua
-- 500 ms is enough to know "inside / outside"; what you do at 60 fps is a separate decision
CreateThread(function()
    local last = 0
    while true do
        local current = GetInteriorFromEntity(PlayerPedId())   -- 0 outside
        if current ~= last then
            last = current
            TriggerEvent('myres:interiorChanged', current)
        end
        Wait(500)
    end
end)
```

Esse é o padrão do loader que a maioria dos servidores usa (`lib/observers/interiorIdObserver.lua`, 500 ms) e do `Apply.whileInside` do DisDev IPL (verificação a cada 500 ms, desenho por frame apenas enquanto está dentro).

**Opção B: filtre por distância primeiro** (melhor quando você tem muitos interiores). O DisDev IPL coloca cada interior em uma grade de 256 m, dorme 1500 ms quando nenhum interior está nas 9 células ao redor do jogador e acorda para 250 ms apenas enquanto um interior perto do jogador ainda está carregando (`client/watcher.lua`). Em repouso, o custo é uma leitura de posição e nove consultas de células a cada 1,5 s.

**Se você precisa de trabalho por frame lá dentro** (desenho, culling), execute-o apenas enquanto está dentro e deixe a thread dormir do lado de fora:

```lua
local function whileInside(interior, state, frame)
    local inside, nextCheck = false, 0
    while not state.stop do
        local now = GetGameTimer()
        if now >= nextCheck then
            inside = GetInteriorFromEntity(PlayerPedId()) == interior
            nextCheck = now + 500
        end
        if inside then frame(); Wait(0) else Wait(500) end
    end
end
```

Crie essa thread quando o jogador se aproximar e defina `state.stop = true` quando ele sair.

## 4. Teletransportar para um interior com segurança

Teletransportar para um interior que ainda não foi carregado por streaming faz o jogador atravessar o chão ou cair no vazio. O que o teleporte de debug do DisDev IPL faz (`client/debug.lua`, `Debug.teleport`):

```lua
local function teleportIn(p)               -- p = vector4 (x, y, z, heading)
    local ped = PlayerPedId()
    DoScreenFadeOut(250)
    local t = GetGameTimer() + 1000
    while not IsScreenFadedOut() and GetGameTimer() < t do Wait(0) end   -- bounded wait

    RequestCollisionAtCoord(p.x, p.y, p.z)
    SetEntityCoordsNoOffset(ped, p.x, p.y, p.z, false, false, false)
    SetEntityHeading(ped, p.w)

    t = GetGameTimer() + 5000
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < t do
        RequestCollisionAtCoord(p.x, p.y, p.z)    -- ask again while waiting
        Wait(50)
    end
    DoScreenFadeIn(250)
end
```

Natives: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Regras que tornam isso robusto:

- **Requisite o IPL antes do teleporte**, para que o interior tenha chance de carregar (receita 1).
- **Toda espera tem um timeout** (1 s para o fade, 5 s para a colisão). Um teleporte que espera para sempre trava o jogador.
- **Continue pedindo a colisão** enquanto espera (a chamada de `RequestCollisionAtCoord` dentro do loop).
- Faça fade out e fade in: isso esconde o pop-in e o "assentamento" do interior.
- Para um interior com entity sets, aplique-os **depois** da chegada, quando `IsInteriorReady(interior)` (página 3), não antes.

> **Ainda não verificado:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) aparecem na pesquisa do DisDev IPL como úteis para manter um interior na memória antes de aplicar sets longe do jogador (notas de pesquisa do DisDev IPL, §5), mas nem a documentação nem nosso código mostram o comportamento exato. Hoje não são usadas no DisDev IPL.

## 5. Nomes de organização e de clube em placas (render targets, scaleform)

Os escritórios de CEO mostram o nome da organização em uma tela na parede; as sedes dos motoqueiros mostram o nome do clube em um quadro-negro. Os nomes **não** são entity sets: o jogo desenha um filme scaleform em um **render target nomeado** ligado a um modelo de prop. O DisDev IPL faz do mesmo jeito que os scripts do jogo (`client/signage.lua`, cabeçalho: "am_mp_property_int").

Definições conferidas com o jogo (`shared/catalogue.lua`):

| Placa | Render target | Modelo | Filme scaleform | Método e parâmetros |
|---|---|---|---|---|
| Escritório de CEO | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; render target grande; retângulo de desenho `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Sede de motoqueiros | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; render target grande; retângulo de desenho `{0.0975, 0.105, 0.235, 0.35}` |

O argumento `style` da placa do escritório é um inteiro por estilo de escritório: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

A sequência, uma vez, quando o jogador se aproxima de um interior que tem texto de placa:

```lua
RegisterNamedRendertarget('prop_ex_office_text', false)           -- only if not already registered
LinkNamedRendertarget(GetHashKey('ex_prop_ex_office_text'))       -- only if not already linked
local renderId = GetNamedRendertargetRenderId('prop_ex_office_text')

local movie = RequestScaleformMovie('ORGANISATION_NAME')
while not HasScaleformMovieLoaded(movie) do Wait(50) end          -- add a timeout in real code

BeginScaleformMovieMethod(movie, 'SET_ORGANISATION_NAME')
ScaleformMovieMethodAddParamLiteralString('My Company')           -- the text
ScaleformMovieMethodAddParamInt(8)                                -- style: polished
ScaleformMovieMethodAddParamInt(0)
ScaleformMovieMethodAddParamInt(0)
EndScaleformMovieMethod()
SetScaleformMovieToUseLargeRt(movie, true)
```

E **a cada frame, somente enquanto o jogador está dentro** (use `whileInside` da receita 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Ao sair: `SetScaleformMovieAsNoLongerNeeded(movie)` e `ReleaseNamedRendertarget('prop_ex_office_text')` se você o registrou.

O que o DisDev IPL aprendeu na prática:

- **Um nome de render target existe uma única vez em todo o jogo.** Dois escritórios compartilham `prop_ex_office_text`. Reserve-o com um **contador de uso**, libere-o apenas quando o último usuário parar e faça isso **imediatamente** ao parar, nunca a partir de uma thread que acorda depois: caso contrário, a próxima placa (teleporte de um escritório para outro) desenha em um target que acabou de ser liberado (`client/signage.lua`, `Signage.claim` / `unclaim`; também registrado nas lições do estúdio, 13/12/2026).
- **Verifique antes de registrar**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; libere apenas o que você registrou (`owned`).
- **Carregue o filme uma vez, desenhe por frame apenas lá dentro.** O DisDev IPL carrega quando o jogador está dentro do raio do interior e só desenha quando `GetInteriorFromEntity` diz que ele está dentro (verificado a cada 500 ms). Nada roda quando nenhum texto de placa está definido.
- **Coloque um timeout no carregamento do scaleform** (5 s) e registre uma vez em log se falhar.
- **O texto da placa é texto simples.** O DisDev IPL recusa `~`, `<` e `>` (códigos de formatação do jogo) para que um nome escolhido pelo jogador não injete formatação (README).
- **A versão de outro loader** da placa do escritório entra em loop com `Wait(0)` enquanto o jogador está no lugar (notas de pesquisa do DisDev IPL, §2.6 item 6). Evite-a.

Natives usadas, todas em natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Ainda não verificado:** o significado dos dois últimos parâmetros inteiros de `SET_ORGANISATION_NAME` e do último parâmetro de `DrawScaleformMovie` não está documentado em nossas fontes (o DisDev IPL passa `0, 0` e `0`, como o jogo). Os nomes das casas noturnas são entity sets, não uma placa (notas de pesquisa do DisDev IPL, §8).

## Erros comuns

- **Escrever o state bag a partir do client**, ou de um net event sem verificar quem o pediu.
- **Ler `GlobalState[key]` dentro do handler de mudança** (ele ainda guarda o valor antigo).
- **Esquecer a leitura inicial**: um client que inicia depois de o valor ser definido mostra o estilo padrão.
- **Uma thread permanente com `Wait(0)` "para saber se o jogador está dentro".** Consulte a cada 500 ms e execute o trabalho por frame apenas lá dentro.
- **Teletransportar primeiro e pedir a colisão depois**, ou esperar pela colisão sem timeout.
- **Registrar um render target duas vezes** ou liberar um que outra placa ainda usa.
- **Não devolver `SetTextRenderId` ao target padrão**: todas as outras chamadas de desenho passam então a ir para a placa.
- **Carregar um filme scaleform a cada frame** em vez de uma vez.

## Fontes

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (arquivos citados acima)
- Código-fonte do DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, somente leitura): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
