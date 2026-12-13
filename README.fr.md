<div align="center">

<img src="assets/images/cards/gta-v.webp" alt="GTA Dev Docs : la documentation des développeurs FiveM et GTA" width="100%">

<br>

[![Site](https://img.shields.io/badge/site-en%20ligne-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/fr/)
[![Langues](https://img.shields.io/badge/langues-14-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/fr/)
[![Véhicules](https://img.shields.io/badge/v%C3%A9hicules-921-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/fr/gta-v/vehicles/catalogue/)
[![Armes](https://img.shields.io/badge/armes-113-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/fr/gta-v/weapons/)
[![Licence : CC0-1.0](https://img.shields.io/badge/licence-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-DisDev-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/DrSNm7w7tP)
[![Patreon](https://img.shields.io/badge/Patreon-disdevoff-F96854?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/disdevoff)

[![Release](https://img.shields.io/github/v/release/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/releases)
[![Stars](https://img.shields.io/github/stars/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/stargazers)
[![Forks](https://img.shields.io/github/forks/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/forks)
[![Watchers](https://img.shields.io/github/watchers/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/watchers)
[![Last commit](https://img.shields.io/github/last-commit/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/commits/main)
[![Commit activity](https://img.shields.io/github/commit-activity/m/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/commits/main)
[![Repo size](https://img.shields.io/github/repo-size/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs)
[![Open issues](https://img.shields.io/github/issues/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/issues)
[![Contributors](https://img.shields.io/github/contributors/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36)](https://github.com/Skyrise-Off/gta-docs/graphs/contributors)
[![Visitors](https://hits.sh/github.com/Skyrise-Off/gta-docs.svg?style=flat-square&label=visitors&color=7C3AED&labelColor=2a2d36)](https://hits.sh/github.com/Skyrise-Off/gta-docs/)

**La documentation des développeurs de scripts FiveM et de mods GTA sur les jeux GTA, à commencer par GTA V. Des faits et des liens, chaque source citée.**

[Site](https://skyrise-off.github.io/gta-docs/fr/) · [Contenu](#contenu) · [Ajouter une page](#ajouter-une-page) · [Licence](#licence) · [English](README.md)

</div>

> [!NOTE]
> Non affilié à Rockstar Games ni à Take-Two Interactive, ni approuvé par eux. Grand Theft Auto, GTA V, GTA Online et les noms cités appartiennent à leurs propriétaires.

## Contenu

- **Catalogue des véhicules** : les 921 véhicules de GTA V et GTA Online, une page par classe, avec image, nom affiché, nom de modèle, hash, DLC, marque et données de coffre (avant, arrière ou aucun ; champ `trunk` de `vehicles.json` pour les scripts).
- **Marques de véhicules** : 65 marques avec logo, inspiration réelle, jeux et modèles, plus les marques des autres GTA.
- **Armes** : 113 armes par catégorie (hash, modèle, DLC, groupe) et leurs fabricants.
- **Composants et teintes des armes** : une page par arme.
- **Braquages** : les 22 braquages du mode histoire et de GTA Online, avec préparations, joueurs, lieu, approches, véhicules et armes liés.
- **Lieux** : les 97 zones de la carte (nom renvoyé par `GET_NAME_OF_ZONE`, nom affiché, centre), 385 intérieurs avec leur pack DLC et leur position, et les 895 IPL par mise à jour (nom et position avec boutons copier, intérieur, pack DLC) avec la façon de les charger (`RequestIpl`, `RemoveIpl`, `IsIplActive`).
- **Personnages** : les trois protagonistes et les 1 109 modèles de PNJ du jeu par groupe, avec hash, type, pack DLC et image.
- **Missions** : une page par mission de l'histoire (73), mission secondaire (12) et mission Strangers and Freaks (66) : donneur, personnages, lieu, déblocage, récompenses, objectifs de médaille d'or et nom du script du jeu (`armenian1`…, vérifié dans les scripts décompilés) ; les 234 missions de contact de GTA Online par contact.
- **Entreprises** : 605 entreprises du jeu par genre, en cartes avec logo, type, jeux, lieux, parodie réelle et code boursier ; une page pour les 68 entreprises qui ont un code boursier ou un modèle connu.
- **Marques** : marques de véhicules, fabricants d'armes et 183 marques de produits par genre (mode, boissons, nourriture, tabac, électronique, préparation…), une page par marque.
- **Tout est relié** : une classe, une marque, un modèle ou une arme renvoie toujours à sa page ou à sa fiche.
- **14 langues** : anglais (par défaut), français, allemand, espagnol, portugais du Brésil, néerlandais, polonais, turc, italien, tchèque, suédois, danois, roumain, hongrois. Mêmes pages, mêmes adresses et ancres ; les noms de code restent en anglais partout. Les traductions autres que l'anglais et le français sont faites avec l'aide d'outils automatiques : les corrections sont les bienvenues (`tools/build/i18n/<code>.js`).

## Ajouter une page

Les règles complètes sont dans le [README anglais](README.md#add-a-page) : sections générées par `node tools/build/build.js`, une page par langue au même chemin dans `languages/<code>/` (adresse publique `/<code>/…`), navigation par cartes, liens partout, des faits avec leurs sources, puis `node tools/check-links.js`.

## Crédits, sources et conformité

- Faits : [GTA Wiki](https://gta.fandom.com/) (Fandom, texte sous CC BY-SA 3.0 ; nous ne reprenons que des faits, reformulés) et [documentation FiveM](https://docs.fivem.net/docs/game-references/), avec la date de consultation sur chaque page.
- Photos de véhicules et d'armes, logos, logo de GTA V et images des braquages : © Rockstar Games, affichés depuis leurs sites d'origine, jamais stockés ici ni couverts par notre CC0.
- Illustrations des catégories : générées par IA (ChatGPT), CC0. Icônes : [Tabler Icons](https://tabler.io/icons) (MIT) ; logos GitHub et Discord : [Simple Icons](https://simpleicons.org), marques de leurs propriétaires. Détails : [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md).
- Site de fan, non commercial, sans publicité : GTA Dev Docs n'est ni affilié, ni approuvé, ni sponsorisé, ni soutenu par Rockstar Games ou Take-Two Interactive. Retrait sur demande des ayants droit (issue ou ticket Discord).

## Licence

Tout ce que nous avons écrit est sous **[CC0 1.0 Universal](LICENSE)** (dédicace au domaine public) : les textes, les fichiers de données de `tools/build/data/`, les outils de génération et de vérification, et les illustrations des cartes générées par IA (`assets/images/cards/`). Copiez, modifiez et réutilisez-les librement, pour tout usage, commercial ou non, sans attribution.

Non concernés : les images liées (photos de véhicules et d'armes de la documentation FiveM, logos du GTA Wiki) ainsi que les noms et marques du jeu. Ils appartiennent à Rockstar Games et à leurs propriétaires.
