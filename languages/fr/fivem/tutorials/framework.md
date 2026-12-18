---
title: "Installer un framework"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 4
permalink: "/fr/fivem/tutorials/framework.html"
description: "Un framework donne au serveur des personnages, des métiers, de l'argent et des objets. Choisissez-en un par serveur : ESX Legacy, QBCore ou Qbox (comparés…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer un framework

Un framework donne au serveur des personnages, des métiers, de l'argent et des objets. Choisissez-en **un** par serveur : [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) ou [Qbox](../frameworks/qbox.md) (comparés dans [Comparaison des frameworks](../frameworks/comparison.md)). Le plus rapide et le plus sûr : une recette txAdmin.

## Avant de commencer

- Un serveur avec txAdmin ([Windows](install-windows.md) ou [Linux](install-linux.md)).
- Une base MariaDB et son utilisateur ([Préparer la base de données](database.md)).
- Votre clé de licence du [Cfx Portal](https://portal.cfx.re/).

## 1. Avec une recette txAdmin (recommandé)

1. Créez un nouveau profil de serveur dans txAdmin (premier démarrage, ou *Settings* → *Master Actions* → reset sur une installation neuve).
2. Choisissez **Popular Recipes** puis le framework : *ESX Legacy*, *QBCore Framework* ou *QBox Framework*.
3. Gardez le dossier de données proposé et ouvrez le **Recipe Deployer**.
4. Collez la clé de licence. Ouvrez les options de base de données : hôte `localhost`, port `3306`, votre utilisateur, mot de passe et nom de base.
5. Cliquez sur **Run Recipe**. La recette télécharge les ressources, importe le SQL et écrit `server.cfg`.
6. Relisez le `server.cfg` généré, gardez-en une copie, puis **Save & Run Server**.
7. Sous QBCore, laissez finir le premier démarrage : il installe une fois les paquets Node (yarn).

{: .tip }
**Astuce :** Une recette donne un ensemble de versions cohérent qui démarre dans le bon ordre. Refaire la même chose à la main est la première source de questions « ça ne démarre pas ».

## 2. À la main

Téléchargez les dernières publications (releases) sur GitHub (pas le bouton vert *Code* quand une release existe), mettez-les dans `resources/`, importez les fichiers SQL, puis démarrez-les dans cet ordre.

**ESX Legacy** (importez `es_extended.sql`, puis le SQL de chaque addon) :

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# puis le dossier [esx_addons] et vos autres ressources
```

**QBCore** (importez `qbcore.sql`) :

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync et des ox_lib et ox_inventory récents sont obligatoires) :

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Attention :** Le framework doit démarrer avant toute ressource qui l'utilise, et oxmysql avant le framework. Une ressource démarrée trop tôt échoue avec des erreurs comme `attempt to index a nil value (global 'ESX')`.

## 3. Les ressources ox

La plupart des scripts modernes s'appuient sur les ressources d'Overextended, quel que soit le framework (détails dans [Ressources](../resources.md) et [Bibliothèques](../libraries.md)) :

| Ressource | Rôle | À savoir |
|---|---|---|
| `ox_lib` | Bibliothèque d'interface et d'utilitaires (menus, notifications, callbacks, zones) | Se charge dans un manifeste avec `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Accès à la base | Démarre en premier, demande `mysql_connection_string` |
| `ox_inventory` | Inventaire à cases, objets, boutiques, coffres | Objets dans `ox_inventory/data/items.lua` ; démarre juste après le framework |
| `ox_target` | Ciblage d'interaction « troisième œil » | Démarre avant les scripts qui ajoutent des cibles |

## 4. Vérifier

1. Regardez la console au démarrage : chaque ligne de ressource doit finir sans erreur rouge.
2. Connectez-vous, créez un personnage, ouvrez l'inventaire.
3. Donnez-vous les droits admin avec les ACE (voir [Sécurité de base](security.md)).

## Dépannage

| Problème | Solution |
|---|---|
| La recette échoue au téléchargement | Limite de GitHub ou souci réseau : relancez-la un peu plus tard. |
| `Table 'fivem.users' doesn't exist` (ESX) ou `players` (QBCore) | Le SQL du framework n'a pas été importé dans la bonne base. |
| Qbox refuse de démarrer | OneSync coupé, `inventory:framework` absent, ou ox_lib/ox_inventory trop anciens. |
| Inventaire vide ou objets manquants | ox_inventory a démarré avant le framework, ou l'objet n'est pas défini dans `items.lua`. |
| Écran noir à la création de personnage | Une ressource de skin ou de multipersonnage d'un autre framework s'est glissée : gardez l'ensemble de la recette. |

## Ensuite

- [Installer une ressource](resource.md).

<small>Sources: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Consulté le 2026-12-13.</small>
