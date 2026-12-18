// Page icons (assets/images/icons.svg: Tabler Icons, MIT) and the card url -> icon lookup.
const { LANGS, CLASS_SLUG, DATA } = require('./data.js');

// ---------- icons (assets/images/icons.svg: Tabler Icons, MIT) ----------
const CLASS_ICON = ['car', 'car', 'car-suv', 'car', 'car', 'car', 'car', 'car', 'motorbike', 'car-4wd', 'bulldozer', 'tractor', 'truck-delivery', 'bike', 'sailboat', 'helicopter', 'plane', 'bus', 'ambulance', 'tank', 'truck', 'train', 'steering-wheel'];
const WEAPON_ICON = { melee: 'sword', pistols: 'crosshair', smgs: 'bolt', 'assault-rifles': 'target', shotguns: 'circle-dot', 'sniper-rifles': 'focus-2', 'machine-guns': 'dots', heavy: 'rocket', thrown: 'bomb', misc: 'tool' };
const ICONS = {
  'index.md': 'home', 'gta-v/index.md': 'device-gamepad-2', 'gta-v/vehicles/index.md': 'car', 'gta-v/vehicles/all.md': 'search', 'gta-v/vehicles/catalogue/index.md': 'layout-grid',
  'gta-v/vehicles/brands/index.md': 'tag', 'gta-v/vehicles/brands/table.md': 'list-details', 'gta-v/vehicles/classes.md': 'list-details',
  'gta-v/weapons/index.md': 'crosshair', 'gta-v/weapons/manufacturers/index.md': 'building-factory-2', 'gta-v/weapons/components.md': 'puzzle',
  'gta-v/places/index.md': 'map-pin', 'gta-v/places/zones.md': 'world', 'gta-v/places/interiors.md': 'home', 'gta-v/characters/index.md': 'users',
  'gta-v/companies/index.md': 'building-store', 'gta-v/brands/index.md': 'tag',
  'gta-v/heists/index.md': 'moneybag', 'gta-v/heists/story-mode.md': 'device-gamepad-2', 'gta-v/heists/gta-online.md': 'world', 'gta-v/missions/index.md': 'flag', 'gta-v/natives-and-data/index.md': 'code',
};
CLASS_SLUG.forEach((c, i) => { ICONS[`gta-v/vehicles/catalogue/${c}.md`] = CLASS_ICON[i]; });
Object.assign(ICONS, { 'gta-vi/index.md': 'beach', 'gta-vi/overview.md': 'rocket', 'gta-vi/locations.md': 'map-pin', 'gta-vi/characters.md': 'users', 'gta-vi/gameplay.md': 'device-gamepad-2', 'gta-vi/sources.md': 'book' });
Object.assign(ICONS, { 'gta-vi/vehicles/index.md': 'car', 'gta-vi/vehicles/catalogue/index.md': 'layout-grid', 'gta-vi/vehicles/brands/index.md': 'tag', 'gta-vi/vehicles/classes.md': 'list-details' });
ICONS['gta-v/places/ipls/index.md'] = 'list-details';
Object.assign(ICONS, { 'gta-v/groups/index.md': 'users', 'gta-v/groups/gangs.md': 'users', 'gta-v/groups/factions.md': 'flag', 'gta-v/groups/jobs.md': 'tool', 'gta-vi/groups.md': 'users' });
ICONS['gta-v/places/guide/index.md'] = 'book';
ICONS['about.md'] = 'users';
Object.assign(ICONS, { 'fivem/index.md': 'code', 'fivem/basics/index.md': 'list-details', 'fivem/frameworks/index.md': 'layout-grid', 'fivem/libraries.md': 'puzzle', 'fivem/resources.md': 'package', 'fivem/tools.md': 'tool', 'fivem/tutorials/index.md': 'rocket' });
for (const p of ['story-mode', 'side-missions', 'strangers-and-freaks']) ICONS['gta-v/missions/' + p + '.md'] = 'flag';
ICONS['gta-v/missions/gta-online.md'] = 'world';
for (const g of DATA('companies.json').groups) ICONS['gta-v/companies/' + g.id + '.md'] = 'building-store';
for (const g of DATA('product-brands.json').groups) ICONS['gta-v/brands/' + g.id + '.md'] = 'tag';
for (const [c, ic] of Object.entries(WEAPON_ICON)) ICONS[`gta-v/weapons/${c}.md`] = ic;
// GTA VI: Missions (flag), Weapons (as in GTA V), For developers (code), the three groups pages, one icon per chapter and per weapon category.
const VI_WEAPON_ICON = { pistols: 'crosshair', revolvers: 'crosshair', 'submachine-guns': 'bolt', shotguns: 'circle-dot', 'assault-rifles': 'target', 'tactical-rifles': 'target', 'small-game-rifles': 'focus-2', 'sniper-rifles': 'focus-2', 'machine-guns': 'dots', launchers: 'rocket', melee: 'sword', explosives: 'bomb' };
Object.assign(ICONS, { 'gta-vi/missions.md': 'flag', 'gta-vi/weapons.md': 'crosshair', 'gta-vi/developers.md': 'code', 'gta-vi/groups/gangs.md': 'users', 'gta-vi/groups/factions.md': 'flag', 'gta-vi/groups/jobs.md': 'tool' });
for (let c = 1; c <= 5; c++) ICONS[`gta-vi/missions/chapter-${c}.md`] = 'flag';
for (const [c, ic] of Object.entries(VI_WEAPON_ICON)) ICONS[`gta-vi/weapons/${c}.md`] = ic;
// card url (site path, any language) -> icon of the page it opens
const iconForUrl = u => {
  let p = u.split('#')[0];
  for (const l of LANGS.slice(1)) if (p === '/' + l || p.startsWith('/' + l + '/')) p = p.slice(l.length + 1);
  p = p.replace(/^\//, '');
  return ICONS[p.endsWith('/') || p === '' ? p + 'index.md' : p.replace(/\.html$/, '.md')];
};

module.exports = { CLASS_ICON, WEAPON_ICON, VI_WEAPON_ICON, ICONS, iconForUrl };
