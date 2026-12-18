// Game data, constants, source URLs and lookup indexes shared by every section.
const fs = require('fs'), path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const DATA = p => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', p), 'utf8'));
const DATE = '2026-12-12'; // date the sources were consulted
const DATE_2 = '2026-12-13'; // missions, companies, product brands and IPLs (second data pass)
const LANGS = [...fs.readFileSync(path.join(ROOT, '_config.yml'), 'utf8').matchAll(/^\s+- code: ([\w-]+)/gm)].map(m => m[1]);

const vehicles = DATA('vehicles.json');
const CARDS = require('../i18n/cards.js');
const COMPONENTS = DATA('weapon-components.json');
const brands = DATA('brands.json');
const others = DATA('other-brands.json');
const weapons = DATA('weapons.json');
const makers = DATA('weapon-manufacturers.json');
const zones = DATA('zones.json');
const interiors = DATA('interiors.json');
const peds = DATA('peds.json');
const missions = DATA('missions.json');
const companies = DATA('companies.json');
const productBrands = DATA('product-brands.json');
const ipls = DATA('ipls.json');
const dlcPacks = DATA('dlc-packs.json').packs; // DLC pack code -> update name

// ---------- links of the header and footer (written to _data/links.yml for the includes) ----------
const LINKS = { github: 'https://github.com/Skyrise-Off/disdev-gta-docs', discord: 'https://discord.gg/DrSNm7w7tP', patreon: 'https://www.patreon.com/disdevoff' };

// ---------- game constants (code names, English everywhere) ----------
const CLASSES = ['Compacts', 'Sedans', 'SUVs', 'Coupes', 'Muscle', 'Sports Classics', 'Sports', 'Super', 'Motorcycles', 'Off-road', 'Industrial', 'Utility', 'Vans', 'Cycles', 'Boats', 'Helicopters', 'Planes', 'Service', 'Emergency', 'Military', 'Commercial', 'Trains', 'Open Wheel'];
const CLASS_SLUG = CLASSES.map(c => c.toLowerCase().replace(/ /g, '-'));
const CLASS_PIC = ['issi2', 'schafter2', 'baller', 'zion', 'dominator', 'ztype', 'elegy2', 'adder', 'bati', 'sandking', 'dump', 'tractor2', 'burrito', 'bmx', 'jetmax', 'maverick', 'luxor', 'bus', 'police', 'rhino', 'phantom', 'freight', 'openwheel1'];
const KIND = c => [0, 1, 2, 3, 4, 5, 6, 7, 9, 22].includes(c) ? 'cars' : c === 8 ? 'motorcycles' : c === 13 ? 'bicycles' : c === 14 ? 'boats' : c === 15 ? 'helicopters' : c === 16 ? 'planes' : c === 21 ? 'trains' : 'utility';
const KIND_ORDER = ['cars', 'motorcycles', 'bicycles', 'utility', 'boats', 'helicopters', 'planes', 'trains'];
const WEAPON_CATS = [
  ['melee', ['Melee', 'Unarmed'], 'WEAPON_BAT'],
  ['pistols', ['Pistol', 'Stun gun'], 'WEAPON_PISTOL'],
  ['smgs', ['SMG'], 'WEAPON_SMG'],
  ['assault-rifles', ['Rifle'], 'WEAPON_CARBINERIFLE'],
  ['shotguns', ['Shotgun'], 'WEAPON_PUMPSHOTGUN'],
  ['sniper-rifles', ['Sniper'], 'WEAPON_HEAVYSNIPER'],
  ['machine-guns', ['Machine gun'], 'WEAPON_COMBATMG'],
  ['heavy', ['Heavy'], 'WEAPON_RPG'],
  ['thrown', ['Thrown'], 'WEAPON_GRENADE'],
  ['misc', ['Petrol can', 'Fire extinguisher', 'Hacking device', 'Metal detector'], 'WEAPON_PETROLCAN'],
];
const FIVEM_VEHICLE = s => `https://docs.fivem.net/vehicles/${s}.webp`;
const FIVEM_PED = s => `https://docs.fivem.net/peds/${s}.webp`;
// Official GTA V logo, linked from the GTA Wiki (file page: https://gta.fandom.com/wiki/File:GTAV-Logo.png), never copied.
const GTAV_LOGO = 'https://static.wikia.nocookie.net/gtawiki/images/1/11/GTAV-Logo.png/revision/latest?cb=20130425164709';
const ART = name => `/assets/images/cards/${name}.webp`;
// Banner of a section: our illustration with the official logo (linked) over it.
const hero = (name, logo) => `<div class="dd-hero"><img class="dd-banner" src="{{ '${ART(name)}' | relative_url }}" alt="" width="960" height="540"><img class="dd-overlay" src="${logo}" alt=""></div>`;
const wikiUrl = t => 'https://gta.fandom.com/wiki/' + encodeURI(t.replace(/ /g, '_'));
const fileUrl = f => wikiUrl('File:' + f);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// DLC shown on a card: the base game is a text of the page's language (base = PAGES[lang].ipl.baseGame), a DLC name stays as in the game.
const dlcLabel = (d, base = 'Base game') => !d ? '—' : d === 'core' || d === 'Base game' ? base : d;

// ---------- indexes ----------
const brandByMake = Object.fromEntries(brands.filter(b => b.make).map(b => [b.make, b]));
const bySpawn = Object.fromEntries(vehicles.map(v => [v.spawn, v]));
const byName = (a, b) => a.name.localeCompare(b.name) || (a.spawn || a.hash).localeCompare(b.spawn || b.hash);
const makerOf = {};
for (const m of makers) for (const t of m.wikiWeapons) makerOf[t.replace(/ \(HD Universe\)$/, '')] = m;
const weaponCat = w => WEAPON_CATS.find(c => c[1].includes(w.group));
for (const w of weapons) if (!weaponCat(w)) throw new Error('no category for weapon group ' + w.group);

module.exports = { ROOT, DATA, DATE, DATE_2, LANGS, vehicles, CARDS, COMPONENTS, brands, others, weapons, makers, zones, interiors, peds, missions, companies, productBrands, ipls, dlcPacks, LINKS, FIVEM_PED, CLASSES, CLASS_SLUG, CLASS_PIC, KIND, KIND_ORDER, WEAPON_CATS, FIVEM_VEHICLE, GTAV_LOGO, ART, hero, wikiUrl, fileUrl, esc, dlcLabel, brandByMake, bySpawn, byName, makerOf, weaponCat };
