// Builds the generated pages of the site, in every language of _config.yml.
// Usage: node tools/build/build.js
//
// - Facts live in tools/build/data/*.json (game data, FiveM documentation, GTA Wiki facts).
// - Texts live in tools/build/i18n/<lang>.js. Code names (classes, model names, hashes, DLC,
//   weapon groups, file and anchor names) are never translated.
// - The first language is written at the site root, the others in languages/<lang>/ (public URL /<lang>/, same paths).
// - Only files whose front matter has `generated: true` are overwritten. Hand-written pages are left alone.
const { LANGS, CARDS, KIND, KIND_ORDER } = require('./lib/data.js');
const { writeSearchData, pageCount, flushPages } = require('./lib/writer.js');
const { buildHeists, heistTexts } = require('./sections/heists.js');
const buildHome = require('./sections/home.js');
const buildGtaVi = require('./sections/gta-vi.js');
const buildVehicles = require('./sections/vehicles.js');
const buildAllVehicles = require('./sections/vehicles-all.js');
const buildWeapons = require('./sections/weapons.js');
const buildUiTexts = require('./sections/uitexts.js');
const buildPlaces = require('./sections/places.js');
const buildCharacters = require('./sections/characters.js');
const buildGroups = require('./sections/groups.js');
const buildMissions = require('./sections/missions.js');
const buildCompanies = require('./sections/companies.js');
const buildFivem = require('./sections/fivem.js');
const buildAbout = require('./sections/about.js');
const SECTIONS = require('./i18n/sections.js');
const PAGES = require('./i18n/pages.js'); // texts of the mission, company, brand and IPL pages
const GROUPS = require('./i18n/groups.js'); // names of the company categories and brand kinds
const { saveSource } = require('./lib/tr.js'); // translations of the facts (i18n/data/<lang>/*.json)

for (const lang of LANGS) {
  const t = require(`./i18n/${lang}.js`);
  const S = { ...SECTIONS[lang], ...PAGES[lang], titles: { ...SECTIONS[lang].titles, ...PAGES[lang].titles } }; // texts of places, characters, missions, companies, brands and trunk facts
  S.companies = { ...S.companies, groups: GROUPS.companies[lang] }; S.brands = { ...S.brands, groups: GROUPS.brands[lang] };
  const L = { ...(CARDS[lang] || CARDS.en), trunk: S.trunk, baseGame: S.ipl.baseGame };
  const HX = heistTexts(lang).ui; // every language of _config.yml needs its file
  const T = t.titles;
  const n = (k, count) => t.count(count, t.words[k], t.words[k + 's']);
  const kinds = list => KIND_ORDER.filter(k => list.some(v => KIND(v.class) === k));

  const s = { t, L, S, HX, T, n, kinds };

  buildHome(lang, s);
  buildGtaVi(lang, s);
  buildVehicles(lang, s);
  buildAllVehicles(lang, s);
  buildWeapons(lang, s);
  buildHeists(lang, s);
  buildPlaces(lang, s);
  buildCharacters(lang, s);
  buildGroups(lang, s);
  buildMissions(lang, s);
  buildCompanies(lang, s);
  buildFivem(lang, s);
  buildAbout(lang, s);
  buildUiTexts(lang, s);
}
flushPages();
writeSearchData();
const keys = saveSource(); // i18n/data/en/*.json: every text of the facts to translate, recorded while the English pages were built
console.log(`${pageCount()} pages written for ${LANGS.join(', ')}; ${keys} texts of the facts in tools/build/i18n/data/en (list what is missing: node tools/i18n-missing.js)`);
