// About page: what the site is, sources and licences, non-affiliation, how to contribute.
// Body: data/about/about.<lang>.md (English and French; the other languages show the English body with the English note).
// Tokens %VEHICLES%, %WEAPONS%, %PEDS%, %IPLS% (counts from the data files) and %GITHUB%, %DISCORD%, %PATREON% (links).
const fs = require('fs');
const path = require('path');
const ABOUT = require('../i18n/about.js');
const FX = require('../i18n/fivem.js');
const { vehicles, weapons, peds, ipls, LINKS, esc } = require('../lib/data.js');
const { page } = require('../lib/writer.js');

const DIR = path.join(__dirname, '..', 'data', 'about');
const bodyOf = lang => fs.readFileSync(path.join(DIR, `about.${lang === 'fr' ? 'fr' : 'en'}.md`), 'utf8');
const number = n => n.toLocaleString('en-US');

module.exports = function buildAbout(lang, s) {
  const counts = { VEHICLES: vehicles.length, WEAPONS: weapons.length, PEDS: peds.length, IPLS: ipls.length };
  let body = bodyOf(lang);
  for (const [token, value] of Object.entries(counts)) body = body.split(`%${token}%`).join(number(value));
  for (const [key, url] of Object.entries(LINKS)) body = body.split(`%${key.toUpperCase()}%`).join(url);
  const note = lang === 'en' || lang === 'fr' ? '' : `\n\n<small>${esc((FX[lang] || FX.en).englishNote)}</small>`;
  const title = ABOUT[lang][0];
  page(lang, 'about.md', { title, nav_order: 5, description: `${title}: DisDev GTA Docs.` }, `${body.replace(/^# .*$/m, `# ${title}`).trim()}${note}\n`);
};
module.exports.homeLine = lang => `${ABOUT[lang][1]} [${ABOUT[lang][0]}](about.md)`;
