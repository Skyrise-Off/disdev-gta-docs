---
title: "Instalar um servidor no Windows"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 1
permalink: "/pt-br/fivem/tutorials/install-windows.html"
description: "Rode um servidor FiveM (FXServer) em um PC ou servidor Windows, com o painel web txAdmin que vem junto. Cerca de 15 minutos."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar um servidor no Windows

Rode um servidor FiveM (FXServer) em um PC ou servidor Windows, com o painel web txAdmin que vem junto. Cerca de 15 minutos.

## O que você precisa

- Windows 10 ou 11 (64 bits), ou Windows Server.
- Uma conta Cfx gratuita e uma **license key** do [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) ou outra ferramenta que abra arquivos `.7z`.
- Para um servidor aberto a outras pessoas: um IP público fixo ou um roteador que você consiga configurar (redirecionamento de portas).

{: .warning }
**Atenção:** Sua license key funciona como uma senha. Nunca a publique em uma captura de tela, em um canal do Discord ou em um repositório Git público. Se ela vazar, gere outra no Cfx Portal.

## 1. Baixe os arquivos do servidor (artifacts)

1. Abra a [página de artifacts do Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (também linkada na página *Server Download* da Cfx).
2. Escolha **Latest Recommended**. *Latest Optional* é mais nova, mas menos testada: deixe-a para um servidor de testes.
3. Baixe `server.7z`.

{: .note }
**Nota:** Para um servidor FiveM for GTAV Enhanced, o arquivo se chama `cfx-server_win_x64`, o programa é `cfx-server.exe` e o [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) precisa estar instalado antes.

## 2. Organize as pastas

Mantenha o programa e os dados do servidor separados, para que uma atualização nunca mexa nos seus arquivos:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Crie `C:\FXServer\server`.
2. Extraia o conteúdo de `server.7z` nela. `FXServer.exe` deve ficar diretamente dentro de `server\`.

{: .tip }
**Dica:** Evite caminhos com espaços ou acentos e não coloque o servidor em `Program Files`, no OneDrive ou na Área de Trabalho: permissões e sincronização de arquivos causam erros estranhos.

## 3. Primeira inicialização com o txAdmin

1. Dê um clique duplo em `FXServer.exe`. Um console abre e mostra um endereço do txAdmin (porta **40120**) e um PIN de 4 dígitos.
2. O navegador abre o txAdmin. Confira o PIN e clique em **Link Account**, depois entre com sua conta Cfx e autorize o acesso.
3. Escolha uma senha para a conta de administrador do txAdmin.
4. Dê um nome ao seu servidor.
5. Escolha um deployment: **Popular Recipes** → *CFX Default FiveM* para um servidor vazio, ou uma recipe de framework (ESX Legacy, QBCore, Qbox: veja [Instalar um framework](framework.md)). Recipes de framework precisam de um banco de dados: faça antes [Configurar o banco de dados](database.md).
6. Mantenha a pasta de dados sugerida, vá ao **Recipe Deployer** e clique em **Next**.
7. Cole sua license key e clique em **Run Recipe**.
8. Confira o `server.cfg` gerado e depois clique em **Save & Run Server**.

Da próxima vez, inicie o servidor de novo com `FXServer.exe` (ou o `.bat` que alguns guias criam) e gerencie-o em `http://localhost:40120`.

## 4. Abra as portas

O FiveM usa a **30120** em **TCP e UDP**. Em um PowerShell de administrador:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Em casa, redirecione também a 30120 TCP e UDP do seu roteador para este PC.

{: .warning }
**Atenção:** Não abra a porta 40120 (txAdmin) para a internet, a menos que precise de acesso remoto; se abrir, use uma senha longa e única.

## 5. Conecte-se

1. Abra o FiveM, pressione **F8** e digite `connect localhost:30120` (ou seu IP público, a partir de outra rede).
2. O servidor também aparece na lista de servidores quando é público e sua license key é válida.

## Solução de problemas

| Problema | Solução |
|---|---|
| "No license key was specified" | Adicione `sv_licenseKey "..."` ao `server.cfg` (o txAdmin faz isso pela recipe) e confira se o servidor inicia com `+exec server.cfg` quando você o executa sem o txAdmin. |
| No resources found, "Failed to start resource" | O servidor não foi iniciado a partir da pasta que contém `resources/`: inicie-o pelo txAdmin ou use `cd` para a pasta de dados do servidor antes. |
| Amigos não conseguem se conectar, você consegue | Faltam regras de firewall ou redirecionamento no roteador para a 30120 TCP **e** UDP. |
| Inicialização muito lenta no Windows | Veja o FAQ de problemas de servidor da Cfx (um antivírus analisando a pasta do servidor é uma causa frequente: adicione uma exclusão). |
| Os jogadores veem um aviso de "end of support" ou "end of life" | Seus artifacts estão desatualizados: [atualize o servidor](update.md). |

## Próximos passos

- [Configurar o banco de dados](database.md) e depois [instalar um framework](framework.md).
- Leia [Segurança básica](security.md) antes de abrir o servidor aos jogadores.

<small>Fontes: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Consultado em 2026-12-13.</small>
