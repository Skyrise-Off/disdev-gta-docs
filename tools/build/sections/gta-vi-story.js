// GTA VI: Missions (by chapter) and Weapons (by category). Facts: data/gta-vi-story.json, written from the research notes
// (docs/recherche/gta6: KeenGamer, Dork, GameLeap, shipmindlabs/gta6-companion). Texts of the facts are English; titles and labels are translated.
const fs = require('fs'), path = require('path');
const { ROOT, ART, esc } = require('../lib/data.js');
// Own picture of a chapter, a weapon category, a weapon or a mission: the file when it exists (docs/GTA-VI-IMAGES.md), else nothing.
// No shared stand-in picture: a card or a catalogue card without its picture keeps its layout on the neutral background of the theme.
const exists = rel => fs.existsSync(path.join(ROOT, 'assets', 'images', rel));
const ownArt = name => exists(`cards/${name}.webp`) ? ART(name) : undefined;
const blank = img => img ? {} : { blank: true };
const slugify = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Picture slot of a catalogue card: assets/images/vi/<kind>/<id>.webp. Empty (neutral background, same 16:9 frame) until the file exists.
const slotPicture = (kind, id, alt) => exists(`vi/${kind}/${id}.webp`)
  ? `<span class="vpic"><img src="{{ '/assets/images/vi/${kind}/${id}.webp' | relative_url }}" alt="${esc(alt)}" width="160" height="90" loading="lazy" decoding="async"></span>`
  : '<span class="vpic" aria-hidden="true"></span>';
const { row, vgrid, cardName, subtitle } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const { scope, keyOf, englishNote } = require('../lib/tr.js');
const SUB = require('../i18n/orgs-sub.js');
const ST = require('../i18n/gta-vi-story.js');
const DATA = require('../data/gta-vi-story.json');
const DEV = require('../data/gta-vi-dev.json');
const MORE = require('../data/gta-vi-more.json');

const CAT_KEY = { pistol: 'c_pistol', revolver: 'c_revolver', 'submachine gun': 'c_smg', shotgun: 'c_shotgun', 'assault rifle': 'c_ar', 'tactical rifle': 'c_tactical', 'small game rifle': 'c_small', 'sniper rifle': 'c_sniper', 'machine gun': 'c_mg', launcher: 'c_launcher', melee: 'c_melee', explosive: 'c_explosive' };
const CAT_SLUG = { pistol: 'pistols', revolver: 'revolvers', 'submachine gun': 'submachine-guns', shotgun: 'shotguns', 'assault rifle': 'assault-rifles', 'tactical rifle': 'tactical-rifles', 'small game rifle': 'small-game-rifles', 'sniper rifle': 'sniper-rifles', 'machine gun': 'machine-guns', launcher: 'launchers', melee: 'melee', explosive: 'explosives' };
const CONF = { two_sources: 'confConfirmed', one_source: 'confSingle', official: 'confOfficial' };

// "AN (also a hunting store)" -> code AN + rest. The rest is kept as the source wrote it (English note).
function obtainText(o, Y, D) {
  const m = o.match(/^(EAN|AN-unlock|AN|HUNT|ACT|WORLD|ULT|NA)\b\s*(.*)$/);
  if (!m) return esc(o);
  const label = { AN: 'Ammu-Nation', EAN: Y.eammu, 'AN-unlock': Y.unlock, HUNT: Y.hunt, ACT: Y.act, WORLD: Y.world, ULT: Y.ult, NA: Y.na }[m[1]];
  const rest = m[2] ? D(`gta-vi-weapons.obtain.${keyOf(m[2])}`, m[2], 'detail after the place where the weapon is bought; HUNT = hunting store, keep the code') : '';
  return esc(label) + (rest ? ` <small>${esc(rest)}</small>` : '');
}

module.exports.buildViStory = function buildViStory(lang, s, TITLE) {
  const { t, L } = s;
  const Y = ST[lang] || ST.en, X = SUB[lang] || SUB.en;
  let D = scope(lang);
  const newPage = () => { D = scope(lang); };
  const note = () => englishNote(lang, D.missing);
  const consulted = sourcesLine(t, '2026-12-17');
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const srcList = ids => ids.map(id => `- ${ext(DATA.sources[id].url, DATA.sources[id].label)}`).join('\n');
  const conf = c => esc(X.l[CONF[c]] || '');

  // ----- Missions: category page of chapters, one page per chapter (cards as in GTA V), one sheet per mission (summary folded)
  const chPages = DATA.chapters.map(c => ({ ...c, slug: `chapter-${c.n}` }));
  const missionId = (c, m) => `c${c.n}-${String(m.order).padStart(2, '0')}-${slugify(m.name)}`; // also the file name of its picture: assets/images/vi/missions/<id>.webp
  const chapterTitle = c => `${Y.chapter} ${c.n}: ${c.name}`;
  const chapterRegion = c => D(`gta-vi-missions.chapter-${c.n}.region`, c.region, 'region of the chapter; place names stay as in the game');
  newPage();
  const missionsIntro = D('gta-vi-missions.intro', DATA.missionsIntro);
  page(lang, 'gta-vi/missions.md', { title: Y.missions, parent: TITLE, nav_order: 5, has_children: true, has_toc: false,
    cards: chPages.map(c => { const image = ownArt(`vi-chapter-${c.n}`); return { title: chapterTitle(c), url: link(lang, `/gta-vi/missions/${c.slug}.html`), image, ...blank(image), text: chapterRegion(c), badge: String(c.missions.length) }; }) }, `
# ${Y.missions}

${missionsIntro}

{% include cards.html items=page.cards %}

${consulted}${note()}
`);
  chPages.forEach(c => {
    newPage();
    const M = (m, field, hint) => D(`gta-vi-missions.m${c.n}-${m.order}.${field}`, m[field], hint);
    const who = m => (m.character === 'both' ? Y.both : M(m, 'character', 'who plays the mission; character names stay as in the game'));
    const giver = m => m.giver && M(m, 'giver', 'who gives the mission; character names stay as in the game');
    const place = m => m.location && M(m, 'location', 'where the mission takes place; place names stay as in the game');
    const cards = c.missions.map(m => { const id = missionId(c, m);
      return `<div class="vcard vcard--mission" id="${id}">${slotPicture('missions', id, m.name)}<div class="vbody">${cardName(`${m.order}. ${m.name}`, `story/${id}.html`)}${place(m) ? `<p class="vdesc">${esc(place(m))}</p>` : ''}<dl class="vfields vfields--wide">${[[Y.character, m.character && esc(who(m))], [Y.giver, giver(m) && esc(giver(m))]].filter(r => r[1]).map(([k, v]) => row(k, v)).join('')}</dl></div></div>`; });
    const region = chapterRegion(c);
    page(lang, `gta-vi/missions/${c.slug}.md`, { title: chapterTitle(c), parent: Y.missions, grand_parent: TITLE, nav_order: c.n, has_toc: false }, `
# ${chapterTitle(c)}

${esc(region)}.

${vgrid(cards)}

## ${t.words.sources || 'Sources'}

${srcList(DATA.missionSources)}

${consulted}${note()}
`);
    c.missions.forEach(m => {
      newPage();
      const id = missionId(c, m);
      const facts = [[Y.character, m.character && esc(who(m))], [Y.giver, giver(m) && esc(giver(m))], [Y.place, place(m) && esc(place(m))], [X.l.confidence, conf(m.confidence)]].filter(r => r[1]);
      page(lang, `gta-vi/missions/story/${id}.md`, { title: m.name, parent: chapterTitle(c), grand_parent: Y.missions, nav_exclude: true, has_toc: false, description: `${m.name}. ${chapterTitle(c)}.` }, `
# ${esc(m.name)}

<div class="weapon-head">
${slotPicture('missions', id, m.name)}
<dl class="vfields vfields--page">
${facts.map(([k, v]) => row(k, v)).join('\n')}
</dl>
</div>

<details class="dd-spoiler"><summary>${esc(Y.summary)}</summary>${esc(M(m, 'summary', 'summary of the mission (spoiler)'))}</details>

## ${t.words.sources || 'Sources'}

${srcList(DATA.missionSources)}

${consulted}${note()}
`);
    });
  });

  // ----- Weapons: category page, one page per category (cards as in GTA V), one sheet per weapon
  const cats = DATA.weaponCategories.map(c => ({ ...c, slug: CAT_SLUG[c.key], title: Y[CAT_KEY[c.key]] }));
  const weaponId = w => slugify(w.name); // also the file name of its picture: assets/images/vi/weapons/<id>.webp
  const seen = new Set();
  cats.forEach(c => c.weapons.forEach(w => { if (seen.has(weaponId(w))) throw new Error(`GTA VI weapons: duplicate id ${weaponId(w)}`); seen.add(weaponId(w)); }));
  const makers = c => [...new Set(c.weapons.map(w => w.manufacturer).filter(Boolean))].slice(0, 3).join(', ');
  newPage();
  const weaponsIntro = D('gta-vi-weapons.intro', DATA.weaponsIntro);
  page(lang, 'gta-vi/weapons.md', { title: Y.weapons, parent: TITLE, nav_order: 6, has_children: true, has_toc: false,
    cards: cats.map(c => { const image = ownArt(`vi-weapons-${c.slug}`); return { title: c.title, url: link(lang, `/gta-vi/weapons/${c.slug}.html`), image, ...blank(image), text: makers(c), badge: String(c.weapons.length) }; }) }, `
# ${Y.weapons}

${weaponsIntro}

${Y.unique}

{% include cards.html items=page.cards %}

${consulted}${note()}
`);
  cats.forEach((c, i) => {
    newPage();
    const cards = c.weapons.map(w => { const id = weaponId(w);
      return `<div class="vcard vcard--weapon" id="${id}">${slotPicture('weapons', id, w.name)}<div class="vbody">${cardName(w.name, `details/${id}.html`)}${w.manufacturer ? subtitle(w.manufacturer) : ''}<p class="vdesc">${obtainText(w.obtain, Y, D)}</p><dl class="vfields vfields--wide">${row(X.l.confidence, conf(w.confidence))}</dl></div></div>`; });
    page(lang, `gta-vi/weapons/${c.slug}.md`, { title: c.title, parent: Y.weapons, grand_parent: TITLE, nav_order: i + 1, description: `${c.title}. ${Y.weaponsCard}` }, `
# ${c.title}

${vgrid(cards)}

## ${t.words.sources || 'Sources'}

${srcList(DATA.weaponSources)}

${consulted}${note()}
`);
    c.weapons.forEach(w => {
      newPage();
      const id = weaponId(w);
      const facts = [[L.labelGroup, `<a href="../${c.slug}.html#${id}">${esc(c.title)}</a>`], w.manufacturer && [Y.maker, esc(w.manufacturer)], [Y.obtain, obtainText(w.obtain, Y, D)], [X.l.confidence, conf(w.confidence)]].filter(Boolean);
      page(lang, `gta-vi/weapons/details/${id}.md`, { title: w.name, parent: c.title, grand_parent: Y.weapons, nav_exclude: true, has_toc: false, description: `${w.name}, ${c.title}${w.manufacturer ? ` (${Y.maker}: ${w.manufacturer})` : ''}.` }, `
# ${esc(w.name)}

<div class="weapon-head">
${slotPicture('weapons', id, w.name)}
<dl class="vfields vfields--page">
${facts.map(([k, v]) => row(k, v)).join('\n')}
</dl>
</div>

## ${t.words.sources || 'Sources'}

${srcList(DATA.weaponSources)}

${consulted}${note()}
`);
    });
  });
};
module.exports.buildViDev = function buildViDev(lang, s, TITLE) {
  const { t } = s;
  const Y = ST[lang] || ST.en, X = SUB[lang] || SUB.en;
  const D = scope(lang);
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const intro = D('gta-vi-dev.intro', DEV.intro);
  const items = DEV.items.map(i => ({ ...i, name: D(`gta-vi-dev.${i.id}.name`, i.name, 'heading of a fact for developers'), text: D(`gta-vi-dev.${i.id}.text`, i.text).replace(/\|/g, '&#124;') })); // a pipe alone on a line would start a Markdown table (Xbox Series X|S)
  page(lang, 'gta-vi/developers.md', { title: Y.dev, parent: TITLE, nav_order: 7 }, `
# ${Y.dev}

${intro}

${items.map(i => `## ${i.name}\n\n${i.text}\n\n**${X.l.confidence}:** ${esc(X.l[{ official: 'confOfficial', confirmed: 'confConfirmed', single: 'confSingle' }[i.confidence]])}\n\n${i.sources.map(id => `- ${ext(DEV.sources[id].url, DEV.sources[id].label)}`).join('\n')}\n`).join('\n')}
${sourcesLine(t, '2026-12-17')}${englishNote(lang, D.missing)}
`);
};
// Appended to the Locations and Gameplay pages. Texts in the page's language through D (a scope of lib/tr.js, keys gta-vi-more.*).
// Group: [key, English heading, items]; an item is keyed by its English name.
const moreBlock = (D, key, heading, intro, groups) => {
  const ext = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const used = new Set();
  const unofficial = D('gta-vi-more.unofficial-name', 'unofficial name', 'marks a district name that comes from the community, not from Rockstar');
  const body = groups.map(([g, title, items]) => items.length ? `### ${D(`gta-vi-more.${g}.heading`, title, 'heading of a list')}\n\n${items.map(i => {
    i.sources.forEach(s => used.add(s));
    const k = `gta-vi-more.${g}.${keyOf(i.name)}`;
    return `- **${esc(D(`${k}.name`, i.name, 'name of a place or activity; official names stay as in the game'))}**: ${esc(D(`${k}.text`, i.text))}${i.unofficial ? ` (${unofficial})` : ''}`;
  }).join('\n')}\n` : '').join('\n');
  return `\n## ${D(`gta-vi-more.${key}.heading`, heading, 'heading of a section')}\n\n${D(`gta-vi-more.${key}.intro`, intro)}\n\n${body}\n${[...used].map(id => `- ${ext(MORE.sources[id].url, MORE.sources[id].label)}`).join('\n')}\n`;
};
module.exports.placesBlock = D => moreBlock(D, 'places', 'More places', 'Counties, towns, districts and buildings from the wiki gta.wiki and guides. Only entries confirmed by two sources or shown by Rockstar are kept; district names marked "unofficial name" come from the community, not from Rockstar.', [
  ['counties', 'Counties', MORE.places.counties], ['towns', 'Towns and areas', MORE.places.towns], ['districts', 'Vice City districts', MORE.places.districts.map(d => ({ ...d, unofficial: !d.official }))], ['buildings', 'Notable places', MORE.places.buildings]]);
module.exports.playBlock = D => moreBlock(D, 'play', 'Activities and systems', 'Only facts confirmed by two sources or shown by Rockstar. Facts that rest on one source (most heists and strangers, the heat icons, the criminal profile) are left out for now.', [
  ['heists', 'Heists and robberies', MORE.play.heists], ['strangers', 'Strangers and freaks', MORE.play.strangers], ['side', 'Side activities', MORE.play.side], ['illegal', 'Illegal operations', MORE.play.illegal], ['systems', 'Game systems', MORE.play.systems]]);
module.exports.ownArt = ownArt;
module.exports.STORY_TITLES = lang => { const Y = ST[lang] || ST.en; return { missions: [Y.missions, Y.missionsCard], weapons: [Y.weapons, Y.weaponsCard], developers: [Y.dev, Y.devCard] }; };
