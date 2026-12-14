// About page: what the site is, sources and licences, non-affiliation, how to contribute.
// Body: data/about/about.<lang>.md, one file per language of _config.yml.
// Tokens %VEHICLES%, %WEAPONS%, %PEDS%, %IPLS% (counts from the data files) and %GITHUB%, %DISCORD%, %PATREON% (links).
const fs = require('fs');
const path = require('path');
const ABOUT = require('../i18n/about.js');
const { vehicles, weapons, peds, ipls, LINKS } = require('../lib/data.js');
const { page } = require('../lib/writer.js');

const DIR = path.join(__dirname, '..', 'data', 'about');
const bodyOf = lang => fs.readFileSync(path.join(DIR, `about.${lang}.md`), 'utf8');
const number = n => n.toLocaleString('en-US');

module.exports = function buildAbout(lang, s) {
  const counts = { VEHICLES: vehicles.length, WEAPONS: weapons.length, PEDS: peds.length, IPLS: ipls.length };
  let body = bodyOf(lang);
  for (const [token, value] of Object.entries(counts)) body = body.split(`%${token}%`).join(number(value));
  for (const [key, url] of Object.entries(LINKS)) body = body.split(`%${key.toUpperCase()}%`).join(url);
  const title = ABOUT[lang][0];
  page(lang, 'about.md', { title, nav_order: 5, description: `${title}: DisDev GTA Docs.` }, `${body.replace(/^# .*$/m, `# ${title}`).trim()}\n`);
};
module.exports.homeLine = lang => `${ABOUT[lang][1]} [${ABOUT[lang][0]}](about.md)`;
