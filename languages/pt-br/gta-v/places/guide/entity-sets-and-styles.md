---
title: "Entity sets, tonalidades e estilos"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 3
permalink: "/pt-br/gta-v/places/guide/entity-sets-and-styles.html"
description: "Quando um interior existe, sua aparência é basicamente uma lista de entity sets que você liga e desliga, mais um tint para alguns deles. Esta página cobre…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, tonalidades e estilos

Quando um interior existe, sua aparência é basicamente uma lista de **entity sets** que você liga e desliga, mais um **tint** para alguns deles. Esta página cobre como encontrar o handle do interior, trocar sets, colori-los, quando `RefreshInterior` é necessário e o padrão de sets numerados (`cash_set_01` a `cash_set_24`).

## Encontrar o handle do interior

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Assinatura | Observações | Arquivo |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Use um ponto **dentro** do interior. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Igual, mas você passa o nome do tipo do interior. A documentação observa que `GetInteriorAtCoords` retorna o mesmo resultado sem o tipo. Use apenas para mirar um archetype específico em um local compartilhado. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` quando a entidade está do lado de fora. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Proteção contra handles obsoletos. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | O interior está carregado o bastante para ser alterado. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Posição e hash do nome do archetype; use para conferir qual interior você obteve (página 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Observações de código em execução:

- Em Lua, a última native retorna dois valores: `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` do DisDev IPL).
- `GetInteriorAtCoords` pode retornar `0` enquanto o interior ainda está em streaming. O watcher do DisDev IPL simplesmente tenta de novo a cada 250 ms enquanto o jogador está perto, por no máximo 20 s, e depois volta ao seu tick ocioso (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Escolha uma coordenada **no meio de uma sala**, não em uma parede nem na porta. O catálogo do DisDev usa "um ponto dentro do interior" para cada entrada (notas de pesquisa do DisDev IPL, §7).

> **Ainda não verificado:** as páginas de natives acima não dizem nada sobre a semântica da string `interiorType`. O comentário da documentação lista exemplos (`"V_Michael"`, `"V_Franklins"`...), mas o código do DisDev IPL evita a native e usa `GetInteriorAtCoords` mais uma verificação do archetype.

## Trocar entity sets

| Native | Assinatura | Arquivo |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Todas do lado do client. Os nomes dos sets são strings simples que pertencem a um interior (`walls_01`, `furnishings_02`, `cash_set_03`). Os nomes não são compartilhados entre interiores; o mesmo nome pode existir em vários.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Por que verificar `IsInteriorEntitySetActive` primeiro: isso torna seu código **idempotente**. Aplicar o mesmo estado duas vezes não custa nenhuma mudança e, mais importante, permite decidir se um refresh é necessário.

### Estilos costumam ser "grupos exclusivos"

Um "estilo" de interior (paredes de tijolo ou lisas, três pacotes de mobília) é, na prática, um grupo de entity sets dos quais **um** deve estar ligado. Sempre desligue os outros:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Pular a metade do "desligar" é o motivo mais comum de dois estilos de parede desenhados um sobre o outro.

## Tonalidades

Alguns entity sets aceitam um índice de cor.

| Native | Assinatura | Arquivo |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

O arquivo da documentação tem o nome da native antiga (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). A mesma native aparece no banco de dados de natives com o nome `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (o banco de dados de natives); a pesquisa do DisDev IPL registra que ela foi introduzida na build 877 do FiveM com esse nome e observa que a documentação de natives do citizenfx ainda lista o nome `_COLOR` (notas de pesquisa do DisDev IPL, §5). **Em Lua, os dois loaders que lemos chamam `SetInteriorEntitySetColor`** e funciona. Se o seu linter ou editor conhece apenas `SetInteriorEntitySetTintIndex`, a assinatura é a mesma.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

O que lembrar:

- O índice de cor é um **índice de paleta específico do interior**, não um valor RGB. O intervalo válido depende do interior: o DisDev IPL guarda um `max` por entrada (3 para a vila de Vinewood em `data/mp2025_02.json`, 9 para as paredes da sede dos motoqueiros).
- **Ative o set e depois o colora.** Os dois loaders que lemos fazem nessa ordem. Se colorir um set inativo persiste, não está documentado (**ainda não verificado**; a própria pesquisa do DisDev IPL marca "verificar no jogo" para os estilos da vila).
- **Não existe native que leia o tint de volta.** Guarde o valor que você definiu em sua própria tabela (notas de pesquisa do DisDev IPL, §5).
- Passar o tipo errado é silencioso: um loader passou um boolean no lugar do nome do set e o tint nunca foi aplicado (notas de pesquisa do DisDev IPL, §2.6 item 2).

## Quando `RefreshInterior` é necessário?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) não tem descrição. O que o código que lemos faz, de forma consistente:

- Depois de **um lote** de ativações, desativações e mudanças de cor, chame-a **uma vez** para o interior.
- Depois de `SetInteriorRoomTimecycle`, chame-a também ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) mostra isso em seu exemplo).
- Não a chame quando nada mudou. O DisDev IPL compara o estado alvo com o que está ativo e chama `RefreshInterior` apenas se algo mudou (`client/apply.lua`, `Apply.interior`).
- Não a chame a cada frame nem em um loop de mudanças individuais.

> **Ainda não verificado:** o mecanismo exato (o que o refresh reconstrói) e seu custo. Uma nota de pesquisa do DisDev marca o custo visual de `RefreshInterior` como não medido: remover e restaurar um set grande pode fazer o interior piscar (a documentação do FiveM, "verificar no jogo"). Se você anima um elemento de decoração, prefira criar pequenos objetos móveis em vez de alternar um entity set grande.

## Sets numerados: o padrão `cash_set_01` a `cash_set_24`

Vários interiores expõem uma família de sets que diferem apenas por um número. Os escritórios de CEO têm `cash_set_01` a `cash_set_24`; os props "swag" vêm em três níveis de preenchimento (`swag_art`, `swag_art2`, `swag_art3`). Gere os nomes, nunca os digite:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Se os sets de dinheiro são **cumulativos** (o set 03 contém os sets 01 e 02) ou cada um é uma pilha separada **não está confirmado** em nossas fontes (o DisDev IPL modela cada um como uma opção independente e diz que a lógica por nível precisa dos scripts do jogo para ser confirmada: **ainda não verificado**). O código acima trata `n <= level` como "mostrar pilhas até o nível", o que é uma escolha de exibição, não uma afirmação sobre o jogo.

Onde o comportamento cumulativo **está** verificado:

- Estoques da sede dos motoqueiros: três níveis, cumulativos: nível 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variante `stash_meth`; a documentação do FiveM, §3).
- Estágios das plantas da fazenda de cannabis: estágio 1, depois 1 e 2, depois 1 a 3 (notas de pesquisa do DisDev IPL, §6.1).
- Laboratório de cocaína: o jogo liga `table_equipment` **e** `table_equipment_upgrade` juntos para o laboratório melhorado; outro loader substitui um pelo outro (notas de pesquisa do DisDev IPL, §6.1).

## Timecycles de sala (opcional)

Para tingir a luz de uma sala (o DisDev IPL faz isso em alguns laboratórios):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

As três estão em natives. Confira os nomes dos timecycle modifiers nos dados do jogo antes de usá-los (os dados do jogo).

## Erros comuns

- **Usar uma coordenada na rua** ao lado do interior: `GetInteriorAtCoords` retorna `0`.
- **Aplicar sets antes de `IsInteriorReady`.** Os dois loaders que lemos esperam por um handle válido e pronto primeiro; o efeito de chamar cedo demais não está documentado (**ainda não verificado**), então não conte com isso.
- **Não desligar os outros membros de um grupo exclusivo**, produzindo dois estilos ao mesmo tempo.
- **Digitar 24 nomes de sets à mão** e errar um. Gere-os.
- **Um `RefreshInterior` por set**: agrupe e depois faça um único refresh.
- **Reaplicar tudo toda vez** que o jogador se move. Aplique a **diferença** e só quando algo mudou.
- **Aplicar sets em um interior que não é seu** (um MLO personalizado no mesmo lugar): verifique o archetype primeiro (página 5).
- **Esperar que o estado persista.** Entity sets são estado de runtime no client. O DisDev IPL esquece o que aplicou quando o jogador sai, "o jogo pode descarregá-lo", e aplica de novo na volta (`client/apply.lua`, `Apply.forget`). Faça o mesmo (página 6).

## Fontes

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- o banco de dados de natives
- Código-fonte do DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Notas de design do DisDev IPL, `bob74_ipl` (MIT, somente leitura): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
