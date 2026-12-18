---
title: "Installer un serveur sous Windows"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 1
permalink: "/fr/fivem/tutorials/install-windows.html"
description: "Faire tourner un serveur FiveM (FXServer) sur un PC ou un serveur Windows, avec le panneau web txAdmin qui est livré dedans. Environ 15 minutes."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer un serveur sous Windows

Faire tourner un serveur FiveM (FXServer) sur un PC ou un serveur Windows, avec le panneau web txAdmin qui est livré dedans. Environ 15 minutes.

## Ce qu'il vous faut

- Windows 10 ou 11 (64 bits), ou Windows Server.
- Un compte Cfx gratuit et une **clé de licence** depuis le [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) ou un autre outil qui ouvre les fichiers `.7z`.
- Pour un serveur ouvert aux autres : une IP publique fixe ou une box que vous pouvez configurer (redirection de ports).

{: .warning }
**Attention :** Votre clé de licence est un mot de passe. Ne la montrez jamais dans une capture, un salon Discord ou un dépôt Git public. Si elle fuit, régénérez-la sur le Cfx Portal.

## 1. Télécharger les fichiers du serveur (artifacts)

1. Ouvrez la [page des artifacts Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (aussi liée depuis la page *Server Download* de Cfx).
2. Prenez **Latest Recommended**. *Latest Optional* est plus récent mais moins testé : gardez-le pour un serveur de test.
3. Téléchargez `server.7z`.

{: .note }
**À savoir :** Pour un serveur FiveM pour GTAV Enhanced, l'archive s'appelle `cfx-server_win_x64`, le programme `cfx-server.exe`, et le [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) doit être installé avant.

## 2. Organiser les dossiers

Séparez le programme et les données du serveur, pour qu'une mise à jour ne touche jamais vos fichiers :

```text
C:\FXServer\
├── server\         ← les artifacts (FXServer.exe, citizen\, …) - remplacés à chaque mise à jour
├── txData\         ← créé par txAdmin : profils, données du serveur, ressources, server.cfg
```

1. Créez `C:\FXServer\server`.
2. Extrayez-y le contenu de `server.7z`. `FXServer.exe` doit se trouver directement dans `server\`.

{: .tip }
**Astuce :** Évitez les chemins avec espaces ou accents, et ne mettez pas le serveur dans `Program Files`, OneDrive ou sur le Bureau : droits et synchronisation de fichiers provoquent des erreurs étranges.

## 3. Premier démarrage avec txAdmin

1. Double-cliquez sur `FXServer.exe`. Une console s'ouvre et affiche une adresse txAdmin (port **40120**) et un code PIN à 4 chiffres.
2. Le navigateur ouvre txAdmin. Vérifiez le PIN et cliquez sur **Link Account**, puis connectez-vous avec votre compte Cfx et autorisez l'accès.
3. Choisissez un mot de passe pour le compte administrateur de txAdmin.
4. Donnez un nom à votre serveur.
5. Choisissez un déploiement : **Popular Recipes** → *CFX Default FiveM* pour un serveur vide, ou une recette de framework (ESX Legacy, QBCore, Qbox : voir [Installer un framework](framework.md)). Les recettes de framework demandent une base de données : faites d'abord [Préparer la base de données](database.md).
6. Gardez le dossier de données proposé, allez au **Recipe Deployer**, cliquez sur **Next**.
7. Collez votre clé de licence et cliquez sur **Run Recipe**.
8. Relisez le `server.cfg` généré, puis **Save & Run Server**.

Les fois suivantes, relancez le serveur avec `FXServer.exe` (ou le `.bat` que créent certains guides) et gérez-le depuis `http://localhost:40120`.

## 4. Ouvrir les ports

FiveM utilise le port **30120** en **TCP et UDP**. Dans un PowerShell administrateur :

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

À la maison, redirigez aussi 30120 TCP et UDP de votre box vers ce PC.

{: .warning }
**Attention :** N'ouvrez pas le port 40120 (txAdmin) sur internet sauf besoin d'accès à distance ; dans ce cas, mettez un mot de passe long et unique.

## 5. Se connecter

1. Lancez FiveM, appuyez sur **F8** et tapez `connect localhost:30120` (ou votre IP publique depuis un autre réseau).
2. Le serveur apparaît aussi dans la liste des serveurs une fois public et sa clé de licence valide.

## Dépannage

| Problème | Solution |
|---|---|
| « No license key was specified » | Ajoutez `sv_licenseKey "..."` dans `server.cfg` (txAdmin le fait depuis la recette), et vérifiez que le serveur démarre avec `+exec server.cfg` quand vous le lancez sans txAdmin. |
| Aucune ressource trouvée, « Failed to start resource » | Le serveur n'a pas démarré depuis le dossier qui contient `resources/` : lancez-le depuis txAdmin, ou faites d'abord `cd` vers le dossier des données. |
| Les amis ne peuvent pas se connecter, vous si | Règles de pare-feu ou redirection de la box manquantes pour 30120 TCP **et** UDP. |
| Démarrage très lent sous Windows | Voir la FAQ des problèmes serveur de Cfx (l'antivirus qui analyse le dossier du serveur est une cause fréquente : ajoutez une exclusion). |
| Les joueurs voient un avertissement « end of support » ou « end of life » | Vos artifacts sont trop vieux : [mettez le serveur à jour](update.md). |

## Ensuite

- [Préparer la base de données](database.md), puis [installer un framework](framework.md).
- Lisez [Sécurité de base](security.md) avant d'ouvrir le serveur aux joueurs.

<small>Sources: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Consulté le 2026-12-13.</small>
