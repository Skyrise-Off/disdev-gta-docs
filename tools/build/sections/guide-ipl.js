// Developer guide on IPLs and interiors (Places > Guide): 7 pages + index, bodies in data/guide-ipl/<slug>.en.md (English for every language, with the English note).
// The sources of the guide are the FiveM native pages and manuals linked inside the text. « Not verified yet » notes are visible gaps, never facts.
const fs = require('fs');
const path = require('path');
const GUIDE = require('../i18n/guide-ipl.js');
const { page, link } = require('../lib/writer.js');
const { esc } = require('../lib/data.js');
const FX = require('../i18n/fivem.js');

const DIR = path.join(__dirname, '..', 'data', 'guide-ipl');
const PAGES = [['01-concepts', 'concepts'], ['02-loading-ipls', 'loading-ipls'], ['03-entity-sets-and-styles', 'entity-sets-and-styles'], ['04-recipes', 'recipes'], ['05-troubleshooting', 'troubleshooting'], ['06-performance-and-good-practice', 'performance'], ['07-using-disdev-ipl', 'using-disdev-ipl']];
const read = f => fs.readFileSync(path.join(DIR, `${f}.en.md`), 'utf8');
// Links between the guide pages: 02-loading-ipls.md -> loading-ipls.md
const links = md => PAGES.reduce((s, [file, slug]) => s.split(`${file}.md`).join(`${slug}.md`), md);

const guideTitle = lang => GUIDE[lang][0];
const guideCard = (lang, url) => ({ title: GUIDE[lang][0], url, image: '/assets/images/cards/places.webp', text: GUIDE[lang][1], badge: String(PAGES.length) });

module.exports = function buildGuide(lang, s) {
  const { S, T } = s;
  const X = S.titles;
  const G = GUIDE[lang];
  const note = lang === 'en' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const intro = read('README').split('\n').slice(1).join('\n').trim();
  page(lang, 'gta-v/places/guide/index.md', { title: G[0], parent: X.places, grand_parent: T.gtav, nav_order: 4, has_children: true, has_toc: false }, `
# ${G[0]}

${links(intro)}${note}
`);
  PAGES.forEach(([file, slug], i) => {
    const body = links(read(file)).split('\n').slice(1).join('\n').trim();
    page(lang, `gta-v/places/guide/${slug}.md`, { title: G[2][i], parent: G[0], grand_parent: X.places, nav_order: i + 1 }, `
# ${G[2][i]}

${body}${note}
`);
  });
};
module.exports.card = guideCard;
module.exports.title = guideTitle;
