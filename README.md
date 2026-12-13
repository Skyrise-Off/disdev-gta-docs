<div align="center">

<img src="assets/images/cards/gta-v.webp" alt="GTA Dev Docs: documentation for FiveM and GTA developers" width="100%">

<br>

[![Website](https://img.shields.io/badge/website-online-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/)
[![Languages](https://img.shields.io/badge/languages-14-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/fr/)
[![Vehicles](https://img.shields.io/badge/vehicles-921-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/gta-v/vehicles/catalogue/)
[![Weapons](https://img.shields.io/badge/weapons-113-7C3AED?style=for-the-badge)](https://skyrise-off.github.io/gta-docs/gta-v/weapons/)
[![License: CC0-1.0](https://img.shields.io/badge/license-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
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

**Documentation for developers of FiveM scripts and GTA mods, about the GTA games, starting with GTA V. Facts and links, every source cited.**

[Website](https://skyrise-off.github.io/gta-docs/) · [What's inside](#whats-inside) · [Add a page](#add-a-page) · [License](#license) · [Français](README.fr.md)

</div>

> [!NOTE]
> Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto, GTA V, GTA Online and every name quoted belong to their owners.

## What's inside

Browse it on the website: every level is a grid of cards, down to the vehicle or weapon you are looking for.

- **Vehicle catalogue.** All 921 vehicles of GTA V and GTA Online, one page per class, each with its picture, display name, model name, hash, DLC, brand and trunk facts (front, rear or no trunk; `trunk` field of `vehicles.json` for scripts). Every vehicle has its own anchor (`super.html#adder`).
- **Vehicle brands.** 65 brands with logo, real-world inspiration, games and model list, plus the brands of the other GTA games.
- **Weapons.** 113 weapons by category with hash, model, DLC and game group, and the weapon manufacturers (Hawk & Little, Shrewsbury, Vom Feuer, Coil).
- **Weapon components and tints.** Every weapon has its own page: components by type (component name, hash, other weapons that accept it) and tints with their index.
- **Heists.** All 22 heists of GTA V story mode and GTA Online, from The Jewel Store Job to The Kortz Center Heist: update, year, setups, players, location, approaches, crew, linked vehicles and weapons.
- **Everything is cross-linked.** A class, a brand, a model or a weapon always links to its page or card.
- **14 languages.** English (default), Français, Deutsch, Español, Português (Brasil), Nederlands, Polski, Türkçe, Italiano, Čeština, Svenska, Dansk, Română, Magyar. Same pages, same URLs and anchors; code names (classes, model names, hashes, DLC) stay in English everywhere.
- **Places.** The 97 map zones (name returned by `GET_NAME_OF_ZONE`, display name, centre), 385 interiors with their DLC pack and position, and the 895 IPLs by update (name and position with copy buttons, interior, DLC pack) with how to load them (`RequestIpl`, `RemoveIpl`, `IsIplActive`).
- **Characters.** The three protagonists and the 1,109 ped models of the game by group, with hash, ped type, DLC pack and picture.
- **Missions.** One page per GTA V story mission (73), side mission (12) and Strangers and Freaks mission (66): giver, characters, location, unlock, rewards, gold medal objectives and the game script name (`armenian1`…, checked in the decompiled scripts); the 234 GTA Online contact missions by contact.
- **Companies.** 605 in-game businesses by kind, as cards with logo, type, games, locations, real-world parody and stock ticker; a page for the 68 companies with a ticker or a known model.
- **Brands.** Vehicle brands, weapon manufacturers and 183 product brands by kind (fashion, drinks, food, tobacco, electronics, tuning…), one page per brand.

## Website

**https://skyrise-off.github.io/gta-docs/** (English; other languages under `/<code>/`, e.g. [`/fr/`](https://skyrise-off.github.io/gta-docs/fr/), [`/de/`](https://skyrise-off.github.io/gta-docs/de/), [`/pt-br/`](https://skyrise-off.github.io/gta-docs/pt-br/))

> [!NOTE]
> The translations other than English and French are machine-assisted. Corrections are welcome: edit `tools/build/i18n/<code>.js` and open a pull request.

Built with Jekyll and the [Just the Docs](https://just-the-docs.com/) theme on GitHub Pages, with search, breadcrumbs and a language menu.

## How it is organised

```
gta-docs/
├── index.md, gta-v/            English site (default language)
├── languages/<code>/           the 13 other languages, same paths; public URL /<code>/…
├── _includes/                  cards.html (card grid), language switcher, per-language navigation, theme overrides
├── _sass/                      custom/custom.scss (cards, logos, lightbox…), color_schemes/ (purple accent per theme)
├── assets/js/                  gtadocs.js (copy, theme, lightbox, prefetch), search-<lang>.json, theme script override
├── assets/images/              cards/ (AI illustrations, CC0), brand/ (site logo), icons.svg (Tabler, MIT)
├── tools/
│   ├── build/build.js          entry point: runs every section for every language
│   ├── build/lib/              data.js (facts, constants, indexes), html.js (cards, logos), icons.js, writer.js (pages, search)
│   ├── build/sections/         home.js, vehicles.js, weapons.js, heists.js, places.js, characters.js, missions.js, companies.js, uitexts.js
│   ├── build/data/             facts (*.json)
│   ├── build/i18n/             <lang>.js (texts), cards.js (card and UI labels), sections.js (places, characters, companies, brands, trunk facts), pages.js (mission, company, brand and IPL pages), heists/<lang>.json
│   ├── build/templates/        search-data.json (per-language search index template)
│   └── check-links.js          links, anchors, cards, menus, every page in every language
├── CHANGELOG.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, THIRD-PARTY-NOTICES.md, LICENSE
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

**Add a language:** add it under `languages:` in `_config.yml`, copy `tools/build/i18n/en.js` to `<code>.js` and translate it, add a `<code>` entry to `cards.js` and `sections.js` and a `heists/<code>.json`, run the build, then translate the hand-written pages under `languages/<code>/`.

## Credits and sources

| What | Source | Terms |
|---|---|---|
| Facts on brands, weapons makers, heists | [GTA Wiki](https://gta.fandom.com/) (Fandom), read through its API | Wiki text is [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); we only restate facts in our own words |
| Model names, hashes, DLC, weapon components and tints | [FiveM documentation](https://docs.fivem.net/docs/game-references/) | Facts; pictures linked, not stored |
| Vehicle and weapon pictures | FiveM documentation (Cfx.re / Rockstar Games) | © Rockstar Games, linked from the source |
| Brand logos, GTA V logo, heist pictures | GTA Wiki (Fandom), file pages linked on each page | © Rockstar Games, linked from the source |
| Category illustrations | Generated with AI (ChatGPT) for this project | CC0 1.0, not Rockstar artwork |
| Interface icons | [Tabler Icons](https://tabler.io/icons) | MIT, see [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md) |
| GitHub and Discord glyphs | [Simple Icons](https://simpleicons.org) | Trademarks of their owners, used per their brand guidelines |
| Badges | [shields.io](https://shields.io) (no cookies), visitor counter [hits.sh](https://hits.sh) in this README only | |

Each page cites its sources and the date they were consulted.

## Compliance

- **Fan-made and non-commercial.** GTA Dev Docs is not affiliated with, approved, sponsored or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto, GTA V and related names, logos and images are trademarks and/or © Take-Two Interactive / Rockstar Games. The site has no ads and sells nothing.
- **Rockstar material** (pictures, logos) is only linked from its source sites, never stored in this repository and never covered by our CC0 licence. Rights holders can ask for removal through an issue or the Discord ticket channel; we remove on request.
- **Hosting** follows the [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), [Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) and [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) (repository and site far under 1 GB).

## License

Everything we wrote is released under **[CC0 1.0 Universal](LICENSE)** (public domain dedication): the texts, the data files in `tools/build/data/`, the build and check tools, and the AI-generated card illustrations in `assets/images/cards/`. Copy, change and reuse them for any purpose, commercial or not, with no attribution needed.

Not covered: the linked images (vehicle and weapon pictures from the FiveM documentation, logos and pictures from the GTA Wiki), the names and brands of the game (Rockstar Games and their owners), the Tabler icons (MIT) and the GitHub and Discord logos (their owners). See [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md).

<div align="center">
<sub>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</sub>
</div>
