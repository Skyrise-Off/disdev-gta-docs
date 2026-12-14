// GTA VI section: home page with cards + 6 pages (overview, locations, characters, vehicles and brands, gameplay, sources).
// Bodies are in data/gta-vi/<slug>.en.md (English for every language, with the English note). Only facts with a public source:
// anything unconfirmed is left out (see the "Not listed" notes inside the pages). The brand tables come from data/brands.json and
// data/other-brands.json (the GTA Wiki "games" field), so they follow the data of the GTA V section.
const fs = require('fs');
const path = require('path');
const VI = require('../i18n/gta-vi.js');
const { brands, others, wikiUrl, esc } = require('../lib/data.js');
const { page, link } = require('../lib/writer.js');
const FX = require('../i18n/fivem.js');

const DIR = path.join(__dirname, '..', 'data', 'gta-vi');
const VEHICLES = require('../data/gta-vi-vehicles.js');
const PAGES = ['overview', 'locations', 'characters', 'vehicles', 'gameplay', 'sources']; // order of VI[lang].pages
const TITLE = 'GTA VI'; // the name of the game is not translated
const read = f => fs.readFileSync(path.join(DIR, `${f}.en.md`), 'utf8');
const inGtaVi = games => typeof games === 'string' && /\bGTA VI\b/.test(games);
const plain = name => (typeof name === 'string' ? name : name.en);

// Tables of the vehicles page.
const brandTable = () => {
  const rows = brands.filter(b => inGtaVi(b.games)).sort((a, b) => a.name.localeCompare(b.name))
    .map(b => `| [${b.name}](../gta-v/vehicles/brands/${b.slug}.md) | ${b.inspiration || '—'} | [Wiki](${wikiUrl(b.wiki)}) |`);
  return `${rows.length} brands.\n\n| Brand (page of this site) | Real-world inspiration (wiki) | GTA Wiki |\n|---|---|---|\n${rows.join('\n')}`;
};
const otherTable = () => {
  const rows = others.other.filter(o => inGtaVi(o.games)).sort((a, b) => plain(a.name).localeCompare(plain(b.name)))
    .map(o => `| ${esc(plain(o.name))} | ${o.inspiration || '—'} | [Wiki](${wikiUrl(o.wiki)}) |`);
  return `${rows.length} brands.\n\n| Brand | Real-world inspiration (wiki) | GTA Wiki |\n|---|---|---|\n${rows.join('\n')}`;
};

// Table of every vehicle name the GTA Wiki lists, one sub-table per class (data/gta-vi-vehicles.js).
// "New in GTA VI" = the wiki's trailing "VI" mark. The brand is the leading word(s) when they are a known brand, else "—".
const brandNames = () => {
  const names = brands.map(b => b.name).concat(others.other.map(o => plain(o.name)), VEHICLES.extraBrands);
  return Array.from(new Set(names)).sort((a, b) => b.length - a.length);
};
const vehicleTable = () => {
  const known = brandNames();
  let total = 0;
  const parts = VEHICLES.map(([cls, names, suffix]) => {
    const rows = names.map(raw => {
      const isNew = /\sVI$/.test(raw);
      const shown = raw.replace(/\sVI$/, '') + (suffix || '');
      const rest = shown.replace(/^'\d\d\s/, '');
      const brand = known.find(k => rest.startsWith(`${k} `));
      return `| ${shown} | ${brand || '—'} | ${isNew ? 'Yes' : ''} |`;
    });
    total += rows.length;
    return `### ${cls} (${rows.length})\n\n| Vehicle | Brand | New in GTA VI |\n|---|---|---|\n${rows.join('\n')}`;
  });
  return `${total} entries in ${VEHICLES.length} classes.\n\n${parts.join('\n\n')}`;
};
const standoutList = () => VEHICLES.standout.map(n => `- ${n}`).join('\n');

module.exports = function buildGtaVi(lang, s) {
  const { t } = s;
  const G = VI[lang];
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  page(lang, 'gta-vi/index.md', { title: TITLE, nav_order: 4, has_children: true, has_toc: false, cards: PAGES.map((slug, i) => ({ title: G.pages[i][0], url: link(lang, `/gta-vi/${slug}.html`), text: G.pages[i][1] })) }, `
# ${TITLE}

${t.gtav.intro}

{% include cards.html items=page.cards %}
`);
  PAGES.forEach((slug, i) => {
    let body = read(slug).split('\n').slice(1).join('\n').trim();
    if (slug === 'vehicles') {
      body = body.replace('<!--VEHICLES-->', vehicleTable).replace('<!--STANDOUT-->', standoutList)
        .replace('<!--BRANDS-->', brandTable).replace('<!--OTHERS-->', otherTable);
    }
    page(lang, `gta-vi/${slug}.md`, { title: G.pages[i][0], parent: TITLE, nav_order: i + 1 }, `
# ${G.pages[i][0]}

${body}${note}
`);
  });
};
module.exports.homeText = lang => VI[lang].home;
module.exports.TITLE = TITLE;
