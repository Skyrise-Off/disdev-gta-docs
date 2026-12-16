// Home page, GTA V page and the natives page.
const { vehicles, weapons, brands, GTAV_LOGO, ART } = require('../lib/data.js');
const { logoWidth } = require('../lib/html.js');
const { page, link } = require('../lib/writer.js');
const ORGS = require('../i18n/orgs.js');
const { groups, jobs } = require('../lib/groups.js');
const FX = require('../i18n/fivem.js');
const VI = require('./gta-vi.js');
const { homeLine: aboutLine } = require('./about.js');

module.exports = function buildHome(lang, s) {
  const { t, S, HX, T, n } = s;
  page(lang, 'index.md', { title: T.home, nav_order: 1, permalink: link(lang, '/'), cards: [{ title: 'GTA V', url: link(lang, '/gta-v/'), image: GTAV_LOGO, fit: 'logo', tone: 'dark', logo_w: logoWidth(674 / 515), text: t.home.gtavText }, { title: 'FiveM', url: link(lang, '/fivem/'), image: 'https://github.com/citizenfx.png?size=160', fit: 'contain', text: (FX[lang] || FX.en).homeText }, { title: 'GTA VI', url: link(lang, '/gta-vi/'), image: VI.homeImage, text: VI.homeText(lang) }] }, `
# DisDev GTA Docs

${t.home.intro}

{% include cards.html items=page.cards %}

<p class="dd-stats"><a href="https://github.com/Skyrise-Off/disdev-gta-docs"><img src="https://img.shields.io/github/stars/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36" alt="GitHub stars" height="20"></a> <a href="https://github.com/Skyrise-Off/disdev-gta-docs/commits/main"><img src="https://img.shields.io/github/last-commit/Skyrise-Off/disdev-gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36" alt="Last update" height="20"></a></p>

${t.home.notice}

${t.home.images}

${t.home.license}

${t.home.contribute}

${aboutLine(lang)}
`);
  const C = t.gtav.cards;
  page(lang, 'gta-v/index.md', { title: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: T.vehicles, url: link(lang, '/gta-v/vehicles/'), image: ART('vehicles'), text: C.vehicles, badge: n('vehicle', vehicles.length) },
    { title: S.titles.places, url: link(lang, '/gta-v/places/'), image: ART('places'), text: S.cards.places },
    { title: T.weapons, url: link(lang, '/gta-v/weapons/'), image: ART('weapons'), text: C.weapons, badge: n('weapon', weapons.length) },
    { title: S.titles.characters, url: link(lang, '/gta-v/characters/'), image: ART('characters'), text: S.cards.characters },
    { title: ORGS[lang].titles.groups, url: link(lang, '/gta-v/groups/'), image: ART('v-gangs'), text: ORGS[lang].cards.groups, badge: String(groups.length) },
    { title: S.titles.companies, url: link(lang, '/gta-v/companies/'), image: ART('companies'), text: S.cards.companies },
    { title: S.titles.brands, url: link(lang, '/gta-v/brands/'), image: brands.find(b => b.slug === 'pegassi').logo, fit: 'logo', logo_w: logoWidth(brands.find(b => b.slug === 'pegassi').logoRatio), text: S.cards.brands },
    { title: HX.title, url: link(lang, '/gta-v/heists/'), image: ART('heists'), text: HX.cardText },
    { title: S.titles.missions, url: link(lang, '/gta-v/missions/'), image: ART('missions'), text: HX.missionsCard },
    { title: T.natives, url: link(lang, '/gta-v/natives-and-data/'), image: ART('natives'), text: C.natives },
  ] }, `
# ${T.gtav}

<img class="dd-banner" src="{{ '/assets/images/cards/gta-v.webp' | relative_url }}" alt="" width="960" height="540">

${t.gtav.intro}

{% include cards.html items=page.cards %}
`);

  page(lang, 'gta-v/natives-and-data/index.md', { title: T.natives, parent: T.gtav, nav_order: 8 }, `
# ${T.natives}

${t.stubs.natives}

| ${t.stubs.nativesCols.join(' | ')} |
|---|---|
${t.stubs.nativesRows.map(r => `| ${r.join(' | ')} |`).join('\n')}
`);

};
