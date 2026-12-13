// Missions: story missions and side missions of GTA V (GTA Wiki list), linked to our heist pages.
const { missions, wikiUrl, esc } = require('../lib/data.js');
const { page } = require('../lib/writer.js');

module.exports = function buildMissions(lang, s) {
  const { S, HX, T } = s;
  const M = S.missions, X = S.titles;
  const strands = [...new Set(missions.side.map(m => m.strand))];
  // Parentheses of wiki titles (« Chop (mission) ») are escaped so the Markdown link does not end early.
  const url = m => wikiUrl(m.wiki).replace(/\(/g, '%28').replace(/\)/g, '%29');
  const name = m => `[${m.name}](${url(m)})${m.heist ? ` · [${M.heist}](../heists/${m.heist}.md)` : ''}`;
  page(lang, 'gta-v/missions/index.md', { title: X.missions, parent: T.gtav, nav_order: 7 }, `
# ${X.missions}

${M.intro}

## ${M.storyHead(missions.story.length)}

| ${M.storyCols.join(' | ')} |
|---|---|---|---|
${missions.story.map((m, i) => `| ${i + 1} | ${name(m)} | ${m.giver ? esc(m.giver) : '—'} | ${esc(m.part)} |`).join('\n')}

${M.note}

## ${M.sideHead}

| ${M.sideCols.join(' | ')} |
|---|---|
${strands.map(st => `| ${esc(st)} | ${missions.side.filter(m => m.strand === st).map(name).join(', ')} |`).join('\n')}

${M.sources}
`);
};
