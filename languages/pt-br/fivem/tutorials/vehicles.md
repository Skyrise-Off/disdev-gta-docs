---
title: "Adicionar veículos"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 6
permalink: "/pt-br/fivem/tutorials/vehicles.html"
description: "Veículos personalizados são colocados em streaming por um resource: os jogadores os baixam ao entrar. Há dois tipos:"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Adicionar veículos

Veículos personalizados são colocados em streaming por um resource: os jogadores os baixam ao entrar. Há dois tipos:

| Tipo | O que faz | Arquivos |
|---|---|---|
| **Add-on** | Adiciona um novo modelo com nome de spawn próprio, ao lado dos veículos do jogo | Modelos em `stream/` **e** arquivos meta declarados com `data_file` |
| **Replace** | Troca a aparência de um modelo existente do jogo (mesmo nome de spawn, por exemplo `police`) | Apenas os modelos em `stream/`, com o mesmo nome do original |

{: .tip }
**Dica:** Prefira add-ons: eles não alteram os veículos do próprio jogo e você pode removê-los sem efeitos colaterais. Antes de adicionar um modelo, confira se ele já não existe no jogo em nosso [catálogo de veículos](../../gta-v/vehicles/catalogue/index.md); um modelo recente pode precisar apenas de uma [build do jogo](../basics/sv-enforcegamebuild.md) mais alta.

## 1. Olhe os arquivos que você recebeu

Um veículo add-on normalmente vem com:

| Arquivo | Função |
|---|---|
| `name.yft`, `name_hi.yft` | Modelo (detalhe normal e alto) |
| `name.ytd` | Texturas |
| `name+hi.ytd` (opcional) | Texturas de alto detalhe |
| `vehicles.meta` | Nome do modelo, nome do handling, classe, sons, layout, rodas |
| `carvariations.meta` | Combinações de cores, pinturas, extras, kits |
| `handling.meta` | Comportamento de direção (velocidade, aderência, massa) |
| `carcols.meta` (opcional) | Kits de modificação, sirenes e luzes |
| `vehiclelayouts.meta` (opcional) | Animações de assentos e portas de veículos incomuns |

## 2. Monte o resource

```text
resources/[vehicles]/myvehicle/
├── fxmanifest.lua
├── stream/
│   ├── myvehicle.yft
│   ├── myvehicle_hi.yft
│   └── myvehicle.ytd
└── data/
    ├── vehicles.meta
    ├── carvariations.meta
    ├── handling.meta
    └── carcols.meta
```

`fxmanifest.lua`:

```lua
fx_version 'cerulean'
game 'gta5'

files {
  'data/vehicles.meta',
  'data/carvariations.meta',
  'data/handling.meta',
  'data/carcols.meta',
}

data_file 'HANDLING_FILE' 'data/handling.meta'
data_file 'VEHICLE_METADATA_FILE' 'data/vehicles.meta'
data_file 'CARCOLS_FILE' 'data/carcols.meta'
data_file 'VEHICLE_VARIATION_FILE' 'data/carvariations.meta'
-- data_file 'VEHICLE_LAYOUTS_FILE' 'data/vehiclelayouts.meta'
```

{: .note }
**Nota:** Todo arquivo citado em `data_file` também deve estar listado em `files`, senão os clients nunca o recebem. A pasta `stream` não precisa de nenhuma linha: tudo o que está nela é colocado em streaming automaticamente.

Para um **replace**, o resource só precisa de `fx_version`, `game` e da pasta `stream/` com arquivos nomeados como o original (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Inicie-o

```cfg
ensure myvehicle
```

Depois use `refresh` e `ensure myvehicle` no console, ou reinicie o servidor. Reconecte para carregar o novo modelo.

## 4. Teste o spawn

1. Descubra o nome do modelo: o valor de `<modelName>` em `vehicles.meta` (não o nome do arquivo de um zip).
2. Faça o spawn com o comando de admin do seu framework (`/car myvehicle` no ESX, QBCore e Qbox, com direitos de admin) ou um pequeno script de teste:

```lua
RegisterCommand('testveh', function(_, args)
  local model = joaat(args[1] or 'myvehicle')
  if not IsModelInCdimage(model) or not IsModelAVehicle(model) then
    return print('Model not found: check the stream folder, the manifest and the game build')
  end
  RequestModel(model)
  while not HasModelLoaded(model) do Wait(0) end
  local ped = PlayerPedId()
  local veh = CreateVehicle(model, GetEntityCoords(ped), GetEntityHeading(ped), true, false)
  SetPedIntoVehicle(ped, veh, -1)
  SetModelAsNoLongerNeeded(model)
end, false)
```

3. Para mostrar um nome adequado em vez de `NULL` ou `CARNOTFOUND`, adicione uma entrada de texto no client: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, em que a chave é o `<gameName>` do `vehicles.meta`.

## Solução de problemas

| Problema | Solução |
|---|---|
| "Model not found" / nada aparece | Pasta não iniciada, arquivos fora de `stream/`, nome de modelo errado, ou um modelo do jogo que exige uma [build](../basics/sv-enforcegamebuild.md) mais alta. |
| Veículo invisível ou texturas ausentes | Texturas grandes demais: veja [Streaming e limites de assets](streaming.md). |
| Dirige como outro carro | O `handlingName` em `vehicles.meta` não corresponde a um `handlingName` em `handling.meta`, ou dois resources definem o mesmo nome de handling. |
| O nome aparece como `NULL` | Adicione a entrada de texto (passo 4.3). |
| Crash do jogo quando o carro aparece | Modelo ou arquivo meta quebrado; remova os resources um a um para encontrá-lo e confira se os IDs de kit em `carcols.meta` são únicos. |
| Dois pacotes brigam pelo mesmo carro | Dois resources colocam em streaming o mesmo nome de arquivo: mantenha um. |

## Próximos passos

- [Streaming e limites de assets](streaming.md).

<small>Fontes: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Consultado em 2026-12-13.</small>
