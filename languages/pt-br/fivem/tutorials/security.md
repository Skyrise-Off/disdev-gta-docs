---
title: "Segurança básica"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 12
permalink: "/pt-br/fivem/tutorials/security.html"
description: "Algumas configurações e hábitos barram a maioria dos ataques a um servidor FiveM novo. Faça-os antes de abrir o servidor ao público."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Segurança básica

Algumas configurações e hábitos barram a maioria dos ataques a um servidor FiveM novo. Faça-os antes de abrir o servidor ao público.

## 1. Mantenha os segredos em segredo

- Sua **license key**, a senha do banco de dados e qualquer chave de API ficam em um arquivo separado que você nunca compartilha, por exemplo `secrets.cfg`, carregado a partir do `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Use `set` para valores privados. `setr` envia um valor a todos os clients e `sets` o publica na lista de servidores.

## 2. Console remoto desligado

O RCON (console remoto via UDP) fica desligado enquanto `rcon_password` não estiver definido. Gerencie o servidor pelo txAdmin.

{: .warning }
**Atenção:** Se você realmente precisa de RCON, use uma senha longa e aleatória e nunca a reutilize. Quem a tiver controla o servidor.

## 3. Recuse o Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) é o padrão: mantenha-o. Permitir o Script Hook V deixa os jogadores rodarem menus de mod locais no seu servidor.

## 4. Identificadores da Steam (opcional)

`steam_webApiKey` não funciona mais (desde 04/11/2026). Se suas regras ou scripts dependem de identificadores `steam:`, exija uma conta Steam vinculada:

```cfg
set sv_enforceSteamAuth true
```

Caso contrário, prefira os identificadores `license:` ou `fivem:`, que todo jogador tem.

## 5. Permissões com ACE

O controle de acesso nativo do FiveM concede direitos (**ACEs**) a **principals** (grupos ou jogadores). Dê direitos de admin a identificadores, nunca a nomes:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Dica:** Os frameworks mapeiam seus próprios grupos para ACE (`group.admin`, `qbcore.god`…): siga o guia do seu framework. O txAdmin tem suas próprias contas de admin e permissões, separadas do ACE do jogo.

## 6. Oculte os IPs dos jogadores

```cfg
set sv_endpointPrivacy true
```

Os endereços IP dos jogadores ficam então ocultos nos relatórios públicos do servidor.

## 7. Nunca rode scripts vazados

Resources vazados, "nulled" ou crackeados são uma forma comum de plantar **backdoors**: código escondido que dá direitos de admin a um desconhecido, executa comandos, rouba seu banco de dados ou sua license key, ou chama um servidor remoto. Eles também violam os termos da Cfx e os direitos do autor.

- Baixe resources apenas do próprio autor (releases do GitHub, a loja do autor, Cfx Portal para assets com escrow).
- Antes de instalar um script gratuito de origem desconhecida, procure nele por `PerformHttpRequest`, `load(`, `assert(load`, strings longas codificadas e código ofuscado.
- Resources pagos protegidos com Asset Escrow são entregues à sua conta Cfx: você nunca precisa de uma "cópia grátis".

## 8. Verificações no server nos seus próprios scripts

O client pode ser modificado: nunca confie no que ele envia. O server deve verificar permissões, distâncias, quantias e cooldowns de todo evento que dá dinheiro ou itens. Ative `setr sv_stateBagStrictMode true` quando seus resources escrevem state bags apenas a partir do server (veja [State bags](../basics/state-bags.md)).

## Checklist

| Item | Concluído quando |
|---|---|
| License key e senhas | em `secrets.cfg`, não compartilhado |
| RCON | `rcon_password` não definido |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE em identificadores, contas do txAdmin com senhas fortes |
| Porta 40120 do txAdmin | fechada para a internet ou limitada ao seu IP |
| Recursos | apenas de seus autores, mantidos atualizados ([Atualizar o servidor](update.md)) |

<small>Fontes: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultado em 2026-12-13.</small>
