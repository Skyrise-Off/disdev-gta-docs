---
title: "Instalar um framework"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 4
permalink: "/pt-br/fivem/tutorials/framework.html"
description: "Um framework dá ao seu servidor personagens, empregos, dinheiro e itens. Escolha um por servidor: ESX Legacy, QBCore ou Qbox (comparados em Comparação de…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar um framework

Um framework dá ao seu servidor personagens, empregos, dinheiro e itens. Escolha **um** por servidor: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) ou [Qbox](../frameworks/qbox.md) (comparados em [Comparação de frameworks](../frameworks/comparison.md)). O jeito mais rápido e seguro é uma recipe do txAdmin.

## Antes de começar

- Um servidor com txAdmin ([Windows](install-windows.md) ou [Linux](install-linux.md)).
- Um banco de dados MariaDB e um usuário ([Configurar o banco de dados](database.md)).
- Sua license key do [Cfx Portal](https://portal.cfx.re/).

## 1. Com uma recipe do txAdmin (recomendado)

1. Inicie um novo perfil de servidor no txAdmin (primeira inicialização ou *Settings* → *Master Actions* → reset, em uma instalação nova).
2. Escolha **Popular Recipes** e o framework: *ESX Legacy*, *QBCore Framework* ou *QBox Framework*.
3. Mantenha a pasta de dados sugerida e abra o **Recipe Deployer**.
4. Cole a license key. Abra as opções do banco de dados: host `localhost`, porta `3306`, seu usuário do banco, senha e nome do banco.
5. Clique em **Run Recipe**. A recipe baixa os resources, importa o SQL e escreve o `server.cfg`.
6. Leia o `server.cfg` gerado, guarde uma cópia e depois clique em **Save & Run Server**.
7. No QBCore, deixe a primeira inicialização terminar: ela instala pacotes Node (yarn) uma vez.

{: .tip }
**Dica:** Uma recipe entrega um conjunto coerente de versões que iniciam na ordem certa. Refazer a mesma coisa à mão é a principal fonte de dúvidas do tipo "não inicia".

## 2. À mão

Baixe as releases mais recentes no GitHub (não pelo botão verde *Code* quando existe uma release), coloque-as em `resources/`, importe os arquivos SQL e inicie-os nesta ordem.

**ESX Legacy** (importe `es_extended.sql` e depois o SQL de cada addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importe `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync e versões recentes de ox_lib e ox_inventory são obrigatórios):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Atenção:** O framework deve iniciar antes de todo resource que o usa, e o oxmysql antes do framework. Um resource iniciado cedo demais falha com erros como `attempt to index a nil value (global 'ESX')`.

## 3. Os resources ox

A maioria dos scripts modernos depende dos resources Overextended, seja qual for o framework (detalhes em [Resources](../resources.md) e [Bibliotecas](../libraries.md)):

| Resource | O que faz | Observação |
|---|---|---|
| `ox_lib` | Biblioteca compartilhada de UI e utilitários (menus, notificações, callbacks, zonas) | Carregue-a em um manifest com `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Acesso ao banco de dados | Inicia primeiro, precisa de `mysql_connection_string` |
| `ox_inventory` | Inventário por slots, itens, lojas, stashes | Itens em `ox_inventory/data/items.lua`; inicia logo depois do framework |
| `ox_target` | Interação por mira ("terceiro olho") | Inicia antes dos scripts que adicionam alvos |

## 4. Confira

1. Observe o console durante a inicialização: cada linha de resource deve terminar sem erros em vermelho.
2. Conecte-se, crie um personagem e abra o inventário.
3. Dê a si mesmo direitos de admin com ACE (veja [Segurança básica](security.md)).

## Solução de problemas

| Problema | Solução |
|---|---|
| A recipe falha ao baixar | Limite de requisições do GitHub ou problema de rede: execute-a de novo um pouco depois. |
| `Table 'fivem.users' doesn't exist` (ESX) ou `players` (QBCore) | O SQL do framework não foi importado no banco de dados certo. |
| O Qbox se recusa a iniciar | OneSync desligado, `inventory:framework` não definido, ou ox_lib/ox_inventory antigos demais. |
| Inventário vazio ou itens ausentes | O ox_inventory iniciou antes do framework, ou o item não está definido em `items.lua`. |
| Tela preta na criação de personagem | Um resource de skin ou multicharacter de outro framework está misturado: use o conjunto da recipe. |

## Próximos passos

- [Instalar um resource](resource.md).

<small>Fontes: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Consultado em 2026-12-13.</small>
