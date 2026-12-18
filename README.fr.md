<div align="center">

<img src=".github/assets/cover.webp" alt="DisDev GTA Docs : la documentation des développeurs FiveM et GTA" width="100%">

# DisDev GTA Docs

**La documentation des développeurs FiveM : données de GTA V et bases de FiveM, chaque source citée, libres de réutilisation (CC0).**

[![Release](https://img.shields.io/github/v/release/Skyrise-Off/disdev-gta-docs?style=for-the-badge&color=7C3AED&label=release)](https://github.com/Skyrise-Off/disdev-gta-docs/releases/latest)
[![Licence](https://img.shields.io/badge/licence-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-nous%20rejoindre-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/DrSNm7w7tP)
[![Patreon](https://img.shields.io/badge/Patreon-soutenir-F96854?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/disdevoff)

[Site](https://skyrise-off.github.io/disdev-gta-docs/fr/) · [Contenu](#contenu) · [Utiliser les données](#utiliser-les-données) · [Ajouter une page](#ajouter-une-page) · [Traduire](#traduire-le-site) · [Licence](#licence) · [English](README.md)

</div>

> [!NOTE]
> Non affilié à Rockstar Games ni à Take-Two Interactive, ni approuvé par eux. Grand Theft Auto, GTA V, GTA Online et les noms cités appartiennent à leurs propriétaires.

## Sommaire

- [Contenu](#contenu)
- [Site web](#site-web)
- [Utiliser les données](#utiliser-les-données)
- [Organisation](#organisation)
- [Ajouter une page](#ajouter-une-page)
- [Traduire le site](#traduire-le-site)
- [Crédits et sources](#crédits-et-sources)
- [Aide et soutien](#aide-et-soutien)
- [Plus de DisDev](#plus-de-disdev)
- [Conformité](#conformité)
- [Sécurité](#sécurité)
- [Licence](#licence)

## Contenu


- **FiveM** : les frameworks (ESX Legacy, QBCore, Qbox, ox_core, ND et vRP en bref) comparés avec leur API, comptes, events et tables ; les bibliothèques que les scripts appellent (ox_lib, oxmysql, PolyZone…) et les ressources prêtes à l'emploi (ox_inventory, ox_target, ox_doorlock, pma-voice…), chacune avec un groupe DisDev pour nos ressources publiques gratuites ; les outils de développement ; les bases (structure d'une ressource, `fxmanifest.lua`, state bags, OneSync, NUI, `server.cfg`, builds du jeu, une page complète sur `sv_enforceGameBuild` avec chaque build et ce qu'il ajoute, Asset Escrow) ; 12 tutoriels pas à pas (installer un serveur sous Windows ou Linux, la base de données, un framework, des ressources, des véhicules, des cartes et MLO, des vêtements, les limites du streaming, les outils pour les assets, les mises à jour, la sécurité de base).
- **Catalogue des véhicules** : les 921 véhicules de GTA V et GTA Online, une page par classe et une page « Tous les véhicules » avec recherche et filtres, avec image, nom affiché, nom de modèle, hash, DLC, marque, énergie (électrique d’après le drapeau `FLAG_IS_ELECTRIC` du jeu, sans moteur pour les vélos, remorques et wagons, essence pour les autres ; champ `fuel`) et données de coffre (avant, arrière ou aucun, mesurées en jeu sur le build 3889 ; champ `trunk` de `vehicles.json` pour les scripts).
- **Marques de véhicules** : 65 marques avec logo, inspiration réelle, jeux et modèles, plus les marques des autres GTA.
- **Armes** : 113 armes par catégorie (hash, modèle, DLC, groupe) et leurs fabricants.
- **Composants et teintes des armes** : une page par arme.
- **Braquages** : les 22 braquages du mode histoire et de GTA Online, avec préparations, joueurs, lieu, approches, véhicules et armes liés.
- **Lieux** : les 97 zones de la carte (nom renvoyé par `GET_NAME_OF_ZONE`, nom affiché, centre), les 895 IPL par mise à jour (fichiers de carte chargés avec `RequestIpl`, sections par type de lieu, recherche et filtres en direct), et sur leur propre page les 296 intérieurs qu’aucun IPL ne contient (pièces déjà dans la carte, utilisées par leur identifiant d’intérieur et leurs entity sets). Cartes avec l’image du lieu quand on la connaît, nom et position avec boutons copier, intérieur, pack DLC et une petite carte de la position, avec la façon de charger les IPL (`RequestIpl`, `RemoveIpl`, `IsIplActive`).
- **Gangs, factions et métiers** : 28 fiches pour les gangs (Families, Ballas, Vagos, Marabunta, Aztecas, Lost MC, Triades, cartel Madrazo…), les services (LSPD, Shérif, Highway Patrol, FIB, IAA, NOOSE, Rangers, administration pénitentiaire, garde-côtes, pompiers, EMS, armée) et les sociétés de sécurité privée : modèles de PNJ, véhicules, zones liées aux zones de la carte, postes avec les coordonnées que nous avons, ennemis et alliés, et le groupe de relations que les données du jeu donnent à leurs PNJ. Une page Métiers liste ce que le jeu montre comme métier, les métiers et gangs par défaut d’ESX Legacy, QBCore et Qbox (lus dans leur code public, avec le commit) et des idées de roleplay qui relient un métier à des véhicules et à des PNJ. Les fiches de véhicules et de PNJ disent quel groupe les utilise.
- **Personnages** : les trois protagonistes et les 1 109 modèles de PNJ du jeu par groupe, avec hash, type, pack DLC et image.
- **Missions** : une page par mission de l'histoire (73), mission secondaire (12) et mission Strangers and Freaks (66) : donneur, personnages, lieu, déblocage, récompenses, objectifs de médaille d'or et nom du script du jeu (`armenian1`…, vérifié dans les scripts décompilés) ; les 234 missions de contact de GTA Online par contact.
- **Entreprises** : 605 entreprises du jeu en 64 catégories simples (banques, restaurants, stations-service, compagnies aériennes…), en cartes avec logo, type, jeux, lieux, parodie réelle et code boursier ; une page pour les 68 entreprises qui ont un code boursier ou un modèle connu.
- **Marques** : marques de véhicules, fabricants d'armes et 183 marques de produits en 14 genres (vêtements, bijoux et montres, cosmétiques, nourriture, boissons sans alcool, alcool, tabac, électronique, pièces auto…), une page par marque.
- **GTA VI** : une section à part, sans lien vers GTA V : sortie et plateformes, régions de Leonida et de Vice City, personnages présentés par Rockstar, groupes, services et métiers montrés par Rockstar (pages officielles seulement), gameplay et un catalogue de véhicules (classes, fiches, marques) tiré du GTA Wiki, avec une page de sources et les dates de consultation. Uniquement des faits sourcés, pas de rumeurs.
- **À propos et contribuer** : une page qui dit ce qu'est le site, ses sources et licences, l'absence d'affiliation et comment aider.
- **Tout est relié** : une classe, une marque, un modèle ou une arme renvoie toujours à sa page ou à sa fiche.
- **14 langues** : anglais (par défaut), français, allemand, espagnol, portugais du Brésil, néerlandais, polonais, turc, italien, tchèque, suédois, danois, roumain, hongrois. Mêmes pages, mêmes adresses et ancres, et chaque texte visible dans la langue de la page ; seuls les noms propres (véhicules, armes, marques, personnages, lieux, missions, braquages, noms des DLC) et les noms de code (classes, noms de modèle, hash, identifiants de métier et de grade des frameworks) restent comme dans le jeu. Chaque page indique ses autres langues aux moteurs de recherche (`hreflang`).

## Site web

**https://skyrise-off.github.io/disdev-gta-docs/fr/** (anglais à la racine ; les autres langues sous `/<code>/`, par exemple [`/de/`](https://skyrise-off.github.io/disdev-gta-docs/de/) ou [`/pt-br/`](https://skyrise-off.github.io/disdev-gta-docs/pt-br/))

> [!NOTE]
> Les traductions autres que l'anglais et le français sont faites avec l'aide d'outils automatiques. Les corrections sont les bienvenues : voir [Traduire le site](#traduire-le-site) et ouvrez une pull request.

Construit avec Jekyll et le thème [Just the Docs](https://just-the-docs.com/) sur GitHub Pages, avec recherche, fil d'Ariane et menu des langues.

## Utiliser les données

Chaque fait du site vient de fichiers JSON simples dans [`tools/build/data/`](tools/build/data). Lisez-les directement depuis GitHub (adresse raw) ou copiez-les dans votre ressource : ils sont sous CC0, sans attribution.

| Fichier | Contenu | Champs principaux |
|---|---|---|
| `vehicles.json` | 921 véhicules | `spawn` (nom de modèle), `name`, `make`, `class` (0-22), `hash`, `dlc`, `fuel` (`electric`, `petrol` ou `none`), `trunk`, `image` (vrai quand la documentation FiveM a une image), sinon `imageUrl` et `imageFile` (GTA Wiki) |
| `brands.json` | 65 marques de véhicules | `slug`, `name`, `make`, `games`, `inspiration`, `logo`, `related` |
| `weapons.json` | 113 armes | `hash` (`WEAPON_…`), `name`, `group`, `model`, `dlc`, `img` (adresse de l'image ; `imgFile` quand elle vient du GTA Wiki) |
| `weapon-components.json` | composants et teintes, par hash d'arme | `components`, `tints` (index = position dans la liste) |
| `zones.json` | 97 zones de la carte | `name` (`GET_NAME_OF_ZONE`), `label`, `center` |
| `interiors.json`, `ipls.json` | 385 intérieurs (89 contenus dans un IPL), 895 IPL | `name`, `dlc`, `positions` / `position` [x, y, z] ; les IPL ont aussi `group`, `interior` |
| `peds.json` | 1 109 modèles de PNJ | `model`, `hash`, `type`, `dlc`, `name`, `image` (vrai quand la documentation FiveM a une image), sinon `imageUrl` et `imageFile` (GTA Wiki) |
| `missions.json` | histoire, missions secondaires, Strangers and Freaks, missions de contact | listes `story`, `side`, `strangers`, `online` |
| `heists.json` | 22 braquages | `slug`, `name`, `game`, `update`, `year`, `setups`, `players`, `location` |
| `groups.json` | 28 gangs, factions et sociétés de sécurité privée | `slug`, `kind`, `name`, `type`, `color`, `areas` (`zone` = nom de zone de `zones.json`), `peds` (noms de modèle), `relationshipGroups`, `vehicles` (noms de spawn), `stations`, `interiors`, `enemies`, `allies`, `sources` |
| `jobs.json` | métiers montrés par le jeu, métiers et gangs d'ESX Legacy, QBCore et Qbox, idées de roleplay | `game`, `frameworks` (avec le dépôt, le commit et la date de lecture), `ideas` |
| `gta-vi-groups.json` | ce que les pages officielles de GTA VI montrent des groupes, services et métiers | `sections` (chaque fait avec sa source), `left_out` |
| `companies.json`, `product-brands.json` | 605 entreprises, 183 marques de produits | `groups` : [{ `id`, `items` }] |
| `fivem.js` | frameworks, bibliothèques, ressources, outils, builds du jeu | module CommonJS (`require`) |

Le champ `trunk` d'un véhicule :

```json
{ "location": "rear", "front": false, "rear": true, "engine": "front", "person": null,
  "lids": ["bonnet", "boot"], "flags": [], "src": ["measured"] }
```

`location` vaut `front`, `rear`, `both`, `none`, `n/a` (avions, bateaux, trains, remorques) ou `unknown` ; `null` veut toujours dire inconnu, jamais deviné. `src` dit d'où vient la réponse : `observed` (observation en jeu), `measured` (positions des os mesurées en jeu, build 3889), `flags` (vehicles.meta), `type` (type de véhicule).

Le champ `fuel` d'un véhicule vaut `electric` quand les données du jeu marquent le modèle `FLAG_IS_ELECTRIC` (26 véhicules), `none` pour les véhicules sans moteur (vélos et remorques d'après le type de véhicule, plus les wagons et le téléphérique ; 45) et `petrol` pour tous les autres (850).

Les textes des faits (résumés, métiers, types d'entreprise…) sont en anglais dans les données ; leurs traductions sont dans `tools/build/i18n/data/<code>/` (voir [Traduire le site](#traduire-le-site)).

## Organisation

```
disdev-gta-docs/
├── index.md, about.md, gta-v/, gta-vi/, fivem/    site anglais (langue par défaut)
├── languages/<code>/           les 13 autres langues, mêmes chemins ; adresse publique /<code>/…
├── _layouts/, _includes/       mise en page (langue de la page côté serveur), cards.html (grille de cartes), menu des langues, navigation par langue, surcharges du thème
├── _sass/                      custom/custom.scss (cartes, logos, visionneuse…), color_schemes/ (accent violet par thème)
├── assets/js/                  gtadocs.js (copie, thème, visionneuse, préchargement), search-<lang>.json, surcharge du script du thème
├── assets/images/              cards/ (illustrations IA, CC0), placeholders/ (icônes IA des fiches sans image, CC0), brand/ (logo du site), icons.svg (Tabler, MIT)
├── 404.html                    page introuvable, dans la langue de l'adresse
├── tools/
│   ├── build/build.js          point d'entrée : lance chaque section pour chaque langue
│   ├── build/lib/              data.js (faits, constantes, index), html.js (cartes, logos), icons.js, writer.js (pages, recherche, descriptions), tr.js (traductions des faits)
│   ├── build/sections/         un fichier par partie du site : home.js, about.js, vehicles.js, weapons.js, heists.js, places.js, guide-ipl.js, characters.js, missions.js, companies.js, gta-vi.js, fivem.js, uitexts.js
│   ├── build/data/             faits (*.json, fivem*.js) et textes longs (about/, gta-vi/, guide-ipl/, tutorials/)
│   ├── build/i18n/             <lang>.js (textes), cards.js (libellés des cartes et de l'interface), sections.js, pages.js, site.js (mise en page, recherche, 404), heists/<lang>.json
│   ├── build/i18n/data/        traductions des faits : en/ (source écrite par le build), <lang>/<dataset>.json
│   ├── build/templates/        search-data.json (modèle de l'index de recherche par langue)
│   ├── check-links.js          liens, ancres, cartes, menus, chaque page dans chaque langue
│   ├── check-i18n.js           traductions : clés manquantes, tout texte visible resté en anglais, pages sans traduction (noms autorisés : i18n-allow.js)
│   ├── i18n-missing.js         ce qu'il reste à traduire, par langue (et --scaffold pour les traducteurs)
│   └── lib/visible-text.js     les textes qu'un lecteur voit sur une page (utilisé par check-i18n.js)
├── .github/                    workflow Pages, modèles d'issue et de PR, financement
├── docs/                       notes de maintenance (RELEASE-POST.md), hors du site
├── CHANGELOG.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md, THIRD-PARTY-NOTICES.md, LICENSE
└── package.json                npm run build = génération + vérifications (aucune dépendance)
```

## Ajouter une page

1. **Les sections générées** (véhicules, marques, armes, lieux, personnages, missions, entreprises, braquages) viennent de `tools/build/data/*.json` et de `tools/build/i18n/<lang>.js`. Modifiez les données ou les textes, puis lancez `npm run build` (génération + vérifications). Les pages marquées `generated: true` sont réécrites par le build ; les autres pages ne sont jamais touchées.
2. **Une page écrite à la main** va dans le dossier de sa catégorie, avec un nom de fichier anglais en minuscules (`my-topic.md`) et cet en-tête :
   ```yaml
   ---
   title: My topic
   parent: Places          # titre de la page de la catégorie, dans la même langue
   grand_parent: GTA V     # seulement quand la catégorie est sous une autre page
   lang: en
   ---
   ```
   Une page d'attente que vous commencez à remplir à la main : retirez d'abord sa ligne `generated: true`.
3. **Chaque page existe dans chaque langue**, au même chemin : `gta-v/places/my-topic.md`, `languages/fr/gta-v/places/my-topic.md`, `languages/de/gta-v/places/my-topic.md`… (un dossier par langue de `_config.yml` ; les pages traduites ont besoin de `permalink: /<code>/gta-v/places/my-topic.html` pour que leur adresse reste `/<code>/…`). Traduisez le texte, les titres et les libellés ; ne traduisez jamais les noms de code (classes de véhicules, noms de modèle, hash, noms des DLC, groupes d'armes, noms de fichiers et ancres).
4. **La navigation se fait par cartes**, pas par tableaux : mettez une liste `cards:` dans l'en-tête et `{% include cards.html items=page.cards %}` dans le texte. Chaque carte prend `title`, `url` (chemin du site), `image` (adresse liée ou `/assets/images/...`), `fit` (`cover`, `contain`, `logo`, `icon`), `text`, `badge`. Les tableaux servent aux vraies données.
5. **Reliez tout** : une classe renvoie à sa page du catalogue, une marque à sa page, un véhicule à `catalogue/<classe>.md#<nom de modèle>`, une arme à `weapons/<catégorie>.md#<hash en minuscules>`. Même logique pour les catégories à venir : une page ou une ancre par élément, liée à chaque mention.
6. **Des faits, toujours sourcés** : noms, nombres, listes, dans nos propres mots, avec un lien et la date de consultation. Ne copiez jamais de longs textes, ne stockez jamais d'image de Rockstar ou d'un wiki : mettez un lien.
7. Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour toutes les règles. Lancez `npm run build` (liens, ancres, cartes, menus, traductions), puis faites un commit avec un message en anglais.

**Ajouter une langue :** ajoutez-la sous `languages:` dans `_config.yml`, copiez `tools/build/i18n/en.js` en `<code>.js` et traduisez-le, ajoutez une entrée `<code>` à `cards.js`, `sections.js`, `site.js` et aux autres tables, et un `heists/<code>.json`, lancez le build, puis traduisez les textes des faits (voir ci-dessous) et les pages écrites à la main sous `languages/<code>/`.

## Traduire le site

Chaque page existe dans les 14 langues et tout ce qu'un lecteur voit est traduit : titres, libellés, cartes, paragraphes, cellules de tableau, textes des images, menu, recherche et aperçus de liens. Seuls les noms propres restent comme dans le jeu (véhicules, armes, marques, personnages, lieux, missions, braquages, noms des DLC), avec les noms de code (noms de modèle, hash, classes, identifiants de métier et de grade des frameworks).

| Quoi | Où |
|---|---|
| Interface (titres, libellés, textes des cartes) | `tools/build/i18n/<code>.js`, `cards.js`, `sections.js`, `pages.js`, `orgs.js`, `orgs-sub.js`, `site.js`… (une valeur par langue) |
| Textes des faits (résumés, métiers, types d'entreprise, récompenses et médailles d'or des missions, faits de GTA VI, descriptions FiveM…) | `tools/build/i18n/data/<code>/<dataset>.json`, mêmes clés que la source anglaise `tools/build/i18n/data/en/<dataset>.json` |
| Textes longs (pages GTA VI, guide des IPL, tutoriels FiveM) | `<nom>.<code>.md` à côté de `<nom>.en.md` dans `tools/build/data/gta-vi/`, `guide-ipl/` et `tutorials/` |

Les fichiers anglais de `tools/build/i18n/data/en/` sont écrits par le build à partir des données : ne les modifiez jamais à la main. Une clé s'écrit `<dataset>.<id>.<champ>` (`jobs.hunting.summary`) ; une entrée `@<clé>` à côté est une indication pour le traducteur, pas un texte. Gardez tels quels le Markdown, le code entre accents graves et les noms du jeu.

```sh
node tools/i18n-missing.js                  # ce qu'il reste, par langue
node tools/i18n-missing.js de               # une langue : datasets et fichiers Markdown restants, avec le nombre de mots
node tools/i18n-missing.js de --keys        # chaque clé manquante
node tools/i18n-missing.js de --scaffold    # ajoute les clés manquantes, vides, à tools/build/i18n/data/de/*.json
```

Une clé manquante ou vide retombe sur l'anglais et sa page affiche une courte note. `node tools/check-i18n.js` (lancé par `npm run build` et avant chaque déploiement) échoue sur tout texte anglais resté sur une page traduite, sauf les noms et les textes encore listés par `i18n-missing.js` : cette liste doit finir vide.

## Crédits et sources

| Quoi | Source | Conditions |
|---|---|---|
| Faits sur les marques, les fabricants d'armes, les braquages | [GTA Wiki](https://gta.fandom.com/) (Fandom), lu par son API | Le texte du wiki est sous [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) ; nous ne reprenons que des faits, dans nos propres mots |
| Noms de modèle, hash, DLC, composants et teintes des armes | [Documentation FiveM](https://docs.fivem.net/docs/game-references/) | Des faits ; images liées, non stockées |
| Images des véhicules et des armes | Documentation FiveM (Cfx.re / Rockstar Games) | © Rockstar Games, liées depuis la source |
| Logos des marques, logo de GTA V, images des braquages | GTA Wiki (Fandom), pages des fichiers liées sur chaque page | © Rockstar Games, liées depuis la source |
| Illustrations des catégories | Générées par IA (ChatGPT) pour ce projet | CC0 1.0, pas des œuvres de Rockstar |
| Icônes de remplacement (fiches sans image) | Générées par IA (ChatGPT) pour ce projet | CC0 1.0 |
| Icônes de l'interface | [Tabler Icons](https://tabler.io/icons) | MIT, voir [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md) |
| Logos GitHub et Discord | [Simple Icons](https://simpleicons.org) | Marques de leurs propriétaires, utilisées selon leurs règles |
| Badges | [shields.io](https://shields.io) (sans cookies), compteur de visites [hits.sh](https://hits.sh) dans ce README seulement | |

Chaque page cite ses sources et la date de consultation.

## Aide et soutien

- **Question ou donnée manquante :** ouvrez un ticket sur notre [Discord](https://discord.gg/DrSNm7w7tP).
- **Erreur dans une page :** [ouvrez une issue](https://github.com/Skyrise-Off/disdev-gta-docs/issues/new/choose).

Si DisDev GTA Docs vous fait gagner du temps, une étoile aide d'autres développeurs à le trouver. Vous pouvez aussi soutenir notre travail gratuit sur [Patreon](https://www.patreon.com/disdevoff) : c'est facultatif, et la documentation reste gratuite et ouverte à tous.

## Plus de DisDev

Des projets gratuits et open source, de la même équipe :

- [DisDev IPL](https://github.com/Skyrise-Off/disdev-ipl) : tous les intérieurs et états de carte de GTA V et GTA Online dans une seule ressource FiveM gratuite (MIT).
- [DisDev Item Images](https://github.com/Skyrise-Off/disdev-item-images) : icônes d’objets gratuites pour les inventaires FiveM (CC0).
- [DisDev GTA5 Minigames](https://github.com/Skyrise-Off/disdev-gta5-minigames) : les minijeux de GTA V (piratage, perçage, coffre-fort) pour les développeurs FiveM (MIT).
- [DisDev ox_target](https://github.com/Skyrise-Off/disdev-ox-target) : invites de proximité pour ox_target : approchez-vous et appuyez sur E (MIT).
- [DisDev Vehicles](https://github.com/Skyrise-Off/disdev-vehicles) : clés, verrouillage, portes, sièges, coffres, vol et carburant pour les véhicules FiveM (MIT).

## Conformité

- **Site de fan, non commercial.** DisDev GTA Docs n'est ni affilié, ni approuvé, ni sponsorisé, ni soutenu par Rockstar Games ou Take-Two Interactive. Grand Theft Auto, GTA V et les noms, logos et images associés sont des marques et/ou © de Take-Two Interactive / Rockstar Games. Le site n'a pas de publicité et ne vend rien.
- **Les contenus de Rockstar** (images, logos) sont seulement liés depuis leurs sites d'origine, jamais stockés dans ce dépôt et jamais couverts par notre licence CC0. Les ayants droit peuvent en demander le retrait par une issue ou par le salon des tickets du Discord ; nous retirons sur demande.
- **L'hébergement** respecte les [conditions d'utilisation de GitHub](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), ses [règles d'usage acceptable](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) et les [limites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) (dépôt et site bien en dessous de 1 Go).

## Sécurité

Le site est statique (GitHub Pages) et ne stocke aucune donnée sur ses lecteurs. Pour signaler un problème en privé, voir [SECURITY.md](SECURITY.md).

## Licence

Tout ce que nous avons écrit est sous **[CC0 1.0 Universal](LICENSE)** (dédicace au domaine public) : les textes, les fichiers de données de `tools/build/data/`, les outils de génération et de vérification, et les illustrations des cartes générées par IA (`assets/images/cards/`). Copiez, modifiez et réutilisez-les librement, pour tout usage, commercial ou non, sans attribution.

Non couverts : les images liées (photos de véhicules et d'armes de la documentation FiveM, logos et images du GTA Wiki), les noms et marques du jeu (Rockstar Games et leurs propriétaires), les icônes Tabler (MIT) et les logos GitHub et Discord (leurs propriétaires). Voir [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md).

<div align="center">
<sub>Non affilié à Rockstar Games ni à Take-Two Interactive, ni approuvé par eux.</sub>
</div>
