// Characters: protagonists and every ped model of the game, one page per model name prefix.
const { peds, FIVEM_PED, esc } = require('../lib/data.js');
const { row, codeRow, vcard, vgrid, picture, cardName, subtitle, wikiPictures } = require('../lib/html.js');
const { page, link } = require('../lib/writer.js');
const { groupByModel, shortName } = require('../lib/groups.js');

// Groups follow the prefix of the model name (a_c_ animals, a_f_/a_m_ ambient, g_ gang, s_ scenario, ig_ story, cs_/csb_ cutscene, mp_ multiplayer, u_ unique).
const GROUPS = [
  ['animals', m => m.startsWith('a_c_'), 'a_c_deer'],
  ['ambient', m => /^a_[fm]_/.test(m), 'a_m_y_hipster_01'],
  ['gang', m => m.startsWith('g_'), 'g_m_y_ballaorig_01'],
  ['scenario', m => m.startsWith('s_'), 's_m_y_cop_01'],
  ['story', m => m.startsWith('ig_'), 'ig_lestercrest'],
  ['cutscene', m => /^csb?_/.test(m), 'cs_lamardavis'],
  ['multiplayer', m => m.startsWith('mp_'), 'mp_m_freemode_01'],
  ['unique', m => m.startsWith('u_'), 'u_m_y_imporage'],
  ['other', () => true, 'player_one'],
];
const groupOf = m => GROUPS.find(g => g[1](m))[0];
// The three protagonists: ped models of the ped types PLAYER_0/1/2 in the game data; full names from the GTA Wiki.
const HEROES = [['player_zero', 'Michael De Santa'], ['player_one', 'Franklin Clinton'], ['player_two', 'Trevor Philips']];

module.exports = function buildCharacters(lang, s) {
  const { S, L, T, t } = s;
  const C = S.characters, X = S.titles;
  const list = g => peds.filter(p => groupOf(p.model) === g);
  const pic = g => { const p = peds.find(x => x.model === g[2] && x.image) || list(g[0]).find(x => x.image); return p ? FIVEM_PED(p.model) : undefined; };
  page(lang, 'gta-v/characters/index.md', { title: X.characters, parent: T.gtav, nav_order: 4, has_children: true, has_toc: false,
    cards: GROUPS.filter(g => list(g[0]).length).map(g => ({ title: C.groups[g[0]], url: link(lang, `/gta-v/characters/${g[0]}.html`), image: pic(g), fit: 'contain', badge: String(list(g[0]).length) })) }, `
# ${X.characters}

${C.intro}

## ${C.protagonistsHead}

| ${C.protagonistsCols.join(' | ')} |
|---|---|---|
${HEROES.map(([m, name]) => `| [${name}](other.md#${m}) | \`${m}\` | \`${peds.find(p => p.model === m).hash}\` |`).join('\n')}

## ${C.pedsHead}

${C.pedsIntro(peds.length)}

{% include cards.html items=page.cards %}

${C.sources}
`);
  GROUPS.forEach(([g], i) => {
    const cards = list(g).map(p => vcard({ id: p.model, media: picture(p.image ? FIVEM_PED(p.model) : p.imageUrl, p.model, t.words.noImage, '', 'person'),
      body: `${cardName(p.name || p.model)}${p.name ? subtitle(p.model) : ''}<dl class="vfields">${codeRow('Model', p.model, L)}${codeRow('Hash', String(p.hash), L)}${row(C.type, `<code>${esc(p.type)}</code>`, p.type)}${row(C.dlc, `<code>${esc(p.dlc)}</code>`, p.dlc)}${groupByModel[p.model] ? row(L.belongsTo, `<a href="../groups/${groupByModel[p.model].slug}.html">${esc(shortName(groupByModel[p.model]))}</a>`) : ''}</dl>` }));
    page(lang, `gta-v/characters/${g}.md`, { title: C.groups[g], parent: X.characters, grand_parent: T.gtav, nav_order: i + 1, nav_exclude: true }, `
# ${C.groups[g]}

${C.groupIntro(cards.length)}

${vgrid(cards)}

${C.sources}${wikiPictures(list(g), t)}
`);
  });
};
module.exports.groupOf = groupOf;
