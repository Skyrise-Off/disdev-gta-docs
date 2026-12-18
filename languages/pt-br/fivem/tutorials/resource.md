---
title: "Instalar um recurso"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 5
permalink: "/pt-br/fivem/tutorials/resource.html"
description: "Um resource é uma pasta com um fxmanifest.lua (veja Estrutura de um resource). Instalar um significa: colocar a pasta no lugar certo, iniciá-lo depois do…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar um recurso

Um resource é uma pasta com um `fxmanifest.lua` (veja [Estrutura de um resource](../basics/resource-structure.md)). Instalar um significa: colocar a pasta no lugar certo, iniciá-lo depois do que ele precisa e ler o console.

## 1. Coloque a pasta no lugar

1. Baixe o resource. Pegue o zip de uma **release** quando o autor publicar um: o código-fonte do repositório pode precisar de build (NUI) ou ser mais novo que a documentação.
2. Extraia-o. A pasta que contém o `fxmanifest.lua` é o resource; o nome dela é o nome do resource.
3. Renomeie a pasta se necessário: `mything-main` deve virar `mything` quando o README ou outros resources se referem a `mything`.
4. Mova-a para `resources/`, opcionalmente dentro de uma pasta de categoria entre colchetes:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Atenção:** Não aninhe a pasta duas vezes (`resources/mything/mything/fxmanifest.lua`): o servidor então não enxerga nenhum manifest e o resource não existe.

## 2. Leia as dependências

Abra o `fxmanifest.lua` e o README. Procure:

- `dependencies { ... }` ou `dependency '...'`: resources que devem rodar antes (`ox_lib`, `oxmysql`, um framework);
- `'@ox_lib/init.lua'` ou `'@oxmysql/lib/MySQL.lua'` nas listas de scripts: é a mesma coisa;
- um arquivo `.sql` para importar ([Configurar o banco de dados](database.md), passo 4);
- itens a adicionar ao seu inventário, um `config.lua` para preencher.

## 3. Adicione-o ao server.cfg

Adicione uma linha `ensure` **depois** das dependências dele:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` inicia todos os resources de uma pasta de categoria, em ordem alfabética. Cite um a um os resources que dependem uns dos outros quando a ordem importar.

## 4. Inicie-o sem reiniciar tudo

No console do servidor ou no *Live Console* do txAdmin:

```cfg
refresh
ensure mything
```

`refresh` faz o servidor ler manifests novos ou alterados; `ensure` inicia o resource ou o reinicia se já estiver rodando (`restart mything` faz o mesmo para um que já roda, `stop mything` o para).

{: .tip }
**Dica:** Alterar o `fxmanifest.lua`, adicionar arquivos ou assets de streaming exige `refresh` e depois um restart do resource. Os jogadores podem precisar se reconectar para ver novos modelos em streaming.

## 5. Leia os erros

- **Console do servidor** (ou txAdmin): erros dos scripts de server, erros de SQL, dependências ausentes.
- **Console do client**: pressione **F8** no jogo para ver erros de scripts de client e da NUI.
- Os erros citam o arquivo e a linha: `@mything/client/main.lua:42: attempt to index a nil value`.

## Solução de problemas

| Mensagem do console | Significado | Solução |
|---|---|---|
| `Couldn't find resource mything` | Nenhuma pasta com um `fxmanifest.lua` com esse nome | Confira o nome da pasta e o aninhamento e depois use `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Uma dependência está ausente ou não iniciada | Instale-a e use `ensure` nela antes. |
| `attempt to index a nil value (global 'ESX')` (ou `QBCore`, `lib`) | O framework ou o ox_lib carregou depois do resource, ou não está declarado no manifest dele | Corrija a ordem de início; confira se o resource foi feito para o seu framework. |
| `No such export ... in resource ...` | Nome ou versão do resource errados | Instale a versão que o README pede. |
| `Table ... doesn't exist` | O SQL não foi importado | Importe o `.sql` do resource. |
| A NUI fica em branco | Arquivos da NUI não compilados ou ausentes de `files` | Use o zip da release, não o código-fonte bruto. |

## Próximos passos

- [Adicionar veículos](vehicles.md), [mapas](maps.md) ou [roupas](clothing.md).

<small>Fontes: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Consultado em 2026-12-13.</small>
