// Home page, GTA V page, section stubs and the natives page.
const { vehicles, weapons, GTAV_LOGO, ART } = require('../lib/data.js');
const { logoWidth } = require('../lib/html.js');
const { page, link } = require('../lib/writer.js');

module.exports = function buildHome(lang, s) {
  const { t, HX, T, n } = s;
  page(lang, 'index.md', { title: T.home, nav_order: 1, permalink: link(lang, '/'), cards: [{ title: 'GTA V', url: link(lang, '/gta-v/'), image: GTAV_LOGO, fit: 'logo', tone: 'dark', logo_w: logoWidth(674 / 515), text: t.home.gtavText }] }, `
# GTA Docs

${t.home.intro}

{% include cards.html items=page.cards %}

<p class="dd-stats"><a href="https://github.com/Skyrise-Off/gta-docs/stargazers"><img src="https://img.shields.io/github/stars/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36" alt="GitHub stars" height="20"></a> <a href="https://github.com/Skyrise-Off/gta-docs/commits/main"><img src="https://img.shields.io/github/last-commit/Skyrise-Off/gta-docs?style=flat-square&color=7C3AED&labelColor=2a2d36" alt="Last update" height="20"></a></p>

${t.home.notice}

${t.home.images}

${t.home.license}

${t.home.contribute}
`);
  const C = t.gtav.cards;
  page(lang, 'gta-v/index.md', { title: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: [
    { title: T.vehicles, url: link(lang, '/gta-v/vehicles/'), image: ART('vehicles'), text: C.vehicles, badge: n('vehicle', vehicles.length) },
    { title: T.places, url: link(lang, '/gta-v/places/'), image: ART('places'), text: C.places },
    { title: T.weapons, url: link(lang, '/gta-v/weapons/'), image: ART('weapons'), text: C.weapons, badge: n('weapon', weapons.length) },
    { title: T.characters, url: link(lang, '/gta-v/characters/'), image: ART('characters'), text: C.characters },
    { title: T.companies, url: link(lang, '/gta-v/companies-and-brands/'), image: ART('companies'), text: C.companies },
    { title: HX.title, url: link(lang, '/gta-v/heists/'), image: ART('heists'), text: HX.cardText },
    { title: HX.missionsTitle, url: link(lang, '/gta-v/missions/'), image: ART('missions'), text: HX.missionsCard },
    { title: T.natives, url: link(lang, '/gta-v/natives-and-data/'), image: ART('natives'), text: C.natives },
  ] }, `
# ${T.gtav}

<img class="dd-banner" src="{{ '/assets/images/cards/gta-v.webp' | relative_url }}" alt="" width="960" height="540">

${t.gtav.intro}

{% include cards.html items=page.cards %}
`);

  const stubs = [['places', T.places, 2], ['characters', T.characters, 4], ['companies-and-brands', T.companies, 5], ['missions', HX.missionsTitle, 7]];
  const stubText = { places: t.stubs.places, characters: t.stubs.characters, 'companies-and-brands': t.stubs.companies, missions: HX.missionsText };
  for (const [slug, title, order] of stubs) page(lang, `gta-v/${slug}/index.md`, { title, parent: T.gtav, nav_order: order }, `# ${title}\n\n${stubText[slug]}\n\n${t.stubs.todo}`);
  page(lang, 'gta-v/natives-and-data/index.md', { title: T.natives, parent: T.gtav, nav_order: 8 }, `
# ${T.natives}

${t.stubs.natives}

| ${t.stubs.nativesCols.join(' | ')} |
|---|---|
${t.stubs.nativesRows.map(r => `| ${r.join(' | ')} |`).join('\n')}
`);

};
