// Missions: GTA V story missions (one page each, grouped by part), side missions, Strangers and Freaks
// (one page each, grouped by character) and the GTA Online contact missions (tables by contact).
// Facts: tools/build/data/missions.json (GTA Wiki infoboxes and lists; script names checked in the decompiled game scripts).
const { missions, wikiUrl, esc, ART, DATE_2 } = require('../lib/data.js');
const { row, codeRow, vgrid, factsList, copyBtn, picture, cardName } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');
const { scope, keyOf, englishNote } = require('../lib/tr.js');

const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const DECOMPILED = f => `https://github.com/Sainan/GTA-V-Decompiled-Scripts/blob/HEAD/decompiled_scripts/${f}.c`;
const wikiLink = w => wikiUrl(w).replace(/\(/g, '%28').replace(/\)/g, '%29');
const imageCredit = (m, label) => m.imageFile ? `<small>${label}: [GTA Wiki](${wikiLink('File:' + m.imageFile)}) (Rockstar Games)</small>` : '';

// Every mission gets one entry: where its page is and how to list it.
const story = missions.story.map(m => ({ ...m, kind: 'story', dir: 'story', slug: slug(m.name) }));
const sideOnly = missions.side.filter(m => !story.some(s => s.name === m.name)).map(m => ({ ...m, kind: 'side', dir: 'side', slug: slug(m.name) }));
const strangers = missions.strangers.flatMap(s => s.missions.map(m => ({ ...m, kind: 'strangers', dir: 'strangers-and-freaks', slug: slug(m.name), strand: s.character })));
const ALL = [...story, ...sideOnly, ...strangers];
const byName = {};
for (const m of ALL) byName[m.name.toLowerCase()] = byName[m.name.toLowerCase()] || m;
const sideEntry = m => story.find(s => s.name === m.name) || sideOnly.find(s => s.name === m.name);
const PART_ORDER = [...new Set(story.map(m => m.part))];

module.exports = function buildMissions(lang, s) {
  const { S, L, T, t } = s;
  const M = S.mx, X = S.titles;
  const src = sourcesLine(t, DATE_2);
  const dash = '—';
  // Texts of the GTA Wiki infoboxes in the page's language (keys missions.*). Mission, character and place names stay as in the game.
  let D = scope(lang);
  const newPage = () => { D = scope(lang); };
  const note = () => englishNote(lang, D.missing);
  const reward = x => D(`missions.reward.${keyOf(x)}`, x, 'reward of a mission; names of weapons, places, characters and activities stay as in the game');
  const content = x => D(`missions.unlocks-content.${keyOf(x)}`, x, 'content unlocked by a mission; names stay as in the game');
  const cond = x => D(`missions.unlock-condition.${keyOf(x)}`, x, 'condition that unlocks a mission');
  const partOf = p => D(`missions.part.${keyOf(p)}`, p, 'part of the story: place name, then Part I, II…');
  // link from a page in gta-v/missions/<dir>/ (depth 1) or gta-v/missions/ (depth 0) to a mission page
  const href = (m, depth) => `${depth ? '../' : ''}${m.dir}/${m.slug}.html`;
  // "Repossession" -> link when we have the mission, plain text otherwise
  const mlink = (name, depth) => { const m = byName[name.replace(/\s*\(.*\)$/, '').toLowerCase()]; return m ? `<a href="${href(m, depth)}">${esc(name)}</a>` : esc(name); };
  const unlockText = m => [...(m.unlockedBy || []), ...(m.unlockCond || []).map(cond)].join(', ') || M.unknown;
  const join = (a, f = esc) => a && a.length ? a.map(f).join(', ') : dash;
  const scriptRow = m => m.scripts && m.scripts.length ? codeRow(M.script, m.scripts.find(x => x.id) ? m.scripts.find(x => x.id).file : m.scripts[0].file, L) : row(M.script, M.unknown);
  const card = (m, depth, sub, rows) => `<div class="vcard vcard--heist" id="${m.slug}">${picture(m.image, m.name, t.words.noImage, 'cover', 'mission')}<div class="vbody">${cardName(m.name, href(m, depth))}<span class="vsub vsub--none" title="${esc(sub)}">${esc(sub)}</span><dl class="vfields vfields--wide">${rows.join('')}</dl></div></div>`;
  const storyCard = (m, depth) => card(m, depth, m.giver || M.noGiver, [
    row(M.characters, join(m.characters), (m.characters || []).join(', ')),
    row(M.location, esc(m.location || M.unknown), m.location || ''),
    row(M.reward, esc(join(m.reward, reward)), (m.reward || []).map(reward).join(', ')),
    row(M.goldCount, String((m.gold || []).length)),
    scriptRow(m),
  ]);
  const sfCard = m => card(m, 0, m.strand, [
    row(M.characters, join(m.characters), (m.characters || []).join(', ')),
    row(M.location, esc(m.location || M.unknown), m.location || ''),
    row(M.unlock, esc(unlockText(m)), unlockText(m)),
    row(M.goldCount, String((m.gold || []).length)),
  ]);
  const grid = vgrid;
  const onlineCount = missions.online.reduce((n, c) => n + c.groups.reduce((k, g) => k + g.missions.length, 0), 0);
  const pic = name => (ALL.find(m => m.name === name) || {}).image;

  // ---------- section page ----------
  page(lang, 'gta-v/missions/index.md', { title: X.missions, parent: T.gtav, nav_order: 7, has_children: true, has_toc: false, cards: [
    { title: M.storyTitle, url: link(lang, '/gta-v/missions/story-mode.html'), image: pic('Franklin and Lamar'), fit: 'cover', text: M.storyText(story.length) },
    { title: M.sideTitle, url: link(lang, '/gta-v/missions/side-missions.html'), image: pic('The Multi Target Assassination') || pic('The Hotel Assassination'), fit: 'cover', text: M.sideText(missions.side.length) },
    { title: M.strangersTitle, url: link(lang, '/gta-v/missions/strangers-and-freaks.html'), image: pic('Seeking the Truth') || strangers.find(m => m.image).image, fit: 'cover', text: M.strangersText(strangers.length, missions.strangers.length) },
    { title: M.onlineTitle, url: link(lang, '/gta-v/missions/gta-online.html'), image: ART('missions'), text: M.onlineText(onlineCount, missions.online.length) },
  ] }, `
# ${X.missions}

${M.intro}

{% include cards.html items=page.cards %}

${M.heistsLine}

${M.sources}: [GTA Wiki](https://gta.fandom.com/wiki/Missions_in_GTA_V), [Sainan/GTA-V-Decompiled-Scripts](https://github.com/Sainan/GTA-V-Decompiled-Scripts). ${src}
`);

  // ---------- story mode: one heading per part ----------
  newPage();
  const storyParts = PART_ORDER.map(p => `## ${esc(partOf(p))}\n\n${grid(story.filter(m => m.part === p).map(m => storyCard(m, 0)))}`).join('\n\n');
  page(lang, 'gta-v/missions/story-mode.md', { title: M.storyTitle, parent: X.missions, grand_parent: T.gtav, nav_order: 1, has_toc: false }, `
# ${M.storyTitle}

${M.storyIntro(story.length)}

${storyParts}

${M.storyNote}

${M.sources}: [GTA Wiki, Missions in GTA V](https://gta.fandom.com/wiki/Missions_in_GTA_V). ${src}${note()}
`);

  // ---------- side missions: one heading per strand ----------
  const strands = [...new Set(missions.side.map(m => m.strand))];
  newPage();
  page(lang, 'gta-v/missions/side-missions.md', { title: M.sideTitle, parent: X.missions, grand_parent: T.gtav, nav_order: 2, has_toc: false }, `
# ${M.sideTitle}

${M.sideIntro}

${strands.map(st => `## ${esc(st)}\n\n${grid(missions.side.filter(m => m.strand === st).map(m => { const e = sideEntry(m); return storyCard(e, 0); }))}`).join('\n\n')}

${M.sources}: [GTA Wiki, Missions in GTA V](https://gta.fandom.com/wiki/Missions_in_GTA_V). ${src}${note()}
`);

  // ---------- Strangers and Freaks: one heading per character ----------
  newPage();
  page(lang, 'gta-v/missions/strangers-and-freaks.md', { title: M.strangersTitle, parent: X.missions, grand_parent: T.gtav, nav_order: 3, has_toc: false }, `
# ${M.strangersTitle}

${M.strangersIntro}

${missions.strangers.map(sx => `## ${esc(sx.character)}

${sx.scripts.length ? `${M.strandScripts}: ${sx.scripts.map(f => `\`${f}\``).join(', ')}` : ''}

${grid(strangers.filter(m => m.strand === sx.character).map(sfCard))}`).join('\n\n')}

${M.sources}: [GTA Wiki, Strangers and Freaks](https://gta.fandom.com/wiki/Strangers_and_Freaks), [Sainan/GTA-V-Decompiled-Scripts](https://github.com/Sainan/GTA-V-Decompiled-Scripts). ${src}${note()}
`);

  // ---------- GTA Online contact missions: one table per contact ----------
  const colOf = h => /^rank/i.test(h) ? M.cols.rank : /^players/i.test(h) ? M.cols.players : /^rp/i.test(h) ? M.cols.rp : /^money/i.test(h) ? M.cols.money : /^added/i.test(h) ? M.cols.added : h;
  page(lang, 'gta-v/missions/gta-online.md', { title: M.onlineTitle, parent: X.missions, grand_parent: T.gtav, nav_order: 4 }, `
# ${M.onlineTitle}

${M.onlineIntro(onlineCount, missions.online.length)}

${missions.online.map(c => `## ${esc(c.contact)}

${c.groups.map(g => `${g.title ? `### ${esc(g.title)}\n\n` : ''}| ${M.cols.mission} | ${g.headers.map(colOf).join(' | ')} |
|---|${g.headers.map(() => '---').join('|')}|
${g.missions.map(x => `| <span id="${slug(c.contact)}-${slug(x.name)}">${esc(x.name)}</span> | ${g.headers.map((h, i) => esc(x.cells[i] || dash).replace(/\|/g, '/')).join(' | ')} |`).join('\n')}`).join('\n\n')}`).join('\n\n')}

${M.onlineNote}

${M.sources}: [GTA Wiki, Contact Missions](https://gta.fandom.com/wiki/Contact_Missions). ${src}
`);

  // ---------- one page per mission ----------
  const parentOf = m => m.kind === 'story' ? M.storyTitle : m.kind === 'side' ? M.sideTitle : M.strangersTitle;
  ALL.forEach((m, i) => {
    newPage();
    const scripts = (m.scripts || []).map(x => `<span class="dd-code"><code>${esc(x.file)}</code>${copyBtn(x.file, L)}</span> <a href="${DECOMPILED(x.file)}">.c</a>${x.id ? ` <span class="muted">(${esc(x.id)})</span>` : ` <span class="muted">(${M.noId})</span>`}`);
    const strandScripts = m.kind === 'strangers' ? (missions.strangers.find(sx => sx.character === m.strand).scripts || []) : [];
    const sideStrand = (missions.side.find(x => x.name === m.name) || {}).strand;
    const facts = [
      [M.game, 'GTA V'],
      m.kind === 'story' ? [M.part, esc(partOf(m.part))] : [M.strand, esc(m.strand)],
      sideStrand && m.kind === 'story' ? [M.strand, esc(sideStrand)] : null,
      [M.giver, esc(m.giver || (m.kind === 'strangers' ? m.strand : M.noGiver))],
      [M.characters, join(m.characters)],
      [M.location, esc(m.location || M.unknown)],
      [M.unlockedBy, [...(m.unlockedBy || []).map(x => mlink(x, 1)), ...(m.unlockCond || []).map(x => esc(cond(x)))].join(', ') || dash],
      [M.unlocks, m.unlocks && m.unlocks.length ? m.unlocks.map(x => mlink(x, 1)).join(', ') : dash],
      [M.reward, join(m.reward, x => esc(reward(x)))],
      [M.achievement, join(m.achievement)],
      m.heist ? [M.heist, `<a href="../../heists/${m.heist}.html">${esc(m.name)}</a>`] : null,
      [M.scripts, scripts.length ? scripts.join('<br>') : strandScripts.length ? `${M.strandOnly}: ${strandScripts.map(f => `<code>${esc(f)}</code>`).join(', ')}` : M.unknown],
    ].filter(Boolean);
    page(lang, `gta-v/missions/${m.dir}/${m.slug}.md`, { title: m.name, parent: parentOf(m), grand_parent: X.missions, nav_order: i + 1, nav_exclude: true }, `
# ${esc(m.name)}

${m.image ? `<img class="dd-banner dd-banner--photo" src="${m.image}" alt="${esc(m.name)}" width="1200" height="675" loading="lazy">\n\n${imageCredit(m, M.image)}` : ''}

${factsList(facts)}

${m.heist ? `${M.heistLine(`[${m.name}](../../heists/${m.heist}.md)`)}\n` : ''}
## ${M.gold}

${m.gold && m.gold.length ? m.gold.map((g, k) => `- ${g.name ? `**${esc(g.name)}**: ` : ''}${esc(D(`missions.${m.dir}-${m.slug}.gold-${k + 1}`, g.goal, `gold medal goal${g.name ? ` "${g.name}" (medal name stays as in the game)` : ''}`))}`).join('\n') : M.noGold}

${m.unlocksContent && m.unlocksContent.length ? `## ${M.unlockedContent}\n\n${m.unlocksContent.map(x => `- ${esc(content(x))}`).join('\n')}\n` : ''}
<small>${M.sources}: GTA Wiki ([${esc(m.wiki.split('#')[0])}](${wikiLink(m.wiki)}))${(m.scripts || []).length ? ', Sainan/GTA-V-Decompiled-Scripts' : ''}. ${(m.scripts || []).length ? M.scriptNote + ' ' : ''}${src}</small>${note()}
`);
  });
};
