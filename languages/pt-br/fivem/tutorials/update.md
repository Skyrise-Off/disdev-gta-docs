---
title: "Atualizar o servidor"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 11
permalink: "/pt-br/fivem/tutorials/update.html"
description: "Manter um servidor atualizado envolve três coisas: o programa do servidor (artifacts, com o txAdmin dentro), seus resources e a build do jogo que os…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Atualizar o servidor

Manter um servidor atualizado envolve três coisas: o programa do servidor (artifacts, com o txAdmin dentro), seus resources e a build do jogo que os jogadores carregam.

## Por que isso importa

- A Cfx dá suporte a um artifact **recommended** até seis semanas depois do próximo, e a um **latest** até duas semanas depois do próximo.
- Servidores desatualizados mostram aos jogadores um aviso de fim de suporte (cinza) ou de fim de vida (vermelho). Artifacts sem suporte com mais de três meses não podem mais ser acessados pela lista de servidores.

## 1. Atualize os artifacts (e o txAdmin)

O txAdmin vem dentro do FXServer: atualizar os artifacts atualiza o txAdmin também.

1. Avise sobre um restart e pare o servidor (txAdmin → *Stop*).
2. Faça um **backup** da pasta de artifacts (`server/`), do seu `txData/` e do seu banco de dados.
3. Baixe a nova build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) ou [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Apague o **conteúdo** de `server/` e extraia a nova build nela. No Linux: `rm -rf alpine run.sh` nessa pasta e depois `tar xf fx.tar.xz`.
5. Inicie o servidor como antes e confira o console e a versão mostrada pelo txAdmin.

{: .warning }
**Atenção:** Substitua apenas a pasta de artifacts. Seus resources, o `server.cfg` e os dados do txAdmin ficam em `txData/` (ou na sua pasta de dados do servidor) e não devem ser apagados.

{: .tip }
**Dica:** Teste um novo artifact primeiro em uma cópia de teste, principalmente um *Latest Optional*. Se algo quebrar, devolva o backup de `server/`: voltar é só trocar pastas.

## 2. Atualize seus resources

1. Leia o changelog ou as notas de versão de cada resource antes de atualizar: procure **mudanças incompatíveis**, novas dependências e migrações de SQL.
2. Mantenha suas próprias alterações fora dos arquivos originais quando puder (arquivos de configuração, arquivos `editable`), para que uma atualização não as sobrescreva.
3. Substitua a pasta pela nova release, mantenha sua configuração e execute a migração de SQL, se houver.
4. Atualize o núcleo primeiro, nesta ordem: oxmysql → ox_lib → framework → ox_inventory/ox_target → o resto.
5. Reinicie o servidor e leia o console.

{: .note }
**Nota:** Resources instalados com Git podem ser atualizados com `git pull` na pasta deles; confira antes se há conflitos com suas edições locais.

## 3. Escolha a build do jogo

A build do jogo decide quais conteúdos de DLC (veículos, roupas, interiores) existem no seu servidor. Ela é lida apenas na inicialização:

```cfg
sv_enforceGameBuild 3889
```

1. Confira se seus resources suportam a build desejada (mapas e pacotes de roupas costumam indicar um mínimo).
2. Mude a linha, reinicie o servidor inteiro e conecte-se uma vez: os jogadores trocam de build automaticamente.
3. Depois de uma mudança de build, confira as roupas add-on e tudo o que guarda índices de roupas.

Todas as builds, aliases e o que cada uma acrescenta: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Solução de problemas

| Problema | Solução |
|---|---|
| O servidor não inicia depois de uma atualização | Restaure a pasta `server/` anterior e depois atualize o resource que falha (muitas vezes um antigo que usa um recurso removido). |
| O txAdmin pede para configurar de novo | Você apagou o `txData/` ou mudou seu local: restaure-o ou inicie com o mesmo `txDataPath`. |
| Erros de SQL depois de atualizar um resource | Uma migração não foi executada: aplique a atualização de SQL do resource. |
| Os novos veículos de DLC não aparecem | A build do jogo está baixa demais: aumente `sv_enforceGameBuild`. |
| Os jogadores veem um aviso de fim de vida | Os artifacts estão antigos demais: atualize-os (passo 1). |

<small>Fontes: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Consultado em 2026-12-13.</small>
