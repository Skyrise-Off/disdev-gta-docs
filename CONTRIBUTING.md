# Contributing to DisDev GTA Docs

Thanks for helping! DisDev GTA Docs is a facts-and-links documentation on the GTA games for developers of FiveM scripts and GTA mods. Every contribution follows the same few rules.

## Ways to help

- **Report wrong data** (a hash, a DLC, a name, a broken picture): open an issue with the « Report an error » template.
- **Suggest a page** or a new section: open an issue with the « Suggest a page » template.
- **Fix a translation**: open an issue with the « Translation fix » template, or edit `tools/build/i18n/<code>.js` (and `tools/build/i18n/heists/<code>.json`, `tools/build/i18n/cards.js`) directly in a pull request.
- **Translate the texts of the facts**: `node tools/i18n-missing.js <code>` lists what is left in a language; `--scaffold` adds the missing keys, empty, to `tools/build/i18n/data/<code>/*.json`. See [Translate the site](README.md#translate-the-site).

## Rules

1. **Facts only, sources always.** Names, numbers, lists, in your own words, with a link to a public source and the date you consulted it. Never copy long texts.
2. **Images are linked, never stored**, except our own (the AI category illustrations and the icons). Pictures from Rockstar, the FiveM documentation or the GTA Wiki stay on their sites.
3. **Link everything.** A class links to its catalogue page, a brand to its page, a vehicle to `catalogue/<class>.md#<model name>`, a weapon to `weapons/details/<hash in lower case>.md`. New sections keep the same logic: one page or anchor per item, linked at every mention.
4. **Every page exists in every language**, at the same path: English at the root, the others in `languages/<code>/` (public URL `/<code>/…`). Translate every text a reader sees (prose, titles, labels, card texts, table cells, picture texts); never translate code names (vehicle classes, model names, hashes, weapon groups, component names, framework job and grade ids, file names and anchors). Proper names stay as in the game: vehicles, weapons, brands, characters, places, missions, heists and DLC names.
5. **Navigation uses cards** (`_includes/cards.html`), tables are for real data only.
6. **GTA only.** The content is about the game; nothing else.
7. **GTA VI stands on its own.** Its pages (`gta-vi/`) never link to the GTA V pages: the section has its own vehicle catalogue, brands and classes. Only facts with a public source are accepted, with the date you read it; rumours are not.

## Generated pages

Most pages are generated. Do not edit a page whose front matter has `generated: true`: change the data or the texts instead.

| What | Where |
|---|---|
| Facts | `tools/build/data/*.json` |
| Texts per language | `tools/build/i18n/<code>.js`, `tools/build/i18n/cards.js`, `tools/build/i18n/sections.js`, `tools/build/i18n/pages.js` (missions, companies, brands, IPLs), `tools/build/i18n/heists/<code>.json`, `tools/build/i18n/fivem.js` and `tools/build/i18n/fivem-tutorials.js` (FiveM section) |
| Texts of the facts (summaries, jobs, business types, mission rewards and gold medals, GTA VI facts, FiveM descriptions…) | `tools/build/i18n/data/<code>/<dataset>.json`, same keys as `tools/build/i18n/data/en/<dataset>.json` (written by the build, never by hand; `@<key>` = hint for the translator) |
| FiveM tutorials | one body per page and language in `tools/build/data/tutorials/<slug>.<code>.md` (a language without its file reads the English body and shows a note), order and sources in `tools/build/data/tutorials/index.js`; a line `!tip`, `!warning` or `!note` becomes a callout |
| About page, GTA VI and IPL guide bodies | `tools/build/data/about/`, `tools/build/data/gta-vi/`, `tools/build/data/guide-ipl/` (Markdown, one file per page and language: `<name>.<code>.md`, English fallback) |
| Layout texts (skip link, search, copy button, menu labels, 404) | `tools/build/i18n/site.js` |
| Page layout | `tools/build/sections/*.js`, shared pieces in `tools/build/lib/` |
| Styles, theme overrides | `_sass/custom/`, `_includes/` |

## Before you open a pull request

- Change the data or the texts, never a generated page.
- Run `npm run build` and check that the diff only contains what you meant to change.
- Keep commit messages short and in English (`fix(vehicles): correct the hash of …`).
- One topic per pull request.

## Build and check

You need [Node.js](https://nodejs.org) 18 or later. From the repository root:

```bash
npm run build                 # regenerates every page in every language, then checks links, anchors, cards, menus
```

The build ends with two checks, both must report `0 problem(s)`: `tools/check-links.js` (links, anchors, cards, menus, sprite, every page in every language) and `tools/check-i18n.js` (no text key missing in a language, no visible text of a page left identical to English, no page without its translation; names come from the data, the few words a language writes like English are in `tools/i18n-allow.js`, and the texts still listed by `node tools/i18n-missing.js` are accepted until they are translated). The deploy runs `tools/check-i18n.js` too. Then commit with a short English message and open a pull request.

## Code of conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). By taking part you agree to it.

## Licence

By contributing you agree that your contribution is released under [CC0 1.0](LICENSE), like the rest of our content.

## Shared look with DisDev Item Images

DisDev GTA Docs and [DisDev Item Images](https://github.com/Skyrise-Off/disdev-item-images) share one layout and theme. These files must stay identical in both repositories (copy them over when one changes): `_sass/color_schemes/dd-dark.scss`, `_sass/color_schemes/dd-light.scss`, `assets/css/just-the-docs-dd-dark.scss`, `assets/css/just-the-docs-dd-light.scss`, `_includes/head.html`. In `_sass/custom/custom.scss`, the blocks marked "shared" (tokens, cards, header tools, language menu, footer, back-to-top, lightbox, small screens, link rule) use the same values as Item Images. Both sites save the theme under the same key (`dd-theme`), so the choice follows the visitor from one site to the other.
