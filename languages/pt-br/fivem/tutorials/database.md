---
title: "Preparar o banco de dados"
parent: "Tutoriais"
grand_parent: "FiveM"
nav_order: 3
permalink: "/pt-br/fivem/tutorials/database.html"
description: "A maioria dos frameworks e scripts guarda jogadores, dinheiro e itens em um banco de dados compatível com MySQL, acessado pelo resource oxmysql. O MariaDB é…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Preparar o banco de dados

A maioria dos frameworks e scripts guarda jogadores, dinheiro e itens em um banco de dados compatível com MySQL, acessado pelo resource **oxmysql**. O MariaDB é a escolha habitual.

## O que você precisa

- Um servidor em execução ([Windows](install-windows.md) ou [Linux](install-linux.md)).
- No Windows, o [HeidiSQL](https://www.heidisql.com/) para ver os dados (o instalador do MariaDB também pode instalá-lo).

{: .note }
**Nota:** O Qbox pede MariaDB (10.9 ou superior no momento em que escrevemos); MySQL e XAMPP não são suportados nele. O oxmysql também recomenda MariaDB: muitos resources foram escritos para o MySQL 5.7 e podem falhar no MySQL 8.

## 1. Instale o MariaDB

**Windows**

1. Baixe o instalador do MariaDB (`.msi`, uma versão LTS atual) em [mariadb.org](https://mariadb.org/download/).
2. Execute-o, mantenha os padrões e defina uma senha forte para o usuário `root` quando solicitado.
3. Mantenha *Install as service* marcado para que o banco inicie com o Windows. A porta padrão é a **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Responda às perguntas: defina uma senha de root (ou mantenha a autenticação por socket), remova usuários anônimos, proíba o login remoto do root e remova o banco de testes.

## 2. Crie o banco de dados e seu usuário

Dê ao servidor um usuário próprio que só alcance o próprio banco de dados. Abra um console SQL (`sudo mariadb` no Linux, ou a aba de consultas do HeidiSQL logado como `root`) e execute:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Dica:** O ESX lista `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` e `ALTER` como os direitos de que precisa. Conceder tudo apenas em `fivem.*` é mais simples e ainda mantém o usuário longe de outros bancos de dados.

Com o HeidiSQL: clique com o botão direito na sessão → *Create new* → *Database*; depois *Tools* → *User manager* → *Add*, informe um nome e uma senha, *Add object* → seu banco de dados, marque os direitos e *Save*.

## 3. Conecte o oxmysql

1. Coloque o `oxmysql` nos seus resources (as recipes do txAdmin já o incluem).
2. No `server.cfg`, defina a connection string **antes** de qualquer resource que use o banco e inicie o oxmysql primeiro:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

A outra forma aceita:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Atenção:** Use sempre `set`, nunca `setr` nem `sets`: eles enviariam sua senha a todos os jogadores ou a publicariam. Evite `; , / ? : @ & = + $ #` na senha, ou use a segunda forma se for necessário.

Auxiliares opcionais:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Importe o SQL de um resource

Muitos resources trazem um arquivo `.sql`. No HeidiSQL: selecione o banco `fivem`, *File* → *Run SQL file*. No Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Solução de problemas

| Problema | Solução |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | O MariaDB não está rodando ou escuta em outra porta. Inicie o serviço e confira a porta. |
| `Access denied for user` | Usuário ou senha errados, ou o usuário foi criado para outro host. Recrie-o para `localhost`. |
| `Unknown database` | O nome na connection string não corresponde ao banco de dados. |
| Erros com caracteres especiais em nomes | O banco não é `utf8mb4`: recrie-o com a linha acima. |
| `Table ... doesn't exist` | O SQL do framework ou do resource não foi importado. |

## Próximos passos

- [Instalar um framework](framework.md).

<small>Fontes: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Consultado em 2026-12-13.</small>
