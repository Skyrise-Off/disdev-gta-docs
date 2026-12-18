// "All vehicles" page: every vehicle card on one page with live search and filters.
// The cards are drawn in the browser (assets/js/vehicles-all.js) from one shared data file (assets/data/vehicles-all.json),
// so the 14 language pages stay small. The markup of a card is the same as on the catalogue pages (lib/html.js, vehicleCard).
const fs = require('fs'), path = require('path');
const { ROOT, DATA, LANGS, vehicles, CLASSES, CLASS_SLUG, FIVEM_VEHICLE, brandByMake, byName, dlcLabel, esc } = require('../lib/data.js');
const { groupsBySpawn, shortName } = require('../lib/groups.js');
const { COPY_ICON, FUELS } = require('../lib/html.js');
const { page, link } = require('../lib/writer.js');

// Trunk place key, same rule as trunkPlace() of lib/html.js: null = no trunk row.
const trunkKey = k => !k || k.location === 'n/a' ? null : k.location !== 'unknown' ? k.location : k.front === true ? 'frontOnlyKnown' : k.rear === false ? 'notRear' : 'unknown';

// Update names of the filter, from the oldest to the newest (release date of the DLC pack, data/dlc-packs.json).
// A vehicle update is the pack name, sometimes followed by " (build N)"; an update without a date stops the build.
function updatesByDate(names) {
  const { packs, released } = DATA('dlc-packs.json');
  const dateOf = name => {
    const base = name.replace(/ \(build \d+\)$/, '');
    const pack = Object.keys(packs).find(k => packs[k] === base);
    if (!pack || !released[pack]) throw new Error(`update "${name}": no release date in data/dlc-packs.json`);
    return released[pack];
  };
  return [...new Set(names)].map(n => [dateOf(n), n]).sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1])).map(x => x[1]);
}

// Shared data file (language neutral): brands and groups by index, then one compact entry per vehicle, sorted by name.
function writeData() {
  const brandList = [...new Set(vehicles.map(v => brandByMake[v.make]).filter(Boolean))].sort((a, b) => a.name.localeCompare(b.name));
  const groupList = [...new Set(Object.values(groupsBySpawn).flat())];
  const list = [...vehicles].sort(byName).map(v => {
    const b = brandByMake[v.make], g = groupsBySpawn[v.spawn];
    const e = { s: v.spawn, n: v.name, c: v.class, i: v.image ? FIVEM_VEHICLE(v.spawn) : v.imageUrl || '', h: v.hash, d: dlcLabel(v.dlc), f: v.fuel };
    if (!FUELS.includes(v.fuel)) throw new Error(`vehicle ${v.spawn}: unknown fuel "${v.fuel}"`);
    if (b) e.b = brandList.indexOf(b);
    const t = trunkKey(v.trunk);
    if (t) { e.t = t; if (v.trunk.src.length) e.ts = v.trunk.src; }
    if (v.edition === 'enhanced') e.e = 1;
    if (g) e.g = g.map(x => groupList.indexOf(x));
    return e;
  });
  const data = { classes: CLASSES.map((name, i) => [name, CLASS_SLUG[i]]), brands: brandList.map(b => [b.name, b.slug, b.logo || '']), groups: groupList.map(g => [shortName(g), g.slug]), updates: updatesByDate(list.map(v => v.d)), vehicles: list };
  const dir = path.join(ROOT, 'assets', 'data');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'vehicles-all.json'), JSON.stringify(data) + '\n');
}

module.exports = function buildAllVehicles(lang, s) {
  const { t, L, T } = s;
  const A = L.all, F = L.fuel, K = L.trunk;
  if (lang === LANGS[0]) writeData();
  // Texts the browser needs to draw a card and the toolbar (never translated: class names, brand names, update names).
  const texts = { copy: L.copy, copied: L.copied, labelClass: L.labelClass, usedBy: L.usedBy, noBrand: t.words.noBrand, noImage: t.words.noImage,
    fuel: { label: F.label, tip: F.tip, petrol: F.petrol, electric: F.electric, none: F.none }, fuels: FUELS,
    trunk: { label: K.label, source: K.source, loc: K.loc, frontOnlyKnown: K.frontOnlyKnown, notRear: K.notRear, src: K.src, edition: K.edition, enhanced: K.enhanced, enhancedLong: K.enhancedLong },
    one: A.one, count: A.count, allEnergies: A.allEnergies, allBrands: A.allBrands, allClasses: A.allClasses, allUpdates: A.allUpdates, copyIcon: COPY_ICON };
  const select = (name, label) => `<label class="dd-vselect"><span>${esc(label)}</span><select class="dd-vsel" data-f="${name}"></select></label>`;
  const noscript = A.noscript.replace(/\[([^\]]+)\]\(catalogue\/index\.md\)/, '<a href="catalogue/">$1</a>');
  page(lang, 'gta-v/vehicles/all.md', { title: A.title, parent: T.vehicles, grand_parent: T.gtav, nav_order: 0 }, `
# ${A.title}

${A.intro(vehicles.length)}

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="${esc(A.search)}" aria-label="${esc(A.search)}">
<div class="dd-vrow">${select('energy', A.energy)}${select('class', L.labelClass)}${select('brand', t.words.brand)}${select('update', A.update)}</div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>${esc(A.reset)}</button></div>
</div>
<p class="dd-empty" hidden>${esc(A.empty)}</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>${noscript}</p></noscript>
<script type="application/json" class="dd-vall-texts">${JSON.stringify(texts).replace(/</g, '\\u003c')}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
`);
};
