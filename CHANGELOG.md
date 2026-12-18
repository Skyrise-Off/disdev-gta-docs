# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- GTA VI Weapons built like GTA V: one card per weapon in each category (picture frame, maker, where to get it, confidence) and one sheet per weapon (66).
- GTA VI Missions built like GTA V: one card per mission in each chapter and one sheet per mission (91), summary still folded.
- Picture slots on final file names (`assets/images/vi/weapons/<id>.webp`, `assets/images/vi/missions/<id>.webp`); a card without its picture keeps its frame on the neutral background, no stand-in picture.

### Fixed
- GTA VI: the Missions, Weapons and For developers cards (and the chapters, weapon categories and groups pages) now carry their icon like GTA V; the shared Gameplay picture no longer stands in for the weapon categories.
- GTA VI groups pages: each page has its own description instead of the site one.

## [2.11.0] - 2026-12-18

### Added
- GTA VI: own pictures (style B) for the Missions and For developers cards, the five mission chapters, and the 70 gangs, services and jobs.

### Changed
- "All vehicles": the energy filter is a menu like the class, brand and update filters (same look, "All energies" in the 14 languages); the four menus sit in a 2 × 2 grid.
- "All vehicles": the update menu lists the updates from the oldest (base game) to the newest, by release date (`released` in `tools/build/data/dlc-packs.json`, with its sources). An update without a date stops the build.

### Fixed
- Obey Omnis e-GT: trunk at the front and at the rear (seen in game); a person fits in the rear one (`person` field).

## [2.10.0] - 2026-12-18

### Added
- "All vehicles" page, first entry of the GTA V Vehicles menu: the 921 vehicle cards on one page with a search (name, model, brand), energy chips (petrol, electric, no engine), class, brand and update menus, a live count and a reset button. The address keeps the filters, so a filtered list can be shared. The cards are drawn in the browser from one shared file, `assets/data/vehicles-all.json`, and look like the catalogue cards.
- Whole site in 14 languages: English plus French, German, Spanish, Brazilian Portuguese, Dutch, Polish, Turkish, Italian, Czech, Swedish, Danish, Romanian and Hungarian. Every page exists in every language.
- New texts of the "All vehicles" page translated in the 13 languages.
- Translation of the facts, field by field: `tools/build/i18n/data/<code>/<dataset>.json` (same keys as the English source written by the build in `data/en/`, with hints for translators), and one Markdown file per language for the GTA VI pages, the IPL guide and the FiveM tutorials. A page whose texts still fall back to English says so in a short note, only while one does.
- `node tools/i18n-missing.js [code] [--keys|--scaffold]`: what is left to translate in each language, with word counts.
- Layout texts in every language: skip link, search with no result, copy button, menu, breadcrumb and navigation labels, side menu footer, table of contents, home page picture texts, and a 404 page in the language of the address.
- Each page gives search engines its `<html lang>` from the server, a description and `og:locale` in its language, and its other languages (`hreflang`).
- Complete French README.

### Changed
- "Base game" on vehicle and weapon cards, the picture credit of the heist pages, gang colours, and the money accounts and tables of the FiveM frameworks are translated.
- `tools/check-i18n.js` now reads every visible text of every page and fails on English left on a translated page; names come from the data and `tools/i18n-allow.js` holds the few words a language writes like English. Texts waiting for a translation are accepted until they are translated. The deploy runs this check before building the site.
- Menus and pages of the translated sites no longer mix up a GTA V page with a GTA VI page of the same title (the parent link of the GTA V job pages pointed to the GTA VI groups).

### Fixed
- The energy icon on the vehicle pictures took the link colour of the site icons; it is now white (petrol) and yellow (electric) as intended.
- Typos in the data taken from the GTA Wiki (Psychology, Company, perfume, Electronic) and in the IPL guide ("Five" recipes, a duplicated source line).

## [2.9.2] - 2026-12-18

### Changed
- Vehicle cards no longer show the "Used by" line (gangs, factions and jobs). The enlarged view of the vehicle still lists them, and the vehicle lists of the group and job pages are unchanged.
- Vehicle class pages no longer repeat the "Back to the catalogue · All brands" line under the title: the side menu and the breadcrumb already lead there.

## [2.9.1] - 2026-12-18

### Changed
- Vehicle energy is shown as a small round icon at the top right of the picture (lightning: electric, fuel pump: petrol) instead of an extra line on the card; vehicles without an engine have no icon. The tooltip and the accessible label give the energy and the rule; the enlarged view still lists it with the other fields.

## [2.9.0] - 2026-12-17

### Added
- Gangs, factions and jobs now follow the same path everywhere: category, sub-category (cards), card, own page. Gangs: street gangs, cartels and mafias, motorcycle clubs, cults and other groups. Factions: police and sheriff, federal agencies, rescue services, armed forces, private security. Jobs: story mode, GTA Online, roleplay jobs by domain (public services, transport, cars and workshops, trade and media, security, farming and daily life) and a reference table of the default jobs of ESX Legacy, QBCore and Qbox.
- One page per job (21 roleplay jobs, 11 jobs shown by the game): what it is, vehicles and peds as cards, job names and grades in ESX, QBCore and Qbox read in their public code, linked group, activity ideas clearly labelled as ideas, sources. Every default job of the three frameworks has its page.
- Vehicle lists of the groups read model by model from the vehicle list or table of each GTA Wiki group page, then from the vehicle page: gangs show "Gang vehicles" (listed by the gang page) and "Seen in missions" (always with the mission or update). Services show their official vehicles apart from "Also seen with this group". Bobcat Security is its own company (the snow Stockade and the Bobcat Security Stockade), Merryweather has no trains, the army separates story vehicles from GTA Online military vehicles, and the Online police cars are filed under the agency their livery shows. Build check: every Emergency vehicle belongs to a group or is listed with its reason, no unknown model, no official group without vehicle or written reason.
- Roleplay jobs: delivery driver, construction worker, dock worker, farmer, pilot and golf club staff, each only where the game has the peds and vehicles, labelled as roleplay ideas. Vehicle lists completed for the Online jobs and the existing ideas.
- GTA VI: same layout under the same title as GTA V (Gangs, factions and jobs): 21 gangs and crews, 29 services, 20 activities and jobs from gta.wiki and guides, each with a confidence level and sources, spoilers folded; entries whose wiki page is flagged as partly built from leaks are not published. The prison of Lucia is given with both sources.
- GTA VI: Missions (91, by chapter, summaries folded), Weapons (66, by category; unique variants noted only as existing) and For developers (platforms, PC, FiveM, modding rules; no PC date rumour).
- Energy of every vehicle on its card (catalogue, brand and group pages) and in `vehicles.json` (field `fuel`): `electric` for the 26 models the game data flags `FLAG_IS_ELECTRIC`, `none` for the 45 vehicles without an engine (bicycles, trailers, train cars and the cable car), `petrol` for the other 850. The tooltip gives the rule; the catalogue page lists the electric vehicles.

### Changed
- Address of the job cards: from `gta-v/groups/jobs.html#<job>` to `gta-v/groups/jobs/<job>.html`; the GTA VI page keeps its old anchors.

### Fixed
- After an update of the site, a page could show with the previous styles for up to ten minutes (game logo under the picture instead of over it): the style sheets now carry the build date in their address.

## [2.8.0] - 2026-12-17

### Added
- GTA V, new category "Gangs, factions and jobs": 13 gangs, 12 public services and 3 private security companies, one sheet each (type, colour, areas linked to the map zones, ped models, vehicles, stations, enemies and allies, relationship group of the game data, sources), plus a Jobs page (what the game shows as a job, the default jobs and gangs of ESX Legacy, QBCore and Qbox read in their public code with the commit, roleplay ideas kept apart and labelled as ideas).
- Vehicle cards say which group uses them, ped cards say which group they belong to, and each map zone of the zones table has an anchor.
- GTA VI, new page "Groups, services and jobs": only what Rockstar's official pages state or show, each entry with its source and its kind (biography, region text, screenshot, edition item), and a list of what is left out on purpose.
- Data files `groups.json`, `jobs.json` and `gta-vi-groups.json` (CC0), listed in the README.
- Translation check covers the new texts; the sheets keep the group names and carry the English note in the other 13 languages.

### Changed
- New illustrations for every section card: one subject per picture, a painted hazy Los Santos look for GTA V, a flat pastel look for GTA VI. The first card and the banner of each game show its official logo, linked from the GTA Wiki, over our illustration.
- The section cards of GTA VI use our illustrations instead of linked official pictures (the pages keep the official pictures).

## [2.7.1] - 2026-12-14

### Added
- Translation check (`tools/check-i18n.js`, run by `npm run build`): fails on a text key missing in one of the 14 languages, a text left identical to English (short list of allowed names and loan words), or a generated page without its translation or with an untranslated title, card, badge or field label.
- The About page is written in each of the 14 languages (no English body left).

### Fixed
- Labels still in English in every language: "Class" (vehicle cards and brand pages) and "Group" (weapon cards and pages).
- GTA VI vehicle classes (Coupes, Sedans, Utility, Emergency…) are translated in the 14 languages (addresses unchanged).

## [2.7.0] - 2026-12-14

### Added
- GTA VI section (same level as GTA V): overview and release (release 19 November 2026 on PlayStation 5 and Xbox Series X|S, announcement history, what is known about FiveM and Cfx.re: no announcement), locations (Leonida, Vice City and the six regions shown by Rockstar), characters (Rockstar's official biographies), vehicle brands (GTA Wiki data) and sources with consultation dates. Only sourced facts; rumours are left out and gaps are marked. Titles and cards in the 14 languages, bodies in English with the usual English note. New card on the home page, new Tabler icon `beach`; the FiveM section moves one place down in the menu.
- GTA VI vehicles: a catalogue of its own (306 vehicles in 21 classes, one card each, with the wiki picture when there is one), vehicle brands (one page per brand with its vehicles), classes, a gameplay page, and illustrated cards for every page of the section. The section has its own pages and no link to GTA V.
- About and contributing page in 14 languages (what the site is, sources and licences, non-affiliation, how to contribute), linked from the home page and the menu.
- Sources page (Natives and data): the FiveM game references, ped models and controls.

### Changed
- Pull request checklist and the GTA VI rule in CONTRIBUTING; README and README.fr describe GTA VI and the About page.
- Generator refactored: the grid of cards, one card and the list of facts are shared by GTA V, GTA VI and FiveM (the generated pages are byte-identical), the heists section takes the same arguments as the others, dead code removed.

### Removed
- 18 GTA VI brand pages that listed a brand without any vehicle (50 brands remain). Their old addresses redirect to the brands index.
- The old release notes of 2.0.0 and 2.0.1 from `docs/` (the GitHub Releases hold them).

## [2.6.0] - 2026-12-14

### Added
- Places > Developer guide: seven pages for FiveM developers on IPLs and interiors (concepts, loading and removing IPLs, entity sets, tints and styles, recipes, troubleshooting, performance and good practice, using DisDev IPL) plus an index. Native references link to the public FiveM natives pages and manuals. Points the authors could not confirm are shown as visible "Not verified yet" notes, never as facts. Titles and cards in the 14 languages; the page bodies are in English with the usual English note.

## [2.5.1] - 2026-12-14

### Changed
- The Interiors page is organised like the IPL pages: an index of cards by update, one page per update (7 groups, 296 interiors), cards with the update artwork or the no-picture glyph, mini map pin (287 of 296), sections by kind of place, search and filters.

## [2.5.0] - 2026-12-14

### Added
- IPL pages and Interiors page: each long list is split into collapsible sections (with their count) by what the place is (offices, homes, garages and bunkers, shops and clubs, heists and missions, map changes) or, for interiors, by update. The first 12 cards of a section are shown, then a Show all (n) button. A search box filters the cards live, filter chips show one section only, and jump links lead to each section. The page with 279 named IPLs went from about 35,000 px to about 10,000 px of scrolling. Texts in the 14 languages.
- One short sentence on both pages explaining the difference: an IPL is a map file loaded with RequestIpl, an interior (MLO) is a room already in the map, reached by its interior id and dressed with entity sets.

### Changed
- Interiors are back as their own page (the 2.4.1 merge mixed two different things). The IPL pages list only the 895 IPLs of the data (an interior that an IPL holds stays on that IPL's card). The Interiors page lists the 296 interiors that no IPL holds, by update, with the right way to use them (GetInteriorAtCoords, entity sets, RefreshInterior), never RequestIpl. Same cards, same menu entry in the 14 languages, old address works again.

### Removed
- The group pages mp2023_01, mpbiker and mpheist3 of the IPL section (they only held interiors).

## [2.4.1] - 2026-12-14

### Changed
- IPL pages (by update and "known purpose"): the tables are replaced by cards, the same card as vehicles and weapons: picture of the place (or the update artwork, or the no-picture glyph), name, area, pills (kind, DLC pack, number of places), the IPL or interior name and the position each with a copy button, and the pin that opens the mini map inside the card. Light and dark themes, 14 languages. There are no detail pages for IPLs and interiors, so the cards do not link anywhere.

### Removed
- The Interiors page and its entry in the menu and in the Places cards: interiors and IPLs showed the same things twice. The 89 interiors that an IPL holds stay in the card of that IPL (Interior line); the 296 that no IPL holds are cards of the IPL pages, grouped by update like the IPLs, with an Interior pill. The old address (all 14 languages) redirects to the IPL index.

### Fixed
- Left menu: on a page that is not listed in the menu (weapon, vehicle, brand, character, mission or company detail pages, IPL group pages, manufacturers…) the sidebar collapsed and highlighted nothing. Each such page now carries `nav_url` (written by the generator: the URL of its nearest ancestor listed in the menu), and the sidebar stays expanded down to that ancestor and marks it as the current section, with and without JavaScript, in the 14 languages. The breadcrumb at the top is unchanged.
- Mini map of the IPL and interior tables (2.4.0): the Markdown processor turned its `<details>` into stray text inside table cells. The pin is now a button that shows or hides the map (a few lines in `assets/js/gtadocs.js`); the map still loads only when opened.

## [2.4.0] - 2026-12-13

### Added
- IPL index: the card of each update with its own page shows the update's official artwork from the GTA Wiki (18 updates: Heists, Executives and Other Criminals, Further Adventures in Finance and Felony, Import/Export, Gunrunning, The Doomsday Heist, After Hours, Arena War, The Diamond Casino & Resort, Los Santos Tuners, The Contract, Los Santos Drug Wars, The Chop Shop, Bottom Dollar Bounties, Agents of Sabotage, Money Fronts, A Safehouse in the Hills, The Cayo Perico Heist); the base game card shows the GTA V logo. Cards without a known artwork keep the generic picture.
- Pictures of places: 19 known places (Arcadius Business Center, Maze Bank Tower, Lombank West, Maze Bank West, Diamond Casino & Resort, Bunkers, USS Luxington, Union Depository, Pillbox Hill Medical Center, Dignity, North Yankton, O'Neil Ranch, Trevor's Trailer…) get a small picture from the GTA Wiki in the Place column of the IPL pages (172 of the 279 named IPLs, which are the only IPLs of these places) and on the interiors page (43 of 385 interiors, those held by one of these IPLs). One picture serves every row of its place; each picture links to its wiki page. Nothing is matched by guess: places without a confirmed wiki match have no picture.
- Where it is: a pin button next to every position inside the city of Los Santos (507 IPLs of 895, 281 interiors of 385) opens a small map: the wiki's Los Santos satellite map with a CSS-positioned dot. Nothing is loaded until the button is opened. The map covers the city only, so positions in Blaine County and beyond have no pin.
- New texts in the 14 languages (`tools/build/i18n/place-ui.js`), data in `tools/build/data/place-pictures.json` (wiki page and file of each picture, calibration of the map).

## [2.3.2] - 2026-12-13

### Fixed
- Kraken: its logo was white on a white tile and could not be seen; it now uses the Kraken Submersibles logo from the GTA Wiki.

## [2.3.1] - 2026-12-13

### Changed
- The « no picture » placeholder is now a plain monochrome glyph (Tabler Icons `photo-off`, MIT) drawn in the muted text colour of the theme, dark on the light theme and light on the dark theme, instead of a coloured icon. The 11 other placeholder icons are unchanged.

### Removed
- `assets/images/placeholders/no-image.webp` (replaced by `_includes/no-image.html`).

## [2.3.0] - 2026-12-13

### Added
- Placeholder icons: every entry without a picture now shows a DisDev icon instead of a letter or a short text (no image, person, company, brand, mission, tool, library, resource, framework, basics, tutorial, compare), on the catalogue cards and the navigation cards. New entries get one automatically (`picture()` takes the kind of entry; a card without `image` takes `placeholder`, checked by the build).
- 12 icons in `assets/images/placeholders/` (256 px WebP, transparent), generated by DisDev with ChatGPT, CC0 like the rest of the repository (see THIRD-PARTY-NOTICES).

### Changed
- FiveM home, Basics, Tutorials and Frameworks cards: icons replace the `{ }`, `1·2·3`, `FW`, `lib`, `ox`, `⚒`, `⇄` and two-letter labels; tutorial cards keep their step number as a small badge over the icon.
- Companies (category cards and companies without a logo), vehicle brands without a logo, characters, missions, heists, weapons and vehicles without a picture, tools without an owner avatar: the icon replaces the first letter or the « No image » text (still given as the picture's alternative text).

## [2.2.1] - 2026-12-13

### Changed
- FiveM > Resources: the DisDev group (our free public repositories) now comes first on the page, with a sober accent on its cards.
- FiveM > Resources and Libraries: two cards per row on desktop, one on mobile.
- disdev-gta5-minigames is a resource, not a library: it moved from the Libraries page to the DisDev group of the Resources page, next to disdev-ox-target (its card anchor now lives on `fivem/resources.html`).
- disdev-item-images is a pack of pictures other resources use, so it moved from Resources to the DisDev group at the top of the Libraries page; it is now v1.2.0, 209 icons, licence CC0 1.0 (was CC BY 4.0, 182 icons).

### Fixed
- Compare links of the 2.1.1 and 2.2.0 releases in this changelog.

## [2.2.0] - 2026-12-13

### Added
- FiveM > Resources: a new page for the ready-to-use resources a server installs and runs (ox_inventory, ox_target, ox_doorlock, ox_fuel, bob74_ipl, pma-voice), same cards as before (purpose, licence, version, documentation, one line of usage).
- A « DisDev » group, marked as made by the authors of this site, with our free public repositories (facts from their README, manifest and latest release): disdev-ox-target v1.2.0 (proximity fork of ox_target v1.18.1, MIT) and disdev-item-images v1.1.0 (182 item icons, CC BY 4.0) on the Resources page; disdev-gta5-minigames v2.1.0 (GTA V minigame screens with one export each, MIT) on the Libraries page.
- Groups « Utility libraries », « Voice » and « DisDev » in the 14 languages; page icon for Resources (Tabler `package`).

### Changed
- FiveM > Libraries now lists only code other resources call: ox_lib, oxmysql, PolyZone, screenshot-basic (and disdev-gta5-minigames). The page keeps its address (`fivem/libraries.html`); card anchors of the moved resources now live on `fivem/resources.html`.
- FiveM landing card, titles, intros and the home card text in the 14 languages; navigation order Libraries, Resources, Developer tools; the « Install a framework » tutorial links to both pages.

## [2.1.1] - 2026-12-13

### Fixed
- Missing pictures found on the GTA Wiki (linked, never stored; file page credited) for the entries that showed « No image » or no logo: the five Expanded & Enhanced vehicles (Arbiter GT, Astron Custom, Cyclone II, Weaponized Ignus, S95), the Fire Extinguisher and the Metal Detector, 106 ped models of named characters (GTA Online portraits: Lamar Davis, Lester Crest, Gustavo Mota, Sessanta, Dax, Avi Schwartzman…), 56 companies, 7 product brands and the five Rampages of Strangers and Freaks.
- Placeholders left: 143 ped models (ambient, scenario, gang, animal variants and minor characters with no picture of their own on the FiveM documentation or the GTA Wiki), 5 companies and 3 product brands whose wiki page has no usable picture (none, a video only, or an unrelated screenshot).

### Changed
- `vehicles.json` and `peds.json`: optional `imageUrl` and `imageFile` (GTA Wiki) when `image` is false; `weapons.json`: `imgFile` when `img` comes from the GTA Wiki. Pages that show such a picture say so next to their sources, and weapon pages credit the file under the picture.

## [2.1.0] - 2026-12-13

### Added
- FiveM > Tutorials: 12 step-by-step guides with numbered steps, commands to copy, tips and warnings, a troubleshooting table and sources (English and French): install a server on Windows, install a server on Linux (screen or systemd), set up the database (MariaDB, oxmysql connection string, HeidiSQL), install a framework (ESX Legacy, QBCore, Qbox, ox resources), install a resource, add vehicles, add maps and MLOs (IPLs, bob74_ipl), add clothing, streaming and asset limits, asset tools (CodeWalker, OpenIV, Blender with Sollumz, Alchemist), update the server, basic security. Titles, cards and labels in the 14 languages.
- FiveM > Basics > `sv_enforceGameBuild`: every build with its aliases (copy button on the `server.cfg` line), update name, release year and the vehicles, weapons, peds and IPLs it adds (from the site's data, linked to the catalogue); how to set it, startup only, build transition, Legacy and Enhanced, `sv_replaceExeToSwitchBuilds`, checking the build in code, common errors.
- Just the Docs callouts (`tip`, `warning`, `note`).

### Changed
- Game builds page: full list with years (including The Diamond Casino & Resort and The Diamond Casino Heist, which came with build 2060), the complete Cfx aliases (`christmas2018`, `heist4`) and a link to the new page. Removed the claim that a server without the convar runs build 1: Cfx only states it for Enhanced, where the latest build loads.
- README badges for stars and watchers now open the repository (those GitHub pages are 404 for visitors not signed in); the decompiled scripts credit points to `calamity-inc/GTA-V-Decompiled-Scripts`.

## [2.0.1] - 2026-12-13

### Changed
- Renamed to DisDev GTA Docs, new address: the repository is now `disdev-gta-docs` (formerly `gta-dev-docs`, site name GTA Dev Docs) and the site lives at https://skyrise-off.github.io/disdev-gta-docs/. The old Pages address does not redirect.
- External links open in a new tab (`rel="noopener noreferrer"`), the header links to GitHub, Discord and Patreon included.

## [2.0.0] - 2026-12-13

### Added
- FiveM section next to GTA V: the frameworks (ESX Legacy, QBCore, Qbox, ox_core; ND and vRP in short) with their API, accounts, events and tables, and a side-by-side comparison; the core libraries; developer tools; the basics (resource structure, fxmanifest.lua, state bags, OneSync, NUI, server.cfg, game builds with the Enhanced-only note, Asset Escrow).
- Trunk facts measured in game (build 3889) from the bone positions of 772 models: the trunk place is now known for 614 vehicles instead of 118 (unknown: 163 instead of 659) (source `measured`), the engine side for most of them.
- Deployment through a GitHub Actions workflow (`.github/workflows/pages.yml`) instead of the classic Pages build; `jekyll-include-cache` and the theme's copy-code button.
- README: what's inside, how to use the data files with a short schema, security policy (`SECURITY.md`), a « Missing data » issue template.
- Trunk facts on every vehicle card and in `vehicles.json` (field `trunk`: `location`, `front`, `rear`, `engine`, `person`, model lids, boot flags, sources), from in-game observation, the boot flags of the game data and the vehicle type; « unknown » when no source settles it.
- Places: the 97 map zones and 385 interiors with coordinates.
- Characters: the three protagonists and the 1,109 ped models by group (hash, ped type, DLC pack, picture).
- Missions: one page per GTA V story mission, side mission and Strangers and Freaks mission (giver, characters, location, unlock, rewards, gold medal objectives, picture, game script name checked in the decompiled scripts), grouped by part and by character; the GTA Online contact missions by contact.
- Companies and Brands are now two sections with a card page per kind: 605 in-game businesses (logo, type, games, locations, parody, stock ticker; a page for the companies with a ticker or a known model) and 183 product brands, one page each, next to the vehicle brands and weapon manufacturers.
- Places: the 895 IPLs by update and by purpose, with copy buttons, and how to load them (RequestIpl, RemoveIpl, IsIplActive).
- Vehicle brands: a « Vehicles attributed by the GTA Wiki » grid on 14 brand pages for vehicles whose game data carries another badge or none (police cars, helicopters, bicycles, Steel Horse bikes…); Steel Horse, Jack Sheepe, PED Cycles, Vysser and Western Company now have their logo; new descriptions for Steel Horse, Jack Sheepe and PED Cycles.
- Patreon button in the header, next to Discord, and in the footer.

### Changed
- The repository is renamed `gta-dev-docs` and the site moves to a new Pages address (the old one does not redirect); since 2.0.1 it is `disdev-gta-docs` at https://skyrise-off.github.io/disdev-gta-docs/.
- Companies and product brands: each category is one real category: 64 company categories (banks, restaurants, gas stations, airlines…) and 14 brand kinds, every company in exactly one, translated in the 14 languages.
- The site is now called GTA Dev Docs: documentation for FiveM and GTA developers about the GTA games, starting with GTA V.
- Vehicle cards show the trunk place only (« Front », « Rear »…): the « Hide a person » row and the engine mention are gone; the fields stay in vehicles.json.
- Light theme: the GitHub and Discord marks use the dark grey of the badges (#23252f) instead of pure black.
- The five Expanded & Enhanced vehicles (Astron Custom, Arbiter GT, S95, Cyclone II, Weaponized Ignus) are marked « Enhanced only »: in the game data (DLC pack mpg9ec) but not spawnable on FiveM Legacy.

### Removed
- The « Companies and brands » placeholder page (replaced by Companies and Brands).

## [1.0.1] - 2026-12-12

### Changed
- Layout and theme aligned with DisDev Item Images: same colour schemes (dd-dark, dd-light), header order (theme, language, GitHub, Discord), footer, cards, lightbox, back-to-top and sidebar; theme and language switch at the top of each page on phones; the theme choice is shared between both sites.
- Heists split in two sub-categories (GTA V story mode, GTA Online), each a card page.
- Search engine (lunr) now also loads only when the search field is used.

### Fixed
- The light theme choice is kept from page to page (the inline head script was cut by the HTML compression).
- Polish: one clean cover per heist group, named sources, no empty sidebar expanders, no table of contents on heist groups, component tables easier to read on phones.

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

[Unreleased]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.11.0...HEAD
[2.11.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.10.0...v2.11.0
[2.10.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.9.2...v2.10.0
[2.9.2]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.9.1...v2.9.2
[2.9.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.9.0...v2.9.1
[2.9.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.7.1...v2.9.0
[2.8.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.7.1...v2.9.0
[2.7.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.7.0...v2.7.1
[2.7.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.5.1...v2.6.0
[2.5.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.5.0...v2.5.1
[2.5.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.4.1...v2.5.0
[2.4.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.4.0...v2.4.1
[2.4.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.3.2...v2.4.0
[2.3.2]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.3.1...v2.3.2
[2.3.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.1.1...v2.2.0
[2.1.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v1.0.1...v2.0.0
[1.0.1]: https://github.com/Skyrise-Off/disdev-gta-docs/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/Skyrise-Off/disdev-gta-docs/releases/tag/v1.0.0
