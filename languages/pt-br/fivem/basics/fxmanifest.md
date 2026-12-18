---
title: "fxmanifest.lua"
parent: "Noções básicas de FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/pt-br/fivem/basics/fxmanifest.html"
description: "Documentação para desenvolvedores de scripts de FiveM e mods de GTA sobre os jogos GTA, começando pelo GTA V (fatos e links; sem afiliação com a Rockstar Games)."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Campo | Significado |
|---|---|
| `fx_version` | Versão do manifest: `cerulean` (atual; NUI em contexto seguro, callbacks de NUI via `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) ou `common` (somente APIs do CitizenFX). |
| `author / description / version` | Metadados livres; qualquer outra chave pode ser adicionada da mesma forma. |
| `client_script(s)` | Arquivos executados no client. A extensão define o runtime: `.lua`, `.js`, `.net.dll`. Globs funcionam (`client/*.lua`). |
| `server_script(s)` | Arquivos executados no server. |
| `shared_script(s)` | Arquivos executados nos dois lados (config, locales, `@ox_lib/init.lua`). |
| `file(s)` | Arquivos enviados aos clients sem serem executados: arquivos de NUI, JSON, arquivos de dados. |
| `ui_page` | Página HTML da NUI (o arquivo também precisa estar em `files`). |
| `dependency / dependencies` | Resources que devem iniciar antes e restrições: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Este resource substitui outro (por exemplo `provide 'mysql-async'`). |
| `data_file` | Arquivo de dados do jogo de um tipo específico: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Marca um resource de mapa (`this_is_a_map 'yes'`). |
| `loadscreen` | Tela de carregamento em HTML; `loadscreen_manual_shutdown 'yes'` a mantém até o script fechá-la. |
| `escrow_ignore` | Arquivos que continuam legíveis quando o resource passa pelo Asset Escrow. |
| `server_only` | Os clients não baixam nada deste resource. |
| `node_version` | Versão do Node.js do JS de server: `16` por padrão, `22` disponível. |
| `lua54` | Obsoleto: todo script Lua agora roda em Lua 5.4. |

## Exemplo

```lua
fx_version 'cerulean'
game 'gta5'

author 'You'
description 'Example resource'
version '1.0.0'

shared_scripts { '@ox_lib/init.lua', 'config.lua' }
client_scripts { 'client/*.lua' }
server_scripts { '@oxmysql/lib/MySQL.lua', 'server/*.lua' }

ui_page 'web/index.html'
files { 'web/index.html', 'web/assets/*' }

dependencies { 'ox_lib', 'oxmysql', '/onesync' }
```

<small>Fontes: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Consultado em 2026-12-13.</small>
