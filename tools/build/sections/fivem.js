// FiveM section: landing page, basics (one page per topic), frameworks (one page each + comparison),
// libraries, resources and developer tools (card grids). Facts: data/fivem.js; texts: i18n/fivem.js.
const F = require('../data/fivem.js');
const FX = require('../i18n/fivem.js');
const TUTX = require('../i18n/fivem-tutorials.js');
const GB = require('../data/fivem-gamebuild.js');
const { TUTORIALS, TUTORIAL_SOURCES } = require('../data/tutorials/index.js');
const fs = require('fs'), path = require('path');
const { esc, ROOT, vehicles, weapons, peds, ipls, CLASS_SLUG, byName } = require('../lib/data.js');
const { copyBtn, row, vcard, vgrid, factsList, picture, cardName } = require('../lib/html.js');
const { page, link } = require('../lib/writer.js');
const { scope, keyOf, englishNote, readMd, inline } = require('../lib/tr.js');

const code = (v, L) => `<code>${esc(v)}</code>${copyBtn(v, L)}`;
// inline markdown inside HTML cards (kramdown does not parse it there): `code` and [text](page.md)
const mdInline = str => esc(str).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, a, h) => `<a href="${h.replace(/index\.md$/, '').replace(/\.md$/, '.html')}">${a}</a>`);
const ext = (url, label) => `<a href="${url}" rel="noopener">${esc(label || url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a>`;

// Prose of the basics pages, { en, fr }; the other languages read the English text.
const P = {
  structure: {
    en: `A resource is a folder in \`resources/\` with a \`fxmanifest.lua\`. The server can start, stop and restart it at any time. Folders named in brackets, like \`[gameplay]\`, are categories: \`ensure [gameplay]\` starts everything inside.

- **Client scripts** run in each player's game: drawing, controls, NUI, natives that act on the local world.
- **Server scripts** run once on the server: database, money, items, permissions. The server must check everything a client sends.
- **Shared scripts** run on both sides: configuration, locales, constants.

Client and server talk with events (\`TriggerServerEvent\`, \`TriggerClientEvent\`, \`RegisterNetEvent\`), with callbacks (ox_lib \`lib.callback\` or the framework's own), and share state with state bags. Resources call each other with exports.

Runtimes: **Lua** (CfxLua, Lua 5.4 with vectors, quaternions and backtick hashes like \`\` \`adder\` \`\`), **JavaScript** (ES2017 on the client; Node.js 16 on the server, or 22 with \`node_version '22'\`) and **C#**.`,
    fr: `Une ressource est un dossier de \`resources/\` qui contient un \`fxmanifest.lua\`. Le serveur peut la démarrer, l'arrêter et la redémarrer à tout moment. Les dossiers entre crochets, comme \`[gameplay]\`, sont des catégories : \`ensure [gameplay]\` démarre tout ce qu'ils contiennent.

- **Scripts client** : ils tournent dans le jeu de chaque joueur (affichage, touches, NUI, natives qui agissent sur le monde local).
- **Scripts serveur** : ils tournent une fois sur le serveur (base de données, argent, objets, permissions). Le serveur doit vérifier tout ce qu'envoie un client.
- **Scripts partagés** : ils tournent des deux côtés (configuration, traductions, constantes).

Client et serveur se parlent par events (\`TriggerServerEvent\`, \`TriggerClientEvent\`, \`RegisterNetEvent\`), par callbacks (\`lib.callback\` d'ox_lib ou ceux du framework) et partagent un état avec les state bags. Les ressources s'appellent entre elles par exports.

Runtimes : **Lua** (CfxLua, Lua 5.4 avec vecteurs, quaternions et hash entre accents graves comme \`\` \`adder\` \`\`), **JavaScript** (ES2017 côté client ; Node.js 16 côté serveur, ou 22 avec \`node_version '22'\`) et **C#**.`,
  },
  exportsExample: `-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)`,
  statebags: {
    en: `State bags are key/value pairs attached to an entity, a player or the whole server, synced by OneSync. They replace bursts of events for shared state.

| Bag | Code | Who can write (default) |
|---|---|---|
| Entity | \`Entity(vehicle).state.fuel\` | the server and the entity's owner |
| Player | \`Player(source).state.job\` (server), \`LocalPlayer.state.job\` (client) | the server and that player |
| Global | \`GlobalState.weather\` | the server only |

- State set by the server is replicated; state set by a client is not, unless it uses \`state:set(key, value, true)\`.
- Only the top-level key replicates: \`state.x.y = 1\` is not sent. Use flat keys such as \`state['x:y']\`.
- \`setr sv_stateBagStrictMode true\` (server 12739+) lets only the server write. Never trust a value a client could write: check permissions in server memory.`,
    fr: `Les state bags sont des paires clé/valeur attachées à une entité, un joueur ou tout le serveur, synchronisées par OneSync. Ils remplacent les rafales d'events pour un état partagé.

| Sac | Code | Qui peut écrire (par défaut) |
|---|---|---|
| Entité | \`Entity(vehicle).state.fuel\` | le serveur et le propriétaire de l'entité |
| Joueur | \`Player(source).state.job\` (serveur), \`LocalPlayer.state.job\` (client) | le serveur et ce joueur |
| Global | \`GlobalState.weather\` | le serveur seulement |

- Un état écrit par le serveur est répliqué ; écrit par un client, il ne l'est pas, sauf avec \`state:set(key, value, true)\`.
- Seule la clé du premier niveau est répliquée : \`state.x.y = 1\` n'est pas envoyé. Utilisez des clés plates comme \`state['x:y']\`.
- \`setr sv_stateBagStrictMode true\` (serveur 12739+) ne laisse écrire que le serveur. Ne faites jamais confiance à une valeur qu'un client pourrait écrire : vérifiez les droits dans la mémoire du serveur.`,
  },
  statebagExample: `-- server: the value is replicated to every client
Entity(vehicle).state:set('locked', true, true)

-- client: react to the change
AddStateBagChangeHandler('locked', nil, function(bagName, key, value)
  local entity = GetEntityFromStateBagName(bagName)
  if entity == 0 then return end
  -- the old value is still in the bag here; the handler cannot refuse the change
end)`,
  onesync: {
    en: `OneSync is the server-side sync of FiveM, built on GTA Online's code. The server knows every entity and decides who receives what.

| \`onesync\` | Meaning |
|---|---|
| \`on\` | Full state awareness (Infinity): up to 2048 players, entities culled outside a 424-unit focus zone. |
| \`legacy\` | Compatibility mode, not recommended. |
| \`off\` | Peer-to-peer; the server only relays. |

- Free up to 48 slots; more needs a paid Cfx tier.
- On FiveM for GTA V Enhanced, the big mode is the only one.
- Create entities on the server with \`CreateVehicleServerSetter(model, type, x, y, z, heading)\`; \`SetEntityOrphanMode(entity, 2)\` keeps them alive. Client-created entities depend on a client and can fail.
- \`playerEnteredScope\` and \`playerLeftScope\` are costly: prefer state bags.

**Routing buckets** split players and entities into separate worlds (sessions, character screen, game modes), not interiors. \`sv_entityLockdown\` or \`SetRoutingBucketEntityLockdownMode\` (\`strict\`, \`relaxed\`, \`inactive\`) controls whether clients may create entities.`,
    fr: `OneSync est la synchronisation côté serveur de FiveM, bâtie sur le code de GTA Online. Le serveur connaît chaque entité et décide qui reçoit quoi.

| \`onesync\` | Sens |
|---|---|
| \`on\` | Connaissance complète de l'état (Infinity) : jusqu'à 2048 joueurs, entités masquées hors d'une zone de 424 unités. |
| \`legacy\` | Mode de compatibilité, déconseillé. |
| \`off\` | Pair à pair ; le serveur ne fait que relayer. |

- Gratuit jusqu'à 48 places ; au-delà, une offre Cfx payante.
- Sur FiveM pour GTA V Enhanced, le grand mode est le seul.
- Créez les entités sur le serveur avec \`CreateVehicleServerSetter(model, type, x, y, z, heading)\` ; \`SetEntityOrphanMode(entity, 2)\` les garde en vie. Une entité créée par un client dépend de ce client et peut échouer.
- \`playerEnteredScope\` et \`playerLeftScope\` coûtent cher : préférez les state bags.

Les **routing buckets** séparent joueurs et entités en mondes distincts (sessions, écran de personnage, modes de jeu), pas les intérieurs. \`sv_entityLockdown\` ou \`SetRoutingBucketEntityLockdownMode\` (\`strict\`, \`relaxed\`, \`inactive\`) dit si les clients peuvent créer des entités.`,
  },
  nui: {
    en: `NUI is the HTML/JS interface of a resource, shown as a full-screen page over the game.

1. Declare the page with \`ui_page\` and list every file it loads in \`files\`. Files are served from \`https://cfx-nui-<resource>/\`.
2. Lua to page: \`SendNUIMessage(table)\`; the page receives it in a \`message\` event.
3. Page to Lua: a POST to \`https://<resource>/<name>\`, handled by \`RegisterNUICallback\`. Always answer the callback, or the request hangs.
4. Give the mouse and keyboard with \`SetNuiFocus(true, true)\`, and give them back when the page closes.

- With \`nui_callback_strict_mode 'true'\` (default on Enhanced), only the resource's own page may call its callbacks.
- Debug the page at \`http://localhost:13172/\` or with \`nui_devTools\` in F8.`,
    fr: `La NUI est l'interface HTML/JS d'une ressource, affichée comme une page plein écran au-dessus du jeu.

1. Déclarez la page avec \`ui_page\` et listez chaque fichier qu'elle charge dans \`files\`. Les fichiers sont servis depuis \`https://cfx-nui-<ressource>/\`.
2. Du Lua vers la page : \`SendNUIMessage(table)\` ; la page le reçoit dans un event \`message\`.
3. De la page vers le Lua : un POST vers \`https://<ressource>/<nom>\`, traité par \`RegisterNUICallback\`. Répondez toujours au callback, sinon la requête reste bloquée.
4. Donnez souris et clavier avec \`SetNuiFocus(true, true)\` et rendez-les quand la page se ferme.

- Avec \`nui_callback_strict_mode 'true'\` (par défaut sur Enhanced), seule la page de la ressource peut appeler ses callbacks.
- Déboguez la page sur \`http://localhost:13172/\` ou avec \`nui_devTools\` dans F8.`,
  },
  nuiLua: `-- client.lua
RegisterCommand('shop', function()
  SetNuiFocus(true, true)
  SendNUIMessage({ action = 'open' })
end)

RegisterNUICallback('close', function(data, cb)
  SetNuiFocus(false, false)
  cb({ ok = true })
end)`,
  nuiJs: `// web/app.js
window.addEventListener('message', (e) => {
  if (e.data.action === 'open') document.body.hidden = false;
});

function close() {
  fetch(\`https://\${GetParentResourceName()}/close\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify({}),
  });
}`,
  builds: {
    en: `\`sv_enforceGameBuild\` sets which game update (DLC content) every player loads. Each build includes everything before it. Set it at startup (number or alias), or require a minimum in a manifest with \`dependency '/gameBuild:<value>'\`.`,
    fr: `\`sv_enforceGameBuild\` fixe la mise à jour du jeu (contenu des DLC) que chaque joueur charge. Chaque build contient tout ce qui précède. Réglez-le au démarrage (numéro ou alias), ou exigez un minimum dans un manifeste avec \`dependency '/gameBuild:<valeur>'\`.`,
  },
  buildsNotes: {
    en: ['FiveM for GTA V Enhanced supports only the latest build, loaded when the convar is missing; `sv_enforceGameBuild 1` gives the base game without DLC. The older builds apply to FiveM Legacy.', 'Build 1604 also contains every update released before Arena War (2013 to 2018).', 'Some content of the game data exists only on GTA V Enhanced: the five Expanded & Enhanced vehicles (pack `mpg9ec`) do not spawn on FiveM Legacy. They are marked « Enhanced only » in our [vehicle catalogue](../../gta-v/vehicles/catalogue/index.md).'],
    fr: ['FiveM pour GTA V Enhanced ne prend en charge que le dernier build, chargé quand la convar manque ; `sv_enforceGameBuild 1` donne le jeu de base sans DLC. Les anciens builds valent pour FiveM Legacy.', 'Le build 1604 contient aussi toutes les mises à jour sorties avant Arena War (de 2013 à 2018).', 'Une partie du contenu des données du jeu n\'existe que sur GTA V Enhanced : les cinq véhicules Expanded & Enhanced (pack `mpg9ec`) n\'apparaissent pas sur FiveM Legacy. Ils sont marqués « Enhanced only » dans notre [catalogue de véhicules](../../gta-v/vehicles/catalogue/index.md).'],
  },
  escrow: {
    en: `Asset Escrow is Cfx's protection for paid resources: the code is encrypted and a server that does not own the asset cannot start it (console: "You lack the required entitlement").

- **Encrypted:** Lua files and the YFT, YDD and YDR models. NUI files are not encrypted.
- **Left open:** \`fxmanifest.lua\`, non-Lua files and every path listed in \`escrow_ignore\` (single files or globs like \`'stream/**/*.yft'\`).
- **Upload:** on portal.cfx.re, create an asset from a zip (1 GB maximum); re-upload replaces the version for new downloads.
- **Sale:** through a Tebex package that delivers the asset; the buyer gets it in their Cfx account and by e-mail. Assets cannot be moved to another account; a subscription asset stops when the subscription ends.
- Obfuscating your code on top is not needed. Escrow is not available on FiveM for GTA V Enhanced yet.`,
    fr: `L'Asset Escrow est la protection de Cfx pour les ressources payantes : le code est chiffré et un serveur qui ne possède pas l'asset ne peut pas le démarrer (console : « You lack the required entitlement »).

- **Chiffré :** les fichiers Lua et les modèles YFT, YDD et YDR. Les fichiers NUI ne sont pas chiffrés.
- **Laissé ouvert :** \`fxmanifest.lua\`, les fichiers non Lua et chaque chemin listé dans \`escrow_ignore\` (fichiers seuls ou jokers comme \`'stream/**/*.yft'\`).
- **Envoi :** sur portal.cfx.re, créez un asset depuis un zip (1 Go maximum) ; un nouvel envoi remplace la version pour les prochains téléchargements.
- **Vente :** par un paquet Tebex qui livre l'asset ; l'acheteur le reçoit sur son compte Cfx et par e-mail. Un asset ne se transfère pas à un autre compte ; un asset par abonnement s'arrête avec l'abonnement.
- Obfusquer le code en plus n'est pas nécessaire. L'Escrow n'est pas encore disponible sur FiveM pour GTA V Enhanced.`,
  },
  escrowExample: `escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}`,
};

const SRC = {
  manifest: 'scripting-reference/resource-manifest/resource-manifest/', structure: 'scripting-manual/introduction/introduction-to-resources/',
  statebags: 'scripting-manual/networking/state-bags/', onesync: 'scripting-reference/onesync/', nui: 'scripting-manual/nui-development/',
  servercfg: 'server-manual/server-commands/', enforce: 'server-manual/server-commands/#sv_enforcegamebuild-build', builds: 'server-manual/server-commands/#sv_enforcegamebuild-build', escrow: 'server-manual/asset-escrow/',
};
// Every { en, fr } text of P, data/fivem.js and data/fivem-gamebuild.js gets a stable key (its path, list items by slug or name)
// so that the other languages read it from i18n/data/<lang>/fivem.json (see lib/tr.js).
(function keyTexts(o, at) {
  if (!o || typeof o !== 'object') return;
  if (!Array.isArray(o) && (typeof o.en === 'string' || Array.isArray(o.en))) { Object.defineProperty(o, '__key', { value: at }); return; }
  if (Array.isArray(o)) o.forEach((x, i) => keyTexts(x, `${at}.${x && (x.slug || x.name) ? keyOf(x.slug || x.name) : Array.isArray(x) && typeof x[0] === 'string' ? keyOf(x[0]) : i + 1}`));
  else for (const [k, v] of Object.entries(o)) keyTexts(v, at ? `${at}.${keyOf(k)}` : keyOf(k));
})({ basics: P, data: F, gamebuild: GB }, '');
const BASICS = ['structure', 'manifest', 'statebags', 'onesync', 'nui', 'servercfg', 'builds', 'enforce', 'escrow'];
const BASIC_FILE = { structure: 'resource-structure', manifest: 'fxmanifest', statebags: 'state-bags', onesync: 'onesync', nui: 'nui', servercfg: 'server-cfg', builds: 'game-builds', enforce: 'sv-enforcegamebuild', escrow: 'asset-escrow' };

module.exports = function buildFivem(lang, s) {
  const { t, L } = s;
  const X = FX[lang] || FX.en;
  // tx({ en, fr }): the text in the page's language. French is written next to the English in the code; the other languages
  // come from i18n/data/<lang>/fivem.json. enNote() closes a page: English note while one of its texts fell back to English.
  let D = scope(lang);
  const tx = o => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return o;
    const key = o.__key ? `fivem.${o.__key}` : null;
    if (lang !== 'en' && o[lang]) { if (key) inline(lang, key, o[lang]); return o[lang]; }
    if (!key) return o.en;
    return Array.isArray(o.en) ? o.en.map((x, i) => D(`${key}.${i + 1}`, x)) : D(key, o.en);
  };
  const accounts = f => D(`fivem.data.frameworks.${keyOf(f.slug)}.accounts`, f.accounts, 'money accounts of the framework; keep the code in backticks');
  const enNote = () => { const n = englishNote(lang, D.missing); D = scope(lang); return n; };
  const T = { ...X.titles };
  const cfxLine = p => `${X.lab.source}: [Cfx documentation](${F.CFX(p)}). ${t.words.consulted} ${F.DATE_FIVEM}.`;
  const TX = TUTX[lang] || TUTX.en;
  const pageTitle = k => (k === 'enforce' ? 'sv_enforceGameBuild' : X.pages[k]);
  const sourcesList = list => `${X.lab.source}: ${list.map(([label, url]) => `[${label}](${url})`).join(', ')}. ${t.words.consulted} ${F.DATE_FIVEM}.`;

  // ---------- game builds: shared cells, content of each build ----------
  const buildCell = b => (b.n ? code('sv_enforceGameBuild ' + b.n, L) : `— (${TX.gb.included(b.in)})`);
  const aliasCell = b => (b.aliases ? b.aliases.split(', ').map(x => `\`${x}\``).join(', ') : '—');
  const nameCell = b => esc(b.name);
  const buildId = b => (b.n ? `build-${b.n}` : `build-${b.in}-${b.packs[0]}`);
  const isPack = (b, d) => b.packs.includes(d);
  const content = b => ({
    vehicles: b.vehicleDlc ? vehicles.filter(v => v.dlc === b.vehicleDlc).sort(byName) : [],
    weapons: weapons.filter(w => isPack(b, w.dlc)).sort((x, y) => x.name.localeCompare(y.name)),
    peds: peds.filter(p => isPack(b, p.dlc)).length,
    ipls: ipls.filter(p => isPack(b, p.dlc)).length,
  });
  const iplPage = b => (b.packs[0] && fs.existsSync(path.join(ROOT, 'gta-v', 'places', 'ipls', b.packs[0] + '.md')) ? `${b.packs[0]}.md` : 'index.md');
  const hasContent = c => c.vehicles.length || c.weapons.length || c.peds || c.ipls;

  function buildEnforcePage() {
    const rows = F.builds.map(b => {
      const c = content(b), id = buildId(b), base = b.n === 1;
      const num = (x, href) => (base ? '—' : x ? `[${x}](${href})` : '0');
      const empty = !base && !hasContent(c);
      return `| ${buildCell(b)} | ${aliasCell(b)} | ${nameCell(b)} | ${b.year || '—'} | ${empty ? TX.gb.notInData : num(c.vehicles.length, '#' + id) + (b.enhancedOnly ? ` (${TX.gb.enhancedOnly})` : '')} | ${empty ? '' : num(c.weapons.length, '#' + id)} | ${empty ? '' : num(c.peds, '../../gta-v/characters/index.md')} | ${empty ? '' : num(c.ipls, '../../gta-v/places/ipls/' + iplPage(b))} |`;
    }).join('\n');
    const sections = F.builds.filter(b => b.n !== 1 && hasContent(content(b))).map(b => {
      const c = content(b);
      const lines = [];
      if (c.vehicles.length) lines.push(`**${TX.gb.vehicles} (${c.vehicles.length}${b.enhancedOnly ? ', ' + TX.gb.enhancedOnly : ''}):** ${c.vehicles.map(v => `[${esc(v.name)}](../../gta-v/vehicles/catalogue/${CLASS_SLUG[v.class]}.md#${v.spawn})`).join(' · ')}`);
      if (c.weapons.length) lines.push(`**${TX.gb.weapons} (${c.weapons.length}):** ${c.weapons.map(w => `[${esc(w.name)}](../../gta-v/weapons/details/${w.hash.toLowerCase()}.md)`).join(' · ')}`);
      if (c.peds) lines.push(`**${TX.gb.peds}:** [${c.peds}](../../gta-v/characters/index.md)`);
      if (c.ipls) lines.push(`**${TX.gb.ipls}:** [${c.ipls}](../../gta-v/places/ipls/${iplPage(b)})`);
      const label = b.n ? `${b.n} · ${b.name === '—' ? b.aliases : esc(b.name)}` : `${esc(b.name)} (${TX.gb.included(b.in)})`;
      return `<h3 id="${buildId(b)}">${label}${b.year ? ` · ${b.year}` : ''}</h3>\n\n${lines.join('\n\n')}`;
    }).join('\n\n');
    page(lang, 'fivem/basics/sv-enforcegamebuild.md', { title: 'sv_enforceGameBuild', parent: T.basics, grand_parent: T.fivem, nav_order: 8 }, `
# sv_enforceGameBuild

${tx(GB.intro)}

${tx(GB.setIt)}

\`\`\`cfg
${GB.cfgExample}
\`\`\`

${tx(GB.tableIntro)}

| Build | ${TX.gb.aliases} | ${TX.gb.update} | ${TX.gb.year} | ${TX.gb.vehicles} | ${TX.gb.weapons} | ${TX.gb.peds} | ${TX.gb.ipls} |
|---|---|---|---|---|---|---|---|
${rows}

${tx(GB.platforms)}

${tx(GB.replaceExe)}

${tx(GB.inCode)}

\`\`\`lua
${GB.codeExample}
\`\`\`

${tx(GB.errors)}

## ${TX.gb.perBuild}

${TX.gb.perBuildIntro}

${sections}${enNote()}

<small>${sourcesList(GB.sources)}</small>
`);
  }

  // ---------- tutorials: one page per topic, bodies in data/tutorials/<slug>.<en|fr>.md, sources in data/tutorials/index.js ----------
  // A line "!tip text", "!warning text" or "!note text" becomes a Just the Docs callout with the label of the language.
  const colon = lang === 'fr' ? ' :' : ':';
  const callouts = md => md.replace(/^!(tip|warning|note) (.+)$/gm, (m, k, text) => `{: .${k} }\n**${TX.labels[k]}${colon}** ${text}`);
  function buildTutorials() {
    page(lang, 'fivem/tutorials/index.md', { title: TX.title, parent: T.fivem, nav_order: 2, has_children: true, has_toc: false,
      cards: TUTORIALS.map(slug => ({ title: TX.pages[slug][0], url: link(lang, `/fivem/tutorials/${slug}.html`), placeholder: 'tutorial', number: String(TUTORIALS.indexOf(slug) + 1), text: TX.pages[slug][1] })) }, `
# ${TX.title}

${TX.intro}

{% include cards.html items=page.cards %}
`);
    TUTORIALS.forEach((slug, i) => {
      const md = readMd(path.join(__dirname, '..', 'data', 'tutorials'), slug, lang);
      const text = md.text.replace(/\r\n/g, '\n');
      page(lang, `fivem/tutorials/${slug}.md`, { title: TX.pages[slug][0], parent: TX.title, grand_parent: T.fivem, nav_order: i + 1 }, `
# ${TX.pages[slug][0]}

${callouts(text.trim())}${englishNote(lang, md.missing)}

<small>${sourcesList(TUTORIAL_SOURCES[slug])}</small>
`);
    });
  }
  buildTutorials();

  // ---------- landing ----------
  page(lang, 'fivem/index.md', { title: T.fivem, nav_order: 3, has_children: true, has_toc: false, cards: [
    { title: T.basics, url: link(lang, '/fivem/basics/'), placeholder: 'basics', text: X.cards.basics },
    { title: TX.title, url: link(lang, '/fivem/tutorials/'), placeholder: 'tutorial', text: TX.card, badge: String(TUTORIALS.length) },
    { title: T.frameworks, url: link(lang, '/fivem/frameworks/'), placeholder: 'framework', text: X.cards.frameworks, badge: String(F.frameworks.length) },
    { title: T.libraries, url: link(lang, '/fivem/libraries.html'), placeholder: 'library', text: X.cards.libraries, badge: String(F.libraries.length) },
    { title: T.resources, url: link(lang, '/fivem/resources.html'), placeholder: 'resource', text: X.cards.resources, badge: String(F.resources.length) },
    { title: T.tools, url: link(lang, '/fivem/tools.html'), placeholder: 'tool', text: X.cards.tools, badge: String(F.tools.length) },
  ] }, `
# ${T.fivem}

${X.intro}

{% include cards.html items=page.cards %}
`);

  // ---------- basics ----------
  page(lang, 'fivem/basics/index.md', { title: T.basics, parent: T.fivem, nav_order: 1, has_children: true, has_toc: false,
    cards: BASICS.map(k => ({ title: pageTitle(k), url: link(lang, `/fivem/basics/${BASIC_FILE[k]}.html`), placeholder: 'basics' })) }, `
# ${T.basics}

${X.basicsIntro}

{% include cards.html items=page.cards size="small" %}
`);
  const basic = (k, i, body) => page(lang, `fivem/basics/${BASIC_FILE[k]}.md`, { title: X.pages[k], parent: T.basics, grand_parent: T.fivem, nav_order: i + 1 }, `
# ${X.pages[k]}

${body.trim()}${enNote()}

<small>${cfxLine(SRC[k])}</small>
`);
  basic('structure', 0, `${tx(P.structure)}

\`\`\`lua
${P.exportsExample}
\`\`\``);
  basic('manifest', 1, `| ${X.lab.field} | ${X.lab.meaning} |
|---|---|
${F.manifestFields.map(([f, m]) => `| \`${f}\` | ${tx(m)} |`).join('\n')}

## ${X.lab.example}

\`\`\`lua
${F.manifestExample}
\`\`\``);
  basic('statebags', 2, `${tx(P.statebags)}

## ${X.lab.example}

\`\`\`lua
${P.statebagExample}
\`\`\``);
  basic('onesync', 3, `${tx(P.onesync)}

| Native |
|---|
${F.routingNatives.map(n => `| ${code(n, L)} |`).join('\n')}`);
  basic('nui', 4, `${tx(P.nui)}

## ${X.lab.example}

\`\`\`lua
${P.nuiLua}
\`\`\`

\`\`\`js
${P.nuiJs}
\`\`\``);
  basic('servercfg', 5, `| ${X.lab.value} | ${X.lab.meaning} |
|---|---|
${F.serverCfg.map(([v, m]) => `| ${code(v, L)} | ${tx(m)} |`).join('\n')}`);
  basic('builds', 6, `${tx(P.builds)}

${TX.gb.fullGuide}

| Build | ${TX.gb.aliases} | ${TX.gb.update} | ${TX.gb.year} |
|---|---|---|---|
${F.builds.map(b => `| ${buildCell(b)} | ${aliasCell(b)} | ${nameCell(b)} | ${b.year || '—'} |`).join('\n')}

${tx(P.buildsNotes).map(x => '- ' + x).join('\n')}`);
  buildEnforcePage();
  basic('escrow', 8, `${tx(P.escrow)}

\`\`\`lua
${P.escrowExample}
\`\`\``);

  // ---------- frameworks ----------
  const fwCard = f => ({ title: f.name, url: link(lang, `/fivem/frameworks/${f.slug}.html`), image: f.avatar, fit: 'contain', text: f.resource });
  page(lang, 'fivem/frameworks/index.md', { title: T.frameworks, parent: T.fivem, nav_order: 3, has_children: true, has_toc: false,
    cards: [...F.frameworks.map(fwCard), { title: T.compare, url: link(lang, '/fivem/frameworks/comparison.html'), placeholder: 'compare', text: X.cards.compare }] }, `
# ${T.frameworks}

${X.frameworksIntro}

{% include cards.html items=page.cards %}

## ${X.other}

| ${X.lab.name} | ${X.lab.what} | ${X.lab.licence} | ${X.lab.version} | ${X.lab.repo} |
|---|---|---|---|---|
${F.otherFrameworks.map(o => `| ${o.name} | ${tx(o.what)} | ${o.licence} | ${o.version} | ${ext(o.repo, 'GitHub')} · ${ext(o.docs, X.lab.docs)} |`).join('\n')}${enNote()}

<small>${X.versionNote(F.DATE_FIVEM)} ${X.lab.source}: [Cfx documentation](${F.CFX('server-manual/frameworks/')}), GitHub.</small>
`);
  F.frameworks.forEach((f, i) => {
    page(lang, `fivem/frameworks/${f.slug}.md`, { title: f.name, parent: T.frameworks, grand_parent: T.fivem, nav_order: i + 1 }, `
# ${f.name}

${tx(f.what)}

${factsList([
  [X.lab.licence, f.licence],
  [X.lab.version, esc(f.version)],
  [X.lab.repo, ext(f.repo)],
  [X.lab.docs, ext(f.docs)],
  [X.lab.deps, f.deps.map(d => `<code>${esc(d)}</code>`).join(', ')],
])}

## ${X.lab.install}

${tx(f.install)}

\`\`\`cfg
${f.ensure.join('\n')}
\`\`\`

## ${X.lab.concepts}

| ${X.lab.task} | Code |
|---|---|
${Object.entries(f.api).map(([k, v]) => `| ${X.api[k]} | ${code(v, L)} |`).join('\n')}
| ${X.accounts} | ${accounts(f)} |
| ${X.lab.tables} | ${D(`fivem.data.frameworks.${keyOf(f.slug)}.tables`, f.tables, 'database tables of the framework; keep the code in backticks')} |

## ${X.lab.events}

| Event | ${X.lab.side} | ${X.args} |
|---|---|---|
${f.events.map(([e, side, a]) => `| ${code(e, L)} | ${side} | ${a === null ? X.lab.unknown : `\`${a}\``} |`).join('\n')}

## ${X.lab.notes}

${tx(f.notes).map(x => '- ' + x).join('\n')}${enNote()}

<small>${X.versionNote(F.DATE_FIVEM)} ${X.lab.source}: ${ext(f.docs, X.lab.docs)}, ${ext(f.repo, 'GitHub')}.</small>
`);
  });
  const keys = Object.keys(F.frameworks[0].api);
  page(lang, 'fivem/frameworks/comparison.md', { title: T.compare, parent: T.frameworks, grand_parent: T.fivem, nav_order: 10 }, `
# ${T.compare}

${X.compareIntro}

| ${X.lab.task} | ${F.frameworks.map(f => `[${f.name}](${f.slug}.md)`).join(' | ')} |
|---|${F.frameworks.map(() => '---|').join('')}
${keys.map(k => `| ${X.api[k]} | ${F.frameworks.map(f => `<code>${esc(f.api[k])}</code>`).join(' | ')} |`).join('\n')}
| ${X.accounts} | ${F.frameworks.map(accounts).join(' | ')} |
| ${X.lab.licence} | ${F.frameworks.map(f => f.licence).join(' | ')} |${enNote()}

<small>${X.versionNote(F.DATE_FIVEM)}</small>
`);

  // ---------- libraries, resources and tools (card grids) ----------
  // 'two' = two cards per row on desktop (libraries, resources); the DisDev group always comes first
  const grid = (items, card, two) => {
    const groups = [...new Set(items.map(x => x.group))].sort((a, b) => (b === 'disdev') - (a === 'disdev'));
    return groups.map(g => `## ${X.groups[g]}

${vgrid(items.filter(x => x.group === g).map(card), `${two ? ' vgrid-two' : ''}${g === 'disdev' ? ' vgrid-disdev' : ''}`)}`).join('\n\n');
  };
  const libCard = x => vcard({ id: x.name.toLowerCase(), media: picture(`https://github.com/${x.owner}.png?size=160`, x.name, '', 'avatar', 'library'), body: `${cardName(x.name, x.repo)}<p class="vdesc">${mdInline(tx(x.what))}</p><dl class="vfields">${row(X.lab.licence, x.licence)}${row(X.lab.version, esc(x.version))}${row(X.lab.docs, ext(x.docs, X.lab.open))}<div><dt>${X.lab.usage}</dt><dd title="${esc(x.usage)}"><code>${esc(x.usage)}</code>${copyBtn(x.usage, L)}</dd></div></dl>` });
  page(lang, 'fivem/libraries.md', { title: T.libraries, parent: T.fivem, nav_order: 4 }, `
# ${T.libraries}

${X.librariesIntro}

${grid(F.libraries, libCard, true)}${enNote()}

<small>${X.versionNote(F.DATE_FIVEM)} ${X.lab.source}: GitHub, coxdocs.dev.</small>
`);
  page(lang, 'fivem/resources.md', { title: T.resources, parent: T.fivem, nav_order: 5 }, `
# ${T.resources}

${X.resourcesIntro}

${grid(F.resources, libCard, true)}${enNote()}

<small>${X.versionNote(F.DATE_FIVEM)} ${X.lab.source}: GitHub, coxdocs.dev.</small>
`);
  const toolCard = x => vcard({ media: picture(x.owner ? `https://github.com/${x.owner}.png?size=160` : '', x.name, '', 'avatar', 'tool'), body: `${cardName(x.name, x.url)}<p class="vdesc">${mdInline(tx(x.what))}</p><dl class="vfields">${row(X.lab.link, ext(x.url))}</dl>` });
  page(lang, 'fivem/tools.md', { title: T.tools, parent: T.fivem, nav_order: 6 }, `
# ${T.tools}

${X.toolsIntro}

${grid(F.tools, toolCard)}${enNote()}

<small>${t.words.consulted} ${F.DATE_FIVEM}.</small>
`);
};
