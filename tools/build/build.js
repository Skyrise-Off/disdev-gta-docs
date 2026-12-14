// Builds the generated pages of the site, in every language of _config.yml.
// Usage: node tools/build/build.js
//
// - Facts live in tools/build/data/*.json (game data, FiveM documentation, GTA Wiki facts).
// - Texts live in tools/build/i18n/<lang>.js. Code names (classes, model names, hashes, DLC,
//   weapon groups, file and anchor names) are never translated.
// - The first language is written at the site root, the others in languages/<lang>/ (public URL /<lang>/, same paths).
// - Only files whose front matter has `generated: true` are overwritten. Hand-written pages are left alone.
const { LANGS, CARDS, CLASS_SLUG, KIND, KIND_ORDER, esc, bySpawn } = require('./lib/data.js');
const { row, picture, cardName } = require('./lib/html.js');
const { page, link, sourcesLine, writeSearchData, pageCount, flushPages } = require('./lib/writer.js');
const { buildHeists, heistTexts } = require('./sections/heists.js');
const buildHome = require('./sections/home.js');
const buildGtaVi = require('./sections/gta-vi.js');
const buildVehicles = require('./sections/vehicles.js');
const buildWeapons = require('./sections/weapons.js');
const buildUiTexts = require('./sections/uitexts.js');
const buildPlaces = require('./sections/places.js');
const buildCharacters = require('./sections/characters.js');
const buildMissions = require('./sections/missions.js');
const buildCompanies = require('./sections/companies.js');
const buildFivem = require('./sections/fivem.js');
const SECTIONS = require('./i18n/sections.js');
const PAGES = require('./i18n/pages.js'); // texts of the mission, company, brand and IPL pages
const GROUPS = require('./i18n/groups.js'); // names of the company categories and brand kinds

for (const lang of LANGS) {
  const t = require(`./i18n/${lang}.js`);
  const S = { ...SECTIONS[lang], ...PAGES[lang], titles: { ...SECTIONS[lang].titles, ...PAGES[lang].titles } }; // texts of places, characters, missions, companies, brands and trunk facts
  S.companies = { ...S.companies, groups: GROUPS.companies[lang] }; S.brands = { ...S.brands, groups: GROUPS.brands[lang] };
  const L = { ...(CARDS[lang] || CARDS.en), trunk: S.trunk };
  const HX = heistTexts(lang).ui; // every language of _config.yml needs its file
  const T = t.titles;
  const n = (k, count) => t.count(count, t.words[k], t.words[k + 's']);
  const kinds = list => KIND_ORDER.filter(k => list.some(v => KIND(v.class) === k));

  const s = { t, L, S, HX, T, n, kinds };

  buildHome(lang, s);
  buildGtaVi(lang, s);
  buildVehicles(lang, s);
  buildWeapons(lang, s);
  buildHeists(lang, { page, link, esc, row, picture, cardName, T, L, sourcesLine: sourcesLine(t),
    vehicleUrl: spawn => `../vehicles/catalogue/${CLASS_SLUG[bySpawn[spawn].class]}.md#${spawn}`,
    weaponUrl: hash => `../weapons/details/${hash.toLowerCase()}.md` });
  buildPlaces(lang, s);
  buildCharacters(lang, s);
  buildMissions(lang, s);
  buildCompanies(lang, s);
  buildFivem(lang, s);
  buildUiTexts(lang, s);
}
flushPages();
writeSearchData();
console.log(`${pageCount()} pages written for ${LANGS.join(', ')}`);
