<div align="center">

<img src=".github/assets/cover.webp" alt="DisDev GTA Docs: documentation for FiveM and GTA developers" width="100%">

# DisDev GTA Docs

**Documentation for FiveM developers: GTA V game data and FiveM essentials, every source cited, free to reuse (CC0).**

[![Release](https://img.shields.io/github/v/release/Skyrise-Off/disdev-gta-docs?style=for-the-badge&color=7C3AED&label=release)](https://github.com/Skyrise-Off/disdev-gta-docs/releases/latest)
[![License](https://img.shields.io/badge/license-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-join%20us-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/DrSNm7w7tP)
[![Patreon](https://img.shields.io/badge/Patreon-support-F96854?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/disdevoff)

[Website](https://skyrise-off.github.io/disdev-gta-docs/) · [What's inside](#whats-inside) · [Use the data](#use-the-data) · [Add a page](#add-a-page) · [Translate](#translate-the-site) · [License](#license) · [Français](README.fr.md)

</div>

> [!NOTE]
> Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto, GTA V, GTA Online and every name quoted belong to their owners.

## Contents

- [What's inside](#whats-inside)
- [Website](#website)
- [Use the data](#use-the-data)
- [How it is organised](#how-it-is-organised)
- [Add a page](#add-a-page)
- [Translate the site](#translate-the-site)
- [Credits and sources](#credits-and-sources)
- [Help and support](#help-and-support)
- [More from DisDev](#more-from-disdev)
- [Compliance](#compliance)
- [Security](#security)
- [License](#license)

## What's inside

Browse it on the website: every level is a grid of cards, down to the vehicle or weapon you are looking for.

- **FiveM.** The frameworks (ESX Legacy, QBCore, Qbox, ox_core, with ND and vRP in short) side by side with their API, accounts, events and tables; the libraries scripts call (ox_lib, oxmysql, PolyZone…) and the ready-to-use resources (ox_inventory, ox_target, ox_doorlock, pma-voice…), each with a DisDev group for our free public ones; developer tools; the basics (resource structure, `fxmanifest.lua`, state bags, OneSync, NUI, `server.cfg`, game builds, a full `sv_enforceGameBuild` page with every build and what it adds, Asset Escrow); 12 step-by-step tutorials (install a server on Windows or Linux, the database, a framework, resources, vehicles, maps and MLOs, clothing, streaming limits, asset tools, updates, basic security).
- **Vehicle catalogue.** All 921 vehicles of GTA V and GTA Online, one page per class and an "All vehicles" page with search and filters, each with its picture, display name, model name, hash, DLC, brand, energy (electric from the game flag `FLAG_IS_ELECTRIC`, no engine for bicycles, trailers and train cars, petrol for the others; `fuel` field) and trunk facts (front, rear or no trunk, measured in game on build 3889; `trunk` field of `vehicles.json` for scripts). Every vehicle has its own anchor (`super.html#adder`).
- **Vehicle brands.** 65 brands with logo, real-world inspiration, games and model list, plus the brands of the other GTA games.
- **Weapons.** 113 weapons by category with hash, model, DLC and game group, and the weapon manufacturers (Hawk & Little, Shrewsbury, Vom Feuer, Coil).
- **Weapon components and tints.** Every weapon has its own page: components by type (component name, hash, other weapons that accept it) and tints with their index.
- **Heists.** All 22 heists of GTA V story mode and GTA Online, from The Jewel Store Job to The Kortz Center Heist: update, year, setups, players, location, approaches, crew, linked vehicles and weapons.
- **GTA VI.** Its own section, with no link to the GTA V pages: release and platforms, the regions of Leonida and Vice City, the characters presented by Rockstar, the groups, services and jobs Rockstar shows (official pages only), gameplay, and a vehicle catalogue (classes, cards, brands) taken from the GTA Wiki, with a sources page and consultation dates. Facts with a public source only; rumours are left out.
- **About and contributing.** One page for what the site is, its sources and licences, the non-affiliation notice and how to help ([`about.md`](about.md)).
- **Everything is cross-linked.** A class, a brand, a model or a weapon always links to its page or card.
- **14 languages.** English (default), Français, Deutsch, Español, Português (Brasil), Nederlands, Polski, Türkçe, Italiano, Čeština, Svenska, Dansk, Română, Magyar. Same pages, same URLs and anchors, every text a reader sees in the page's language; only proper names (vehicles, weapons, brands, characters, places, missions, heists, DLC names) and code names (classes, model names, hashes, framework job and grade ids) stay as in the game. Each page tells search engines about its other languages (`hreflang`).
- **Places.** The 97 map zones (name returned by `GET_NAME_OF_ZONE`, display name, centre), the 895 IPLs by update (map files loaded with , sections by kind of place, live search and filters), and on their own page the 296 interiors no IPL holds (rooms already in the map, used with their interior id and entity sets). Cards show a picture of the place when known, name and position with copy buttons, interior, DLC pack, and a small map of the position, with how to load IPLs (`RequestIpl`, `RemoveIpl`, `IsIplActive`).
- **Gangs, factions and jobs.** 28 sheets, in sub-categories (street gangs, cartels, clubs, services, private security…), for the gangs (Families, Ballas, Vagos, Marabunta, Aztecas, Lost MC, Triads, Madrazo Cartel…), the services (LSPD, Sheriff, Highway Patrol, FIB, IAA, NOOSE, Rangers, Prison Authority, Coast Guard, fire, EMS, Army) and the private security companies: ped models, vehicles, areas linked to the map zones, stations with the coordinates we have, enemies and allies, and the relationship group the game data gives their peds. One page per job (jobs shown by the game and roleplay jobs by domain) with a reference table of the default jobs and gangs of ESX Legacy, QBCore and Qbox (read in their public code, with the commit) and roleplay ideas that link a job to vehicles and peds. Vehicle and ped cards say which group uses them.
- **Characters.** The three protagonists and the 1,109 ped models of the game by group, with hash, ped type, DLC pack and picture.
- **Missions.** One page per GTA V story mission (73), side mission (12) and Strangers and Freaks mission (66): giver, characters, location, unlock, rewards, gold medal objectives and the game script name (`armenian1`…, checked in the decompiled scripts); the 234 GTA Online contact missions by contact.
- **Companies.** 605 in-game businesses in 64 single categories (banks, restaurants, gas stations, airlines…), as cards with logo, type, games, locations, real-world parody and stock ticker; a page for the 68 companies with a ticker or a known model.
- **Brands.** Vehicle brands, weapon manufacturers and 183 product brands in 14 kinds (clothing, jewelry and watches, cosmetics, food, soft drinks, alcohol, tobacco, electronics, vehicle parts…), one page per brand.

## Website

**https://skyrise-off.github.io/disdev-gta-docs/** (English; other languages under `/<code>/`, e.g. [`/fr/`](https://skyrise-off.github.io/disdev-gta-docs/fr/), [`/de/`](https://skyrise-off.github.io/disdev-gta-docs/de/), [`/pt-br/`](https://skyrise-off.github.io/disdev-gta-docs/pt-br/))

> [!NOTE]
> The translations other than English and French are machine-assisted. Corrections are welcome: see [Translate the site](#translate-the-site) and open a pull request.

Built with Jekyll and the [Just the Docs](https://just-the-docs.com/) theme on GitHub Pages, with search, breadcrumbs and a language menu.

## Use the data

Every fact of the site comes from plain JSON files in [`tools/build/data/`](tools/build/data). Read them straight from GitHub (raw URL) or copy them into your resource: they are CC0, no credit needed.

| File | Content | Main fields |
|---|---|---|
| `vehicles.json` | 921 vehicles | `spawn` (model name), `name`, `make`, `class` (0-22), `hash`, `dlc`, `fuel` (`electric`, `petrol` or `none`), `trunk`, `image` (true when the FiveM documentation has a picture), else `imageUrl` and `imageFile` (GTA Wiki) |
| `brands.json` | 65 vehicle brands | `slug`, `name`, `make`, `games`, `inspiration`, `logo`, `related` |
| `weapons.json` | 113 weapons | `hash` (`WEAPON_…`), `name`, `group`, `model`, `dlc`, `img` (picture URL; `imgFile` when it comes from the GTA Wiki) |
| `weapon-components.json` | components and tints, keyed by weapon hash | `components`, `tints` (index = position in the list) |
| `zones.json` | 97 map zones | `name` (`GET_NAME_OF_ZONE`), `label`, `center` |
| `interiors.json`, `ipls.json` | 385 interiors (89 held by an IPL), 895 IPLs | `name`, `dlc`, `positions` / `position` [x, y, z]; IPLs also `group`, `interior` |
| `peds.json` | 1,109 ped models | `model`, `hash`, `type`, `dlc`, `name`, `image` (true when the FiveM documentation has a picture), else `imageUrl` and `imageFile` (GTA Wiki) |
| `missions.json` | story, side, Strangers and Freaks, contact missions | `story`, `side`, `strangers`, `online` lists |
| `heists.json` | 22 heists | `slug`, `name`, `game`, `update`, `year`, `setups`, `players`, `location` |
| `groups.json` | 28 gangs, factions and private security companies | `slug`, `kind`, `name`, `type`, `color`, `areas` (`zone` = zone name of `zones.json`), `peds` (model names), `relationshipGroups`, `vehicles` (spawn names), `stations`, `interiors`, `enemies`, `allies`, `sources` |
| `jobs.json` | jobs shown by the game, jobs and gangs of ESX Legacy, QBCore and Qbox, roleplay ideas | `game`, `frameworks` (with the repository, commit and date read), `ideas` |
| `gta-vi-groups.json` | what Rockstar's official GTA VI pages show about groups, services and jobs | `sections` (each fact with its source), `left_out` |
| `companies.json`, `product-brands.json` | 605 companies, 183 product brands | `groups`: [{ `id`, `items` }] |
| `fivem.js` | frameworks, libraries, resources, tools, game builds | CommonJS module (`require`) |

The `trunk` field of a vehicle:

```json
{ "location": "rear", "front": false, "rear": true, "engine": "front", "person": null,
  "lids": ["bonnet", "boot"], "flags": [], "src": ["measured"] }
```

`location` is `front`, `rear`, `both`, `none`, `n/a` (aircraft, boats, trains, trailers) or `unknown`; `null` always means unknown, never guessed. `src` says where the answer comes from: `observed` (in-game observation), `measured` (bone positions measured in game, build 3889), `flags` (vehicles.meta), `type` (vehicle type).

The `fuel` field of a vehicle is `electric` when the game data flags the model `FLAG_IS_ELECTRIC` (26 vehicles), `none` for vehicles without an engine (bicycles and trailers by vehicle type, plus the train cars and the cable car; 45) and `petrol` for every other vehicle (850).

## How it is organised

```
disdev-gta-docs/
├── index.md, about.md, gta-v/, gta-vi/, fivem/    English site (default language)
├── languages/<code>/           the 13 other languages, same paths; public URL /<code>/…
├── _includes/                  cards.html (card grid), language switcher, per-language navigation, theme overrides
├── _sass/                      custom/custom.scss (cards, logos, lightbox…), color_schemes/ (purple accent per theme)
├── assets/js/                  gtadocs.js (copy, theme, lightbox, prefetch), search-<lang>.json, theme script override
├── assets/images/              cards/ (AI illustrations, CC0), placeholders/ (AI icons for entries without a picture, CC0), brand/ (site logo), icons.svg (Tabler, MIT)
├── tools/
│   ├── build/build.js          entry point: runs every section for every language
│   ├── build/lib/              data.js (facts, constants, indexes), html.js (cards, logos), icons.js, writer.js (pages, search, descriptions), tr.js (translations of the facts)
│   ├── build/sections/         one file per part of the site: home.js, about.js, vehicles.js, weapons.js, heists.js, places.js, guide-ipl.js, characters.js, missions.js, companies.js, gta-vi.js, fivem.js, uitexts.js
│   ├── build/data/             facts (*.json, fivem*.js) and page bodies (about/, gta-vi/, guide-ipl/, tutorials/)
│   ├── build/i18n/             <lang>.js (texts), cards.js (card and UI labels), sections.js (places, characters, companies, brands, trunk facts), pages.js (mission, company, brand and IPL pages), site.js (layout, search, 404), heists/<lang>.json
│   ├── build/i18n/data/        translations of the facts: en/ (source written by the build), <lang>/<dataset>.json
│   ├── build/templates/        search-data.json (per-language search index template)
│   ├── check-links.js          links, anchors, cards, menus, every page in every language
│   ├── check-i18n.js           translations: missing keys, every visible text left in English, pages without their translation (names allowed: i18n-allow.js)
│   ├── i18n-missing.js         what is left to translate, per language (and --scaffold for translators)
│   └── lib/visible-text.js     the texts a reader sees on a page (used by check-i18n.js)
├── .github/                    Pages workflow, issue and PR templates, funding
├── docs/                       maintainer notes (RELEASE-POST.md), not part of the site
├── CHANGELOG.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md, THIRD-PARTY-NOTICES.md, LICENSE
└── package.json                npm run build = build + check (no dependencies)
```

## Add a page

1. **Generated sections** (vehicles, brands, weapons, places, characters, missions, companies, heists) come from `tools/build/data/*.json` and `tools/build/i18n/<lang>.js`. Change the data or the texts, then run `npm run build` (build + checks). Pages marked `generated: true` are overwritten by the build; other pages are never touched.
2. **A hand-written page** goes in the folder of its category, with a lower-case English file name (`my-topic.md`) and this header:
   ```yaml
   ---
   title: My topic
   parent: Places          # title of the category page, in the same language
   grand_parent: GTA V     # only when the category sits under another page
   lang: en
   ---
   ```
   A stub page you start filling by hand: remove its `generated: true` line first.
3. **Every page exists in every language**, at the same path: `gta-v/places/my-topic.md`, `languages/fr/gta-v/places/my-topic.md`, `languages/de/gta-v/places/my-topic.md`… (one folder per language of `_config.yml`; translated pages need `permalink: /<code>/gta-v/places/my-topic.html` so their URL stays `/<code>/…`). Translate the prose, the titles and the labels; never translate code names (vehicle classes, model names, hashes, DLC names, weapon groups, file and anchor names).
4. **Navigation uses cards**, not tables: put a `cards:` list in the header and `{% include cards.html items=page.cards %}` in the text. Each card takes `title`, `url` (site path), `image` (linked URL or `/assets/images/...`), `fit` (`cover`, `contain`, `logo`, `icon`), `text`, `badge`. Tables are for real data only.
5. **Link everything**: a class name links to its catalogue page, a brand to its page, a vehicle to `catalogue/<class>.md#<model name>`, a weapon to `weapons/<category>.md#<hash in lower case>`. Same logic for future categories: one page or anchor per item, linked at every mention.
6. **Facts only, sources always**: names, numbers, lists, in our own words, with a link and the date consulted. Never copy long texts, never store an image from Rockstar or a wiki: link it.
7. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full rules. Run `node tools/check-links.js` (links, anchors, cards, menus, both languages), then commit with an English message.

**Add a language:** add it under `languages:` in `_config.yml`, copy `tools/build/i18n/en.js` to `<code>.js` and translate it, add a `<code>` entry to `cards.js`, `sections.js`, `site.js` and the other tables, and a `heists/<code>.json`, run the build, then translate the texts of the facts (see below) and the hand-written pages under `languages/<code>/`.

## Translate the site

Every page exists in the 14 languages, and everything a reader sees is translated: titles, labels, cards, paragraphs, table cells, picture texts, the menu, the search and the link previews. Only proper names stay as in the game (vehicles, weapons, brands, characters, places, missions, heists, DLC names) with the code names (model names, hashes, classes, framework job and grade ids).

| What | Where |
|---|---|
| Interface (titles, labels, card texts) | `tools/build/i18n/<code>.js`, `cards.js`, `sections.js`, `pages.js`, `orgs.js`, `orgs-sub.js`, `site.js`… (one value per language) |
| Texts of the facts (summaries, jobs, business types, mission rewards and gold medals, GTA VI facts, FiveM descriptions…) | `tools/build/i18n/data/<code>/<dataset>.json`, same keys as the English source `tools/build/i18n/data/en/<dataset>.json` |
| Long texts (GTA VI pages, IPL guide, FiveM tutorials) | `<name>.<code>.md` next to `<name>.en.md` in `tools/build/data/gta-vi/`, `guide-ipl/` and `tutorials/` |

The English files of `tools/build/i18n/data/en/` are written by the build from the data: never edit them by hand. A key is `<dataset>.<id>.<field>` (`jobs.hunting.summary`); an `@<key>` entry next to it is a hint for the translator, not a text. Keep the Markdown, the code in backticks and the names of the game as they are.

```sh
node tools/i18n-missing.js                  # what is left, per language
node tools/i18n-missing.js de               # one language: datasets and Markdown files left, with word counts
node tools/i18n-missing.js de --keys        # every missing key
node tools/i18n-missing.js de --scaffold    # adds the missing keys, empty, to tools/build/i18n/data/de/*.json
```

A missing or empty key falls back to English and its page shows a short note. `node tools/check-i18n.js` (run by `npm run build` and before every deploy) fails on any English text left on a translated page, except the names and the texts still listed by `i18n-missing.js`: that list must end empty.

## Credits and sources

| What | Source | Terms |
|---|---|---|
| Facts on brands, weapons makers, heists | [GTA Wiki](https://gta.fandom.com/) (Fandom), read through its API | Wiki text is [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); we only restate facts in our own words |
| Model names, hashes, DLC, weapon components and tints | [FiveM documentation](https://docs.fivem.net/docs/game-references/) | Facts; pictures linked, not stored |
| Vehicle and weapon pictures | FiveM documentation (Cfx.re / Rockstar Games) | © Rockstar Games, linked from the source |
| Brand logos, GTA V logo, heist pictures | GTA Wiki (Fandom), file pages linked on each page | © Rockstar Games, linked from the source |
| Category illustrations | Generated with AI (ChatGPT) for this project | CC0 1.0, not Rockstar artwork |
| Placeholder icons (entries without a picture) | Generated with AI (ChatGPT) for this project | CC0 1.0 |
| Interface icons | [Tabler Icons](https://tabler.io/icons) | MIT, see [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md) |
| GitHub and Discord glyphs | [Simple Icons](https://simpleicons.org) | Trademarks of their owners, used per their brand guidelines |
| Badges | [shields.io](https://shields.io) (no cookies), visitor counter [hits.sh](https://hits.sh) in this README only | |

Each page cites its sources and the date they were consulted.

## Help and support

- **Question or missing data:** open a ticket on our [Discord](https://discord.gg/DrSNm7w7tP).
- **Error in a page:** [open an issue](https://github.com/Skyrise-Off/disdev-gta-docs/issues/new/choose).

If DisDev GTA Docs saves you time, a star helps other developers find it. You can also support our free work on [Patreon](https://www.patreon.com/disdevoff): it is optional, and the documentation stays free and open for everyone.

## More from DisDev

Free and open source projects from the same team:

- [DisDev IPL](https://github.com/Skyrise-Off/disdev-ipl): every GTA V and GTA Online interior and map state in one free FiveM resource (MIT).
- [DisDev Item Images](https://github.com/Skyrise-Off/disdev-item-images): free item icons for FiveM inventories (CC0).
- [DisDev GTA5 Minigames](https://github.com/Skyrise-Off/disdev-gta5-minigames): the GTA V minigames (hacking, drilling, safe cracking) for FiveM developers (MIT).
- [DisDev ox_target](https://github.com/Skyrise-Off/disdev-ox-target): proximity prompts for ox_target: walk up and press E (MIT).
- [DisDev Vehicles](https://github.com/Skyrise-Off/disdev-vehicles): keys, locks, doors, seats, trunks, theft and fuel for FiveM vehicles (MIT).

## Compliance

- **Fan-made and non-commercial.** DisDev GTA Docs is not affiliated with, approved, sponsored or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto, GTA V and related names, logos and images are trademarks and/or © Take-Two Interactive / Rockstar Games. The site has no ads and sells nothing.
- **Rockstar material** (pictures, logos) is only linked from its source sites, never stored in this repository and never covered by our CC0 licence. Rights holders can ask for removal through an issue or the Discord ticket channel; we remove on request.
- **Hosting** follows the [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), [Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) and [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) (repository and site far under 1 GB).

## Security

The site is static (GitHub Pages) and stores no data about its readers. To report a problem privately, see [SECURITY.md](SECURITY.md).

## License

Everything we wrote is released under **[CC0 1.0 Universal](LICENSE)** (public domain dedication): the texts, the data files in `tools/build/data/`, the build and check tools, and the AI-generated card illustrations in `assets/images/cards/`. Copy, change and reuse them for any purpose, commercial or not, with no attribution needed.

Not covered: the linked images (vehicle and weapon pictures from the FiveM documentation, logos and pictures from the GTA Wiki), the names and brands of the game (Rockstar Games and their owners), the Tabler icons (MIT) and the GitHub and Discord logos (their owners). See [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md).

<div align="center">
<sub>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</sub>
</div>
