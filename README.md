---
title: Accueil
nav_order: 1
permalink: /
cards:
  - title: GTA V
    url: /gta-v/
    image: https://docs.fivem.net/peds/player_one.webp
    text: GTA V et GTA Online
---

# GTA Docs

Base de connaissances sur l'univers Grand Theft Auto. Elle se remplit au fur et à mesure : quand on cherche une info sur le jeu, on la range ici pour la retrouver la prochaine fois.

{% include cards.html items=page.cards %}

> **Non-affiliation.** Ce dépôt n'est ni affilié, ni approuvé, ni soutenu par Rockstar Games ou Take-Two Interactive. Grand Theft Auto, GTA V, GTA Online et les noms cités appartiennent à leurs propriétaires. On n'y stocke aucun fichier du jeu, aucune image n'est copiée ici : seulement des faits et des liens.

**Images.** Les logos et les photos de véhicules sont affichés depuis leurs sites d'origine (documentation FiveM, GTA Wiki). Ils appartiennent à Rockstar Games et ne sont pas stockés dans ce dépôt.

## Organisation

```
gta-docs/
├── README.md                  ce fichier (accueil du site)
├── _config.yml                réglages du site GitHub Pages
├── _includes/cards.html       grille de cartes de navigation
├── _data/                     listes de cartes (marques, classes…)
├── _sass/custom/custom.scss   style des cartes et du catalogue
├── tools/check-links.js       vérification des liens et du menu
└── gta-v/                     GTA V et GTA Online
    ├── README.md              index
    ├── vehicules/             classes de véhicules
    │   ├── catalogue/         tous les véhicules avec image, une page par classe
    │   └── marques/           toutes les marques (tableau + une page par marque)
    ├── lieux/                 lieux, intérieurs, coordonnées
    ├── armes/                 armes et fabricants d'armes
    ├── personnages/           personnages et PNJ
    ├── entreprises-et-marques/  marques fictives hors véhicules (boissons, magasins, banques…)
    ├── missions-et-braquages/   missions, braquages, activités
    └── natives-et-donnees/    natives, listes de données du jeu, sources techniques
```

Un autre jeu (GTA IV, GTA VI…) aura son propre dossier à côté de `gta-v/` s'il en faut un.

## Ajouter une page

1. Choisir le dossier de la catégorie (en créer un seulement si aucune ne convient, avec son `README.md`, et l'ajouter à l'index `gta-v/README.md`).
2. Nom de fichier en minuscules, sans accent ni espace : `mon-sujet.md`.
3. En tête du fichier, le bloc qui place la page dans le menu du site :
   ```yaml
   ---
   title: Mon sujet
   parent: Lieux          # titre de la page de la catégorie
   grand_parent: GTA V    # seulement si la catégorie est elle-même sous une autre page
   ---
   ```
4. Une phrase qui dit ce qu'on y trouve, puis le contenu. Mettre le lien de la page dans le `README.md` du dossier (liens relatifs vers les fichiers `.md` : ils marchent sur GitHub et sur le site).
5. **Liens croisés, partout (règle pour toutes les pages)** :
   - chaque nom de **classe** de véhicule renvoie à sa page du catalogue : `[Supersportives](gta-v/vehicules/catalogue/super.md)` ;
   - chaque nom de **marque** renvoie à sa page : `[Truffade](gta-v/vehicules/marques/truffade.md)` ;
   - chaque **modèle** cité renvoie à sa fiche du catalogue, l'ancre est le nom de spawn : `[Adder](gta-v/vehicules/catalogue/super.md#adder)` ;
   - même logique pour les futures catégories (lieu, arme, personnage… : une page ou une ancre par élément, et on la lie à chaque mention).
6. **Navigation par cartes, à chaque niveau** : une page qui mène à d'autres pages affiche une grille de cartes (image, titre, petit texte, compteur), pas un tableau. Les tableaux restent pour les vraies données, dans les pages finales.
   - Liste courte : la mettre dans l'en-tête de la page, puis `{% raw %}{% include cards.html items=page.cards %}{% endraw %}` dans le texte :
     ```yaml
     cards:
       - title: Véhicules
         url: /gta-v/vehicules/          # adresse du site (permalink ou chemin .html)
         image: https://docs.fivem.net/vehicles/adder.webp   # image liée, jamais copiée
         fit: cover                      # cover (photo), logo (fond blanc) ou icon (fond sombre)
         text: Catalogue, marques, classes
         badge: 921 véhicules            # facultatif
     ```
   - Liste longue ou générée : un fichier `_data/<nom>.yml` avec les mêmes champs, puis `{% raw %}{% include cards.html items=site.data.<nom> size="small" %}{% endraw %}`.
   - Sans image adaptée : `emoji: <caractère>` à la place de `image`.
7. Vérifier : `node tools/check-links.js` (liens, ancres et menu), puis un commit par sujet, message en anglais.

## Site web

Le dépôt est prêt pour GitHub Pages : Jekyll avec le thème [Just the Docs](https://just-the-docs.com/) (`_config.yml`), menu latéral qui suit les dossiers, recherche intégrée. Les `README.md` servent de page d'accueil de chaque dossier (`permalink` dans leur en-tête). Aperçu local, si Ruby est installé : `bundle install` puis `bundle exec jekyll serve`.

## Règles des sources

- **Des faits, dans nos mots.** Noms, chiffres, coordonnées, listes : oui. Jamais de long texte copié depuis le wiki ou un autre site.
- **Toujours la source** : un lien et la **date de consultation** (AAAA-MM-JJ) pour chaque info.
- **Aucune image copiée** dans le dépôt : on l'affiche depuis son site d'origine (balise `<img>`) avec la source à côté.
- **Rien d'inventé.** Si une info n'est pas sûre, l'écrire (« à vérifier en jeu »).
- Sources habituelles : [GTA Wiki (Fandom)](https://gta.fandom.com/) (via son API `https://gta.fandom.com/api.php`), les données du jeu, la documentation Cfx.re et les natives.

Les textes sont en français, les noms du jeu restent en anglais.
