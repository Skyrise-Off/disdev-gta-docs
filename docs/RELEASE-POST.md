# Forum post for FiveM Releases (ready to paste)

Maintainer note, not part of the site. Prepared on 2026-12-14 from the rules of the category
(https://forum.cfx.re/t/releases-rules-and-faq/240725, read the same day). Nothing has been posted.

## Before posting

- Category: **FiveM Releases**. The rules describe it as a place for "scripts, maps, vehicles and more", and this is documentation, not a resource. A moderator may move or refuse it. Fallback if refused: **FiveM Resource Development > Modding Tutorials** (or Cookbook), same text without the template table.
- Needs trust level 1 on the forum account, and one release per 48 hours.
- Tag: `free` (no `escrow`, no `paid`).
- Do not paste the text as is: the rules ask for a description that is not copied from an LLM output. Re-read it and put it in your own words.
- Upload the screenshots to the forum itself (the first image is the preview of the topic, and must not be an external link).
- No Patreon link in the post: the rules only allow Discord, a support site, the store, video platforms, documentation sites, GitHub and dependencies.
- Numbers below were read from the data files and the generated pages on 2026-12-14 (version 2.7.1).

## Title

```
[FREE] DisDev GTA Docs | GTA V data, FiveM docs and GTA VI facts for developers | 921 vehicles, 113 weapons, 895 IPLs | 14 languages
```

## Body

```markdown
![DisDev GTA Docs](upload://FIRST-IMAGE-UPLOADED-ON-THE-FORUM)

**DisDev GTA Docs** is a free reference for people who write FiveM scripts and GTA mods. It puts the things you look up every day in one place, with a source on every page: model names and hashes, DLC, weapon components, map zones and IPLs, missions, and the FiveM building blocks (frameworks, libraries, resources, `fxmanifest.lua`, state bags, OneSync, game builds).

It is a documentation website plus the data behind it as plain JSON files you can read or copy into your own resource. It is not a resource: there is nothing to install on your server.

**Website:** https://skyrise-off.github.io/disdev-gta-docs/
**Source and data (CC0):** https://github.com/Skyrise-Off/disdev-gta-docs

### What is inside

**GTA V and GTA Online**
- 921 vehicles by class: picture, model name, hash, DLC, brand and where the trunk is (measured in game on build 3889)
- 65 vehicle brands, 113 weapons by category, every weapon with its components and tints
- 1,109 ped models, 97 map zones, 895 IPLs by update (with how to load them) and the interiors no IPL holds, plus a developer guide on IPLs, interiors and entity sets
- 22 heists, the story, side, Strangers and Freaks and online contact missions, 605 in-game companies and 183 product brands

**FiveM**
- ESX Legacy, QBCore, Qbox and ox_core side by side (API, accounts, events, tables), the libraries and resources scripts call, developer tools
- The basics: resource structure, `fxmanifest.lua`, state bags, OneSync, NUI, `server.cfg`, a full `sv_enforceGameBuild` page with every build, Asset Escrow
- 12 step-by-step tutorials (install a server on Windows or Linux, database, framework, resources, vehicles, maps and MLOs, clothing, streaming, asset tools, updates, basic security)

**GTA VI**
- Its own section with what is public so far, each fact dated and sourced: release, regions, characters, gameplay and a catalogue of 306 vehicles in 21 classes with 50 brands. Rumours are left out.

**Everything else**
- 14 languages (English, Français, Deutsch, Español, Português do Brasil, Nederlands, Polski, Türkçe, Italiano, Čeština, Svenska, Dansk, Română, Magyar); code names (classes, model names, hashes) are never translated
- Search, light and dark theme, copy buttons on model names and hashes, every item has its own link (for example `.../super.html#adder`)
- About 12,900 pages in total, no ads, no tracking, no account

### Use the data in your resource

The JSON files are in `tools/build/data/` on GitHub (vehicles, brands, weapons, weapon components, zones, interiors, IPLs, peds, missions, heists, companies). Fields are described in the README. Public domain (CC0): copy them, no credit needed.

### Screenshots

(upload 4 to 6 images: home page, vehicle catalogue, a weapon page, IPL page, FiveM frameworks, a page in another language)

### Licence and credits

- Our texts, data, tools and card illustrations: CC0 1.0 (public domain)
- Facts from the GTA Wiki are restated in our own words; the wiki text is CC BY-SA 3.0 and each page links to its article
- Pictures (vehicles, weapons, logos) are only linked from the FiveM documentation and the GTA Wiki, never copied; they belong to Rockstar Games
- Interface icons: Tabler Icons (MIT)

### Not affiliated

DisDev GTA Docs is a fan-made, non-commercial project. It is not affiliated with, approved, sponsored or endorsed by Rockstar Games, Take-Two Interactive or Cfx.re. Grand Theft Auto, GTA V, GTA Online and GTA VI belong to their owners. No ads, nothing is sold.

### Contribute and support

Found a wrong hash or a missing model? Open an issue (templates for errors, missing data, new pages and translation fixes): https://github.com/Skyrise-Off/disdev-gta-docs/issues/new/choose
Questions: open a ticket on our Discord: https://discord.gg/DrSNm7w7tP
Contributing guide: https://github.com/Skyrise-Off/disdev-gta-docs/blob/main/CONTRIBUTING.md

|  |  |
|---|---|
| Code is accessible | Yes (CC0, public repository) |
| Subscription-based | No |
| Lines (approximately) | 7,700 lines of JavaScript (page generator, checks, translations); data in JSON |
| Requirements & dependencies | None to read the site or the data. Node.js 18+ only to rebuild the site yourself |
| Support | Yes (GitHub issues and Discord tickets) |
```

## Numbers and where they come from

| Number | Source (2026-12-14) |
|---|---|
| 921 vehicles, 65 brands | `tools/build/data/vehicles.json`, `brands.json` |
| 113 weapons | `weapons.json` |
| 1,109 peds | `peds.json` |
| 895 IPLs, 97 zones | `ipls.json`, `zones.json` |
| 22 heists, 605 companies, 183 product brands | `heists.json`, `companies.json`, `product-brands.json` |
| 12 tutorials | `tools/build/data/tutorials/*.en.md` |
| 306 GTA VI vehicles, 21 classes, 50 brands | generated section `gta-vi/vehicles/` |
| 14 languages, about 12,900 pages | `_config.yml`, output of `npm run build` (12,922 pages) |
| about 7,700 lines | `tools/build/**/*.js`, `tools/*.js`, `assets/js/gtadocs.js` |

## What Jason does himself

1. Create or use the Cfx.re forum account, reach trust level 1 (an account over a day old, active on two days).
2. Take or choose the screenshots from the live site (home, GTA V vehicles, a weapon, IPLs, FiveM frameworks, one page in French or German) and upload them to the forum.
3. Re-read the text, put it in your own words (rule against pasted LLM output), then post it in FiveM Releases with the `free` tag. One post per 48 hours.
4. If the post is moved or refused, post it in Modding Tutorials instead.
5. Answer the comments on the forum, with the Discord ticket link for questions.
