---
title: "Installer une ressource"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 5
permalink: "/fr/fivem/tutorials/resource.html"
description: "Une ressource est un dossier qui contient un fxmanifest.lua (voir Structure d'une ressource). En installer une, c'est : mettre le dossier au bon endroit, la…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer une ressource

Une ressource est un dossier qui contient un `fxmanifest.lua` (voir [Structure d'une ressource](../basics/resource-structure.md)). En installer une, c'est : mettre le dossier au bon endroit, la démarrer après ce dont elle a besoin, et lire la console.

## 1. Mettre le dossier en place

1. Téléchargez la ressource. Prenez le zip d'une **release** quand l'auteur en publie une : le code source du dépôt peut demander une compilation (NUI) ou être plus récent que la doc.
2. Extrayez-la. Le dossier qui contient `fxmanifest.lua` est la ressource ; son nom est le nom de la ressource.
3. Renommez le dossier si besoin : `mything-main` doit devenir `mything` quand le README ou d'autres ressources parlent de `mything`.
4. Déplacez-le dans `resources/`, au besoin dans un dossier de catégorie entre crochets :

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Attention :** N'imbriquez pas le dossier deux fois (`resources/mything/mything/fxmanifest.lua`) : le serveur ne voit alors aucun manifeste et la ressource n'existe pas.

## 2. Lire les dépendances

Ouvrez `fxmanifest.lua` et le README. Cherchez :

- `dependencies { ... }` ou `dependency '...'` : les ressources qui doivent tourner avant (`ox_lib`, `oxmysql`, un framework) ;
- `'@ox_lib/init.lua'` ou `'@oxmysql/lib/MySQL.lua'` dans les listes de scripts : même chose ;
- un fichier `.sql` à importer ([Préparer la base de données](database.md), étape 4) ;
- des objets à ajouter à votre inventaire, un `config.lua` à remplir.

## 3. L'ajouter à server.cfg

Ajoutez une ligne `ensure` **après** ses dépendances :

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` démarre toutes les ressources d'un dossier de catégorie, par ordre alphabétique. Nommez une à une les ressources qui dépendent les unes des autres quand l'ordre compte.

## 4. La démarrer sans tout redémarrer

Dans la console du serveur ou la *Live Console* de txAdmin :

```cfg
refresh
ensure mything
```

`refresh` fait relire au serveur les manifestes nouveaux ou modifiés ; `ensure` démarre la ressource, ou la redémarre si elle tourne déjà (`restart mything` fait de même pour une ressource lancée, `stop mything` l'arrête).

{: .tip }
**Astuce :** Modifier `fxmanifest.lua`, ajouter des fichiers ou des assets streamés demande `refresh` puis un redémarrage de la ressource. Les joueurs peuvent devoir se reconnecter pour voir de nouveaux modèles streamés.

## 5. Lire les erreurs

- **Console du serveur** (ou txAdmin) : erreurs des scripts serveur, erreurs SQL, dépendances manquantes.
- **Console du client** : appuyez sur **F8** en jeu pour les erreurs des scripts client et de la NUI.
- Les erreurs donnent le fichier et la ligne : `@mything/client/main.lua:42: attempt to index a nil value`.

## Dépannage

| Message de la console | Sens | Solution |
|---|---|---|
| `Couldn't find resource mything` | Aucun dossier avec un `fxmanifest.lua` sous ce nom | Vérifiez le nom du dossier et l'imbrication, puis `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Une dépendance manque ou n'est pas démarrée | Installez-la et faites son `ensure` plus tôt. |
| `attempt to index a nil value (global 'ESX')` (ou `QBCore`, `lib`) | Le framework ou ox_lib s'est chargé après la ressource, ou n'est pas déclaré dans son manifeste | Corrigez l'ordre de démarrage ; vérifiez que la ressource est faite pour votre framework. |
| `No such export ... in resource ...` | Mauvais nom ou mauvaise version de ressource | Installez la version demandée par le README. |
| `Table ... doesn't exist` | Le SQL n'a pas été importé | Importez le `.sql` de la ressource. |
| La NUI reste blanche | Fichiers NUI non compilés ou absents de `files` | Prenez le zip de la release, pas le code source brut. |

## Ensuite

- [Ajouter des véhicules](vehicles.md), [des cartes](maps.md) ou [des vêtements](clothing.md).

<small>Sources: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Consulté le 2026-12-13.</small>
