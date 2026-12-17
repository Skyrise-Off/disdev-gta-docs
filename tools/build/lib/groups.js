// Gangs, factions and jobs: data (data/groups.json, data/jobs.json), lookups from a vehicle or a ped to the groups that use it,
// and the colour swatch of a group. Used by the groups section and by the vehicle and ped cards ("Used by", "Belongs to").
const { DATA, vehicles } = require('./data.js');

const groupsFile = DATA('groups.json');
const jobsFile = DATA('jobs.json');
const groups = groupsFile.groups;
const GANGS = groups.filter(g => g.kind === 'gang');
const FACTIONS = groups.filter(g => g.kind === 'faction');
const PRIVATE = groups.filter(g => g.kind === 'private');

// Vehicles of a group: official (livery, marking or vehicle of the group) and also seen (used with the group in a mission or in the street).
// vehicle spawn name -> groups that use it; ped model -> the first group that lists it
const spawns = new Set(vehicles.map(v => v.spawn));
const groupsBySpawn = {}, groupByModel = {};
for (const g of groups) {
  for (const v of [...g.vehiclesOfficial, ...g.vehiclesSeen]) (groupsBySpawn[v.s] = groupsBySpawn[v.s] || []).push(g);
  for (const m of g.peds) if (!groupByModel[m]) groupByModel[m] = g;
}
// Build checks (vehicles): no unknown model, every Emergency vehicle is attached to a group or listed with its reason,
// every official group (gang excepted: gangs have no vehicle of their own) has official vehicles or a written reason.
const otherLaw = groupsFile.lawEnforcementOther || [];
for (const g of groups) for (const v of [...g.vehiclesOfficial, ...g.vehiclesSeen]) if (!spawns.has(v.s)) throw new Error(`groups.json: unknown vehicle ${v.s} in ${g.slug}`);
for (const v of otherLaw) if (!spawns.has(v.s)) throw new Error(`groups.json: unknown vehicle ${v.s} in lawEnforcementOther`);
const attached = new Set(Object.keys(groupsBySpawn).concat(otherLaw.map(v => v.s)));
const EMERGENCY = 18; // class of the vehicle catalogue
const loose = vehicles.filter(v => v.class === EMERGENCY && !attached.has(v.spawn)).map(v => v.spawn);
if (loose.length) throw new Error('Emergency vehicles without a group: ' + loose.join(', '));
for (const g of groups) if (g.kind !== 'gang' && !g.vehiclesOfficial.length && !(groupsFile.vehicleReasons || {})[g.slug]) throw new Error(`${g.slug}: no official vehicle and no written reason`);
const shortName = g => g.short || g.name;

// Colour words of the sources -> swatch colour. A group colour such as "Blue and white" gives one swatch per word.
const COLOURS = { green: '#3f7f3b', purple: '#7d4bb3', yellow: '#f1c40f', blue: '#2f62b6', white: '#f3f3f3', turquoise: '#1abc9c', red: '#c0392b', black: '#1f1f22', rainbow: 'linear-gradient(90deg, #e74c3c, #f1c40f, #2ecc71, #3498db, #9b59b6)' };
const colourWords = c => (c || '').toLowerCase().split(/ and |, |\//).map(w => w.trim()).filter(Boolean);
const swatches = c => colourWords(c).filter(w => COLOURS[w]).map(w => `<span class="tint-swatch" style="background: ${COLOURS[w]}" aria-hidden="true"></span>`).join('');

// Sub-categories (addresses are English slugs; titles are in i18n/orgs-sub.js)
const GANG_CATS = [['street-gangs', 'streetGangs', 'street'], ['cartels-and-mafias', 'cartels', 'cartels'], ['motorcycle-clubs', 'clubs', 'clubs'], ['cults-and-other-groups', 'otherGangs', 'other']];
const FACTION_CATS = [['police-and-sheriff', 'police', 'police'], ['federal-agencies', 'federal', 'federal'], ['rescue-services', 'rescue', 'rescue'], ['armed-forces', 'military', 'military'], ['private-security', 'private', 'private']];
const DOMAINS = [['public-services', 'dPublic', 'public-services'], ['transport', 'dTransport', 'transport'], ['cars-and-workshops', 'dVehicles', 'vehicles'], ['trade-and-media', 'dCommerce', 'commerce-media'], ['security-and-bounty', 'dSecurity', 'security'], ['farming-and-daily-life', 'dEveryday', 'everyday']];
const catOf = (g, defs) => defs.find(d => d[2] === g.category);

module.exports = { GANG_CATS, FACTION_CATS, DOMAINS, catOf, otherLaw, spawns, groups, GANGS, FACTIONS, PRIVATE, jobs: jobsFile, groupsFile, groupsBySpawn, groupByModel, shortName, colourWords, swatches, COLOURS };
