---
title: "Sécurité de base"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 12
permalink: "/fr/fivem/tutorials/security.html"
description: "Quelques réglages et habitudes arrêtent la plupart des attaques contre un nouveau serveur FiveM. Faites-les avant d'ouvrir le serveur au public."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Sécurité de base

Quelques réglages et habitudes arrêtent la plupart des attaques contre un nouveau serveur FiveM. Faites-les avant d'ouvrir le serveur au public.

## 1. Garder les secrets secrets

- Votre **clé de licence**, le mot de passe de la base et les clés d'API vont dans un fichier séparé que vous ne partagez jamais, par exemple `secrets.cfg`, chargé depuis `server.cfg` :

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (jamais dans une capture, sur Discord ou dans un dépôt Git public)
sv_licenseKey "votre-cle-de-portal.cfx.re"
set mysql_connection_string "mysql://fivem:motdepasse@localhost/fivem"
```

- Utilisez `set` pour les valeurs privées. `setr` envoie la valeur à chaque client et `sets` la publie dans la liste des serveurs.

## 2. Console distante coupée

RCON (console distante en UDP) est coupé tant que `rcon_password` n'est pas défini. Gérez le serveur depuis txAdmin.

{: .warning }
**Attention :** Si vous avez vraiment besoin de RCON, mettez un long mot de passe aléatoire et ne le réutilisez jamais. Qui l'a contrôle le serveur.

## 3. Refuser Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) est la valeur par défaut : gardez-la. Autoriser Script Hook V laisse les joueurs lancer des menus de triche locaux sur votre serveur.

## 4. Identifiants Steam (facultatif)

`steam_webApiKey` ne marche plus (depuis le 04/11/2026). Si vos règles ou scripts reposent sur les identifiants `steam:`, exigez plutôt un compte Steam lié :

```cfg
set sv_enforceSteamAuth true
```

Sinon, préférez les identifiants `license:` ou `fivem:`, que tout joueur possède.

## 5. Permissions avec les ACE

Le contrôle d'accès intégré de FiveM donne des droits (**ACE**) à des **principals** (groupes ou joueurs). Donnez les droits admin à des identifiants, jamais à des pseudos :

```cfg
# droits du groupe admin
add_ace group.admin command allow       # toutes les commandes
add_ace group.admin command.quit deny   # sauf arrêter le serveur

# mettre un joueur dans le groupe (identifiant vu dans txAdmin ou la console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Astuce :** Les frameworks relient leurs propres groupes aux ACE (`group.admin`, `qbcore.god`…) : suivez le guide de votre framework. txAdmin a ses propres comptes et droits d'administration, séparés des ACE en jeu.

## 6. Masquer les IP des joueurs

```cfg
set sv_endpointPrivacy true
```

Les adresses IP des joueurs sont alors masquées dans les rapports publics du serveur.

## 7. Ne jamais lancer de scripts leakés

Les ressources leakées, « nulled » ou crackées sont un moyen courant de cacher des **backdoors** : du code caché qui donne les droits admin à un inconnu, lance des commandes, vole votre base ou votre clé de licence, ou appelle un serveur distant. Elles violent aussi les conditions de Cfx et les droits de l'auteur.

- Téléchargez les ressources seulement auprès de leur auteur (releases GitHub, boutique de l'auteur, Cfx Portal pour les assets sous Escrow).
- Avant d'installer un script gratuit de source inconnue, cherchez-y `PerformHttpRequest`, `load(`, `assert(load`, de longues chaînes encodées et du code obfusqué.
- Les ressources payantes protégées par l'Asset Escrow sont livrées sur votre compte Cfx : vous n'avez jamais besoin d'une « copie gratuite ».

## 8. Contrôles côté serveur dans vos propres scripts

Le client peut être modifié : ne faites jamais confiance à ce qu'il envoie. Le serveur doit vérifier droits, distances, montants et délais pour chaque event qui donne de l'argent ou des objets. Activez `setr sv_stateBagStrictMode true` quand vos ressources n'écrivent les state bags que depuis le serveur (voir [State bags](../basics/state-bags.md)).

## Liste de contrôle

| Point | Fait quand |
|---|---|
| Clé de licence et mots de passe | dans `secrets.cfg`, jamais partagés |
| RCON | `rcon_password` non défini |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE sur des identifiants, comptes txAdmin avec mots de passe solides |
| Port 40120 de txAdmin | fermé sur internet ou limité à votre IP |
| Ressources | venues de leurs auteurs seulement, tenues à jour ([Mettre à jour le serveur](update.md)) |

<small>Sources: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consulté le 2026-12-13.</small>
