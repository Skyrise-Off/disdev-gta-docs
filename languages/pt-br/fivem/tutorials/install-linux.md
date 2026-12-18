---
title: "Instalar um servidor no Linux"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 2
permalink: "/pt-br/fivem/tutorials/install-linux.html"
description: "Rode o FXServer em uma máquina Debian ou Ubuntu (VPS ou servidor dedicado), mantenha-o rodando em segundo plano e gerencie-o com o txAdmin."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar um servidor no Linux

Rode o FXServer em uma máquina Debian ou Ubuntu (VPS ou servidor dedicado), mantenha-o rodando em segundo plano e gerencie-o com o txAdmin.

{: .note }
**Nota:** A Cfx oferece o servidor Linux como uma porta de cortesia: os problemas têm mais chance de serem corrigidos no Windows. Muitas hospedagens rodam Linux sem problemas.

## O que você precisa

- Debian 12 ou Ubuntu 22.04/24.04 (64 bits), com `sudo`.
- Uma license key do [Cfx Portal](https://portal.cfx.re/).
- Uma conexão SSH com a máquina.

## 1. Instale as dependências e um usuário

Nunca rode o servidor como `root`. Crie um usuário para ele:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Baixe e extraia os artifacts

1. Abra a [página de artifacts do Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) e copie o link de **Latest Recommended** (`fx.tar.xz`).
2. Baixe e extraia em uma pasta própria:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Agora você tem `run.sh` e uma pasta `alpine/`.

{: .note }
**Nota:** No FiveM for GTAV Enhanced, o arquivo se chama `cfx-server-linux_x64`.

## 3. Primeira inicialização com o txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Sem `+exec`, o servidor inicia o txAdmin. O console mostra um endereço na porta **40120** e um PIN: abra `http://YOUR-IP:40120` em um navegador e siga os mesmos passos do Windows (vincular sua conta Cfx, senha, recipe, license key). Veja [Instalar um servidor no Windows](install-windows.md), passo 3.

## 4. Mantenha-o rodando

Escolha uma das duas formas.

**screen (rápido):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (inicia com a máquina, reinicia em caso de falha):** como usuário administrador, crie `/etc/systemd/system/fivem.service`:

```ini
[Unit]
Description=FiveM server (txAdmin)
After=network-online.target mariadb.service
Wants=network-online.target

[Service]
Type=simple
User=fivem
WorkingDirectory=/home/fivem/FXServer/server
ExecStart=/bin/bash /home/fivem/FXServer/server/run.sh
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Depois:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Dica:** Com o systemd você perde o console interativo; use a página *Live Console* do txAdmin.

## 5. Abra as portas

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Atenção:** A porta 40120 (txAdmin) fica acessível por padrão. Permita-a apenas a partir do seu próprio IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) ou use um túnel SSH (`ssh -L 40120:localhost:40120 user@server`).

## Solução de problemas

| Problema | Solução |
|---|---|
| `tar: xz: Cannot exec` | Instale `xz-utils`. |
| `Permission denied` em `run.sh` | Execute com `bash run.sh` ou `chmod +x run.sh`. |
| A página do txAdmin não abre | Porta 40120 bloqueada pelo ufw ou pelo painel de firewall da hospedagem. |
| O servidor para quando você fecha o SSH | Inicie-o no `screen` ou como serviço systemd. |
| Conexão com o banco de dados recusada | MariaDB não instalado ou não iniciado: veja [Configurar o banco de dados](database.md). |

## Próximos passos

- [Configurar o banco de dados](database.md) e [instalar um framework](framework.md).
- [Segurança básica](security.md).

<small>Fontes: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Consultado em 2026-12-13.</small>
