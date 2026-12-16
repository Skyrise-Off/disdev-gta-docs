<div align="center">

<img src="assets/images/cards/gta-v.webp" alt="DisDev GTA Docs : la documentation des développeurs FiveM et GTA" width="100%">

<br>

# DisDev GTA Docs

[![Site](https://img.shields.io/badge/site-en%20ligne-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/disdev-gta-docs/fr/)
[![Langues](https://img.shields.io/badge/langues-14-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/disdev-gta-docs/fr/)
[![Véhicules](https://img.shields.io/badge/v%C3%A9hicules-921-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/disdev-gta-docs/fr/gta-v/vehicles/catalogue/)
[![Armes](https://img.shields.io/badge/armes-113-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/disdev-gta-docs/fr/gta-v/weapons/)
[![Licence : CC0-1.0](https://img.shields.io/badge/licence-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-DisDev-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/DrSNm7w7tP)
[![Patreon](https://img.shields.io/badge/Patreon-disdevoff-F96854?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/disdevoff)

[![Release](https://img.shields.io/github/v/release/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs/releases)
[![Stars](https://img.shields.io/github/stars/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs)
[![Forks](https://img.shields.io/github/forks/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs/forks)
[![Watchers](https://img.shields.io/github/watchers/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs)
[![Last commit](https://img.shields.io/github/last-commit/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs/commits/main)
[![Commit activity](https://img.shields.io/github/commit-activity/m/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs/commits/main)
[![Repo size](https://img.shields.io/github/repo-size/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs)
[![Open issues](https://img.shields.io/github/issues/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs/issues)
[![Contributors](https://img.shields.io/github/contributors/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/disdev-gta-docs/graphs/contributors)
[![Visitors](https://hits.sh/github.com/Skyrise-Off/disdev-gta-docs.svg?style=flat-square&label=visitors&color=7C3AED&labelColor=2a2d36)](https://hits.sh/github.com/Skyrise-Off/disdev-gta-docs/)

**DisDev GTA Docs — la documentation des développeurs FiveM.** Les données de GTA V (véhicules, armes, lieux, PNJ, IPL, missions, entreprises) et l'essentiel de FiveM (frameworks, bibliothèques, ressources, outils, fxmanifest, state bags, OneSync, builds du jeu). Des faits et des liens, chaque source citée, libres de réutilisation (CC0).

[Site](https://skyrise-off.github.io/disdev-gta-docs/fr/) · [Contenu](#contenu) · [Utiliser les données](#utiliser-les-données) · [Ajouter une page](#ajouter-une-page) · [Licence](#licence) · [English](README.md)

</div>

> [!NOTE]
> Non affilié à Rockstar Games ni à Take-Two Interactive, ni approuvé par eux. Grand Theft Auto, GTA V, GTA Online et les noms cités appartiennent à leurs propriétaires.

## Contenu

- **FiveM** : les frameworks (ESX Legacy, QBCore, Qbox, ox_core, ND et vRP en bref) comparés avec leur API, comptes, events et tables ; les bibliothèques que les scripts appellent (ox_lib, oxmysql, PolyZone…) et les ressources prêtes à l'emploi (ox_inventory, ox_target, ox_doorlock, pma-voice…), chacune avec un groupe DisDev pour nos ressources publiques gratuites ; les outils de développement ; les bases (structure d'une ressource, `fxmanifest.lua`, state bags, OneSync, NUI, `server.cfg`, builds du jeu, une page complète sur `sv_enforceGameBuild` avec chaque build et ce qu'il ajoute, Asset Escrow) ; 12 tutoriels pas à pas (installer un serveur sous Windows ou Linux, la base de données, un framework, des ressources, des véhicules, des cartes et MLO, des vêtements, les limites du streaming, les outils pour les assets, les mises à jour, la sécurité de base).
- **Catalogue des véhicules** : les 921 véhicules de GTA V et GTA Online, une page par classe, avec image, nom affiché, nom de modèle, hash, DLC, marque et données de coffre (avant, arrière ou aucun, mesurées en jeu sur le build 3889 ; champ `trunk` de `vehicles.json` pour les scripts).
- **Marques de véhicules** : 65 marques avec logo, inspiration réelle, jeux et modèles, plus les marques des autres GTA.
- **Armes** : 113 armes par catégorie (hash, modèle, DLC, groupe) et leurs fabricants.
- **Composants et teintes des armes** : une page par arme.
- **Braquages** : les 22 braquages du mode histoire et de GTA Online, avec préparations, joueurs, lieu, approches, véhicules et armes liés.
- **Lieux** : les 97 zones de la carte (nom renvoyé par `GET_NAME_OF_ZONE`, nom affiché, centre), les 895 IPL par mise à jour (fichiers de carte chargés avec `RequestIpl`, sections par type de lieu, recherche et filtres en direct), et sur leur propre page les 296 intérieurs qu’aucun IPL ne contient (pièces déjà dans la carte, utilisées par leur identifiant d’intérieur et leurs entity sets). Cartes avec l’image du lieu quand on la connaît, nom et position avec boutons copier, intérieur, pack DLC et une petite carte de la position, avec la façon de charger les IPL (`RequestIpl`, `RemoveIpl`, `IsIplActive`).
- **Personnages** : les trois protagonistes et les 1 109 modèles de PNJ du jeu par groupe, avec hash, type, pack DLC et image.
- **Missions** : une page par mission de l'histoire (73), mission secondaire (12) et mission Strangers and Freaks (66) : donneur, personnages, lieu, déblocage, récompenses, objectifs de médaille d'or et nom du script du jeu (`armenian1`…, vérifié dans les scripts décompilés) ; les 234 missions de contact de GTA Online par contact.
- **Entreprises** : 605 entreprises du jeu en 64 catégories simples (banques, restaurants, stations-service, compagnies aériennes…), en cartes avec logo, type, jeux, lieux, parodie réelle et code boursier ; une page pour les 68 entreprises qui ont un code boursier ou un modèle connu.
- **Marques** : marques de véhicules, fabricants d'armes et 183 marques de produits en 14 genres (vêtements, bijoux et montres, cosmétiques, nourriture, boissons sans alcool, alcool, tabac, électronique, pièces auto…), une page par marque.
- **GTA VI** : une section à part, sans lien vers GTA V : sortie et plateformes, régions de Leonida et de Vice City, personnages présentés par Rockstar, gameplay et un catalogue de véhicules (classes, fiches, marques) tiré du GTA Wiki, avec une page de sources et les dates de consultation. Uniquement des faits sourcés, pas de rumeurs.
- **À propos et contribuer** : une page qui dit ce qu'est le site, ses sources et licences, l'absence d'affiliation et comment aider.
- **Tout est relié** : une classe, une marque, un modèle ou une arme renvoie toujours à sa page ou à sa fiche.
- **14 langues** : anglais (par défaut), français, allemand, espagnol, portugais du Brésil, néerlandais, polonais, turc, italien, tchèque, suédois, danois, roumain, hongrois. Mêmes pages, mêmes adresses et ancres ; les noms de code restent en anglais partout. Les traductions autres que l'anglais et le français sont faites avec l'aide d'outils automatiques : les corrections sont les bienvenues (`tools/build/i18n/<code>.js`).

## Utiliser les données

Toutes les données du site sont des fichiers JSON simples dans [`tools/build/data/`](tools/build/data) (véhicules, marques, armes et composants, zones, intérieurs, IPL, PNJ, missions, braquages, entreprises, marques de produits ; `fivem.js` pour FiveM). Lisez-les depuis GitHub ou copiez-les dans votre ressource : ils sont sous CC0. Le schéma des champs est décrit dans le [README anglais](README.md#use-the-data).

## Ajouter une page

Les règles complètes sont dans le [README anglais](README.md#add-a-page) : sections générées par `node tools/build/build.js`, une page par langue au même chemin dans `languages/<code>/` (adresse publique `/<code>/…`), navigation par cartes, liens partout, des faits avec leurs sources, puis `node tools/check-links.js`.

## Aide et soutien

- **Question ou donnée manquante :** ouvre un ticket sur notre [Discord](https://discord.gg/DrSNm7w7tP).
- **Erreur dans une page :** [ouvre une issue](https://github.com/Skyrise-Off/disdev-gta-docs/issues/new/choose).

Si DisDev GTA Docs te fait gagner du temps, une étoile aide d'autres développeurs à le trouver. Tu peux aussi soutenir notre travail gratuit sur [Patreon](https://www.patreon.com/disdevoff) : c'est facultatif, et la documentation reste gratuite et ouverte à tous.

## Plus de DisDev

Des projets gratuits et open source, de la même équipe :

- [DisDev IPL](https://github.com/Skyrise-Off/disdev-ipl) : tous les intérieurs et états de carte de GTA V et GTA Online dans une seule ressource FiveM gratuite (MIT).
- [DisDev Item Images](https://github.com/Skyrise-Off/disdev-item-images) : icônes d’objets gratuites pour les inventaires FiveM (CC0).
- [DisDev GTA5 Minigames](https://github.com/Skyrise-Off/disdev-gta5-minigames) : les minijeux de GTA V (piratage, perçage, coffre-fort) pour les développeurs FiveM (MIT).
- [DisDev ox_target](https://github.com/Skyrise-Off/disdev-ox-target) : invites de proximité pour ox_target : approchez-vous et appuyez sur E (MIT).

## Crédits, sources et conformité

- Faits : [GTA Wiki](https://gta.fandom.com/) (Fandom, texte sous CC BY-SA 3.0 ; nous ne reprenons que des faits, reformulés) et [documentation FiveM](https://docs.fivem.net/docs/game-references/), avec la date de consultation sur chaque page.
- Photos de véhicules et d'armes, logos, logo de GTA V et images des braquages : © Rockstar Games, affichés depuis leurs sites d'origine, jamais stockés ici ni couverts par notre CC0.
- Illustrations des catégories et icônes de remplacement (fiches sans image) : générées par IA (ChatGPT), CC0. Icônes : [Tabler Icons](https://tabler.io/icons) (MIT) ; logos GitHub et Discord : [Simple Icons](https://simpleicons.org), marques de leurs propriétaires. Détails : [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md).
- Site de fan, non commercial, sans publicité : DisDev GTA Docs n'est ni affilié, ni approuvé, ni sponsorisé, ni soutenu par Rockstar Games ou Take-Two Interactive. Retrait sur demande des ayants droit (issue ou ticket Discord).

## Licence

Tout ce que nous avons écrit est sous **[CC0 1.0 Universal](LICENSE)** (dédicace au domaine public) : les textes, les fichiers de données de `tools/build/data/`, les outils de génération et de vérification, et les illustrations des cartes générées par IA (`assets/images/cards/`). Copiez, modifiez et réutilisez-les librement, pour tout usage, commercial ou non, sans attribution.

Non concernés : les images liées (photos de véhicules et d'armes de la documentation FiveM, logos du GTA Wiki) ainsi que les noms et marques du jeu. Ils appartiennent à Rockstar Games et à leurs propriétaires.
