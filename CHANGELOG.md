# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-12

### Added
- Heists split in two sub-categories in the menu and on the Heists page: GTA V (story mode) and GTA Online, each a card page listing its heists.
- Purple accent in both themes (one token set per theme, AA contrast): links, active menu item, buttons, focus ring, card hover, toggles, back-to-top.
- `npm run build` rebuilds every page and runs the checks; build tools split into small modules (tools/build/lib, tools/build/sections).
- Picture lightbox: click a vehicle, weapon, heist picture or logo to open it larger with its name, key fields (copy buttons) and source credit; Esc, click outside or the close button to close, arrow keys to browse the page.
- Fast page changes: one small search index per language loaded on first use of the search box (was one 8 MB index parsed on every page), leaf pages (brands, classes, heists, manufacturers) reached through cards and breadcrumbs instead of the sidebar, deferred interface script, prefetch on hover, card artworks under 100 KB.
- Credits, sources and compliance sections in the README, THIRD-PARTY-NOTICES (Tabler Icons MIT notice, brand glyphs, Rockstar material), fan-made non-commercial disclaimer in the site footer.
- Website on GitHub Pages (Jekyll, Just the Docs theme) with card navigation at every level, search, breadcrumbs, dark theme by default with a light theme toggle, floating back-to-top button.
- 14 languages: English (default), Français, Deutsch, Español, Português (Brasil), Nederlands, Polski, Türkçe, Italiano, Čeština, Svenska, Dansk, Română, Magyar. Same paths and anchors in every language; code names stay in English.
- Vehicle catalogue: 921 vehicles of GTA V and GTA Online, one page per class (23 classes), each with picture, display name, model name, hash, DLC, brand and class, copy buttons for model and hash.
- Vehicle brands: 65 brands with logo, real-world inspiration, games and models; brands table; brands of the other GTA games.
- Weapons: 113 weapons in 10 categories, one page per weapon with components by type (component name, hash, weapons that share it) and tints with indicative swatches; all-components page; weapon manufacturers.
- Heists: 22 heists of GTA V story mode and GTA Online with update, year, setups, players, location, approaches, crew and links to vehicles and weapons.
- Category illustrations generated with AI (ChatGPT), icons (Tabler Icons, Simple Icons).
- Build tool (`tools/build/build.js`) generating every page from facts in `tools/build/data/` and texts in `tools/build/i18n/`; link checker (`tools/check-links.js`).
- CC0 1.0 licence for our texts, data, tools and illustrations.

[Unreleased]: https://github.com/Skyrise-Off/gta-docs/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/Skyrise-Off/gta-docs/releases/tag/v1.0.0
