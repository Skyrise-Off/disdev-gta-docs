---
title: "Préparer la base de données"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 3
permalink: "/fr/fivem/tutorials/database.html"
description: "La plupart des frameworks et des scripts enregistrent joueurs, argent et objets dans une base compatible MySQL, jointe par la ressource oxmysql. MariaDB est…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Préparer la base de données

La plupart des frameworks et des scripts enregistrent joueurs, argent et objets dans une base compatible MySQL, jointe par la ressource **oxmysql**. MariaDB est le choix habituel.

## Ce qu'il vous faut

- Un serveur qui tourne ([Windows](install-windows.md) ou [Linux](install-linux.md)).
- Sous Windows, [HeidiSQL](https://www.heidisql.com/) pour regarder les données (l'installeur de MariaDB peut aussi l'installer).

{: .note }
**À savoir :** Qbox demande MariaDB (10.9 ou plus récent au moment de l'écriture) ; MySQL et XAMPP n'y sont pas pris en charge. oxmysql recommande aussi MariaDB : beaucoup de ressources ont été écrites pour MySQL 5.7 et peuvent échouer sous MySQL 8.

## 1. Installer MariaDB

**Windows**

1. Téléchargez l'installeur MariaDB (`.msi`, une version LTS actuelle) sur [mariadb.org](https://mariadb.org/download/).
2. Lancez-le, gardez les réglages par défaut et choisissez un mot de passe solide pour l'utilisateur `root` quand il le demande.
3. Gardez *Install as service* coché pour que la base démarre avec Windows. Le port par défaut est **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Répondez aux questions : mot de passe root (ou authentification par socket), suppression des utilisateurs anonymes, pas de connexion root à distance, suppression de la base de test.

## 2. Créer la base et son utilisateur

Donnez au serveur son propre utilisateur, qui n'accède qu'à sa propre base. Ouvrez une console SQL (`sudo mariadb` sous Linux, ou l'onglet requête de HeidiSQL connecté en `root`) et lancez :

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'changez-ce-mot-de-passe';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Astuce :** ESX liste `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` et `ALTER` comme droits nécessaires. Tout donner sur `fivem.*` seulement est plus simple et tient quand même l'utilisateur loin des autres bases.

Avec HeidiSQL : clic droit sur la session → *Create new* → *Database* ; puis *Tools* → *User manager* → *Add*, un nom et un mot de passe, *Add object* → votre base, cochez les droits, *Save*.

## 3. Brancher oxmysql

1. Mettez `oxmysql` dans vos ressources (les recettes txAdmin l'incluent déjà).
2. Dans `server.cfg`, réglez la chaîne de connexion **avant** toute ressource qui utilise la base, puis démarrez oxmysql en premier :

```cfg
set mysql_connection_string "mysql://fivem:changez-ce-mot-de-passe@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

L'autre forme acceptée :

```cfg
set mysql_connection_string "user=fivem;password=changez-ce-mot-de-passe;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Attention :** Toujours `set`, jamais `setr` ni `sets` : ils enverraient votre mot de passe à chaque joueur ou le publieraient. Évitez `; , / ? : @ & = + $ #` dans le mot de passe, ou prenez la deuxième forme si besoin.

Aides facultatives :

```cfg
set mysql_slow_query_warning 150    # avertit des requêtes lentes
set mysql_debug true                # affiche chaque requête (développement seulement)
```

## 4. Importer le SQL d'une ressource

Beaucoup de ressources fournissent un fichier `.sql`. Dans HeidiSQL : sélectionnez la base `fivem`, *File* → *Run SQL file*. Sous Linux :

```bash
mariadb -u fivem -p fivem < /chemin/vers/la/ressource/install.sql
```

## Dépannage

| Problème | Solution |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB ne tourne pas, ou écoute sur un autre port. Démarrez le service, vérifiez le port. |
| `Access denied for user` | Mauvais utilisateur ou mot de passe, ou utilisateur créé pour un autre hôte. Recréez-le pour `localhost`. |
| `Unknown database` | Le nom dans la chaîne de connexion ne correspond pas à la base. |
| Erreurs avec les caractères spéciaux dans les noms | La base n'est pas en `utf8mb4` : recréez-la avec la ligne ci-dessus. |
| `Table ... doesn't exist` | Le SQL du framework ou de la ressource n'a pas été importé. |

## Ensuite

- [Installer un framework](framework.md).

<small>Sources: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Consulté le 2026-12-13.</small>
