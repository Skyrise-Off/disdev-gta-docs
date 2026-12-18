---
title: "Mettre à jour le serveur"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 11
permalink: "/fr/fivem/tutorials/update.html"
description: "Tenir un serveur à jour, c'est trois choses : le programme du serveur (artifacts, avec txAdmin dedans), vos ressources, et le build du jeu que chargent les…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Mettre à jour le serveur

Tenir un serveur à jour, c'est trois choses : le programme du serveur (artifacts, avec txAdmin dedans), vos ressources, et le build du jeu que chargent les joueurs.

## Pourquoi c'est important

- Cfx prend en charge un artifact **recommandé** jusqu'à six semaines après le suivant, un **latest** jusqu'à deux semaines après le suivant.
- Un serveur trop vieux affiche aux joueurs un avertissement de fin de support (gris) ou de fin de vie (rouge). Les artifacts non pris en charge de plus de trois mois ne sont plus joignables depuis la liste des serveurs.

## 1. Mettre à jour les artifacts (et txAdmin)

txAdmin est livré dans FXServer : mettre à jour les artifacts met aussi txAdmin à jour.

1. Annoncez un redémarrage et arrêtez le serveur (txAdmin → *Stop*).
2. **Sauvegardez** le dossier des artifacts (`server/`), votre `txData/` et votre base de données.
3. Téléchargez le nouveau build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) ou [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Supprimez le **contenu** de `server/` et extrayez-y le nouveau build. Sous Linux : `rm -rf alpine run.sh` dans ce dossier, puis `tar xf fx.tar.xz`.
5. Démarrez le serveur comme avant et vérifiez la console et la version affichée par txAdmin.

{: .warning }
**Attention :** Ne remplacez que le dossier des artifacts. Vos ressources, `server.cfg` et les données de txAdmin sont dans `txData/` (ou votre dossier de données) et ne doivent pas être supprimés.

{: .tip }
**Astuce :** Essayez un nouvel artifact sur une copie de test d'abord, surtout un *Latest Optional*. Si quelque chose casse, remettez la sauvegarde de `server/` : revenir en arrière, c'est juste échanger des dossiers.

## 2. Mettre à jour vos ressources

1. Lisez le changelog ou les notes de version de chaque ressource avant de la mettre à jour : cherchez les **changements cassants**, les nouvelles dépendances et les migrations SQL.
2. Gardez vos modifications hors des fichiers d'origine quand c'est possible (fichiers de config, fichiers `editable`), pour qu'une mise à jour ne les écrase pas.
3. Remplacez le dossier par la nouvelle release, gardez votre config, lancez la migration SQL s'il y en a une.
4. Mettez d'abord le cœur à jour, dans l'ordre : oxmysql → ox_lib → framework → ox_inventory/ox_target → le reste.
5. Redémarrez le serveur et lisez la console.

{: .note }
**À savoir :** Les ressources installées avec Git se mettent à jour avec `git pull` dans leur dossier ; vérifiez d'abord les conflits avec vos modifications locales.

## 3. Choisir le build du jeu

Le build du jeu décide quel contenu des DLC (véhicules, vêtements, intérieurs) existe sur votre serveur. Il n'est lu qu'au démarrage :

```cfg
sv_enforceGameBuild 3889
```

1. Vérifiez que vos ressources prennent en charge le build voulu (cartes et packs de vêtements indiquent souvent un minimum).
2. Changez la ligne, redémarrez tout le serveur, connectez-vous une fois : les joueurs changent de build automatiquement.
3. Après un changement de build, vérifiez les vêtements add-on et tout ce qui enregistre des index de vêtements.

Tous les builds, leurs alias et ce que chacun ajoute : [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Dépannage

| Problème | Solution |
|---|---|
| Le serveur ne démarre plus après une mise à jour | Remettez l'ancien dossier `server/`, puis mettez à jour la ressource qui échoue (souvent une vieille ressource qui utilise une fonction retirée). |
| txAdmin redemande la configuration | Vous avez supprimé `txData/` ou changé son emplacement : restaurez-le ou démarrez avec le même `txDataPath`. |
| Erreurs SQL après la mise à jour d'une ressource | Une migration n'a pas été lancée : appliquez la mise à jour SQL de la ressource. |
| Les nouveaux véhicules de DLC n'apparaissent pas | Le build du jeu est trop bas : montez `sv_enforceGameBuild`. |
| Les joueurs voient un avertissement de fin de vie | Les artifacts sont trop vieux : mettez-les à jour (étape 1). |

<small>Sources: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Consulté le 2026-12-13.</small>
