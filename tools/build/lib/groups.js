// Gangs, factions and jobs: data (data/groups.json, data/jobs.json), lookups from a vehicle or a ped to the groups that use it,
// and the colour swatch of a group. Used by the groups section and by the vehicle and ped cards ("Used by", "Belongs to").
const { DATA } = require('./data.js');

const groupsFile = DATA('groups.json');
const jobsFile = DATA('jobs.json');
const groups = groupsFile.groups;
const GANGS = groups.filter(g => g.kind === 'gang');
const FACTIONS = groups.filter(g => g.kind === 'faction');
const PRIVATE = groups.filter(g => g.kind === 'private');

// vehicle spawn name -> groups that use it; ped model -> the first group that lists it
const groupsBySpawn = {}, groupByModel = {};
for (const g of groups) {
  for (const s of g.vehicles) (groupsBySpawn[s] = groupsBySpawn[s] || []).push(g);
  for (const m of g.peds) if (!groupByModel[m]) groupByModel[m] = g;
}
const shortName = g => g.short || g.name;

// Colour words of the sources -> swatch colour. A group colour such as "Blue and white" gives one swatch per word.
const COLOURS = { green: '#3f7f3b', purple: '#7d4bb3', yellow: '#f1c40f', blue: '#2f62b6', white: '#f3f3f3', turquoise: '#1abc9c', red: '#c0392b', black: '#1f1f22', rainbow: 'linear-gradient(90deg, #e74c3c, #f1c40f, #2ecc71, #3498db, #9b59b6)' };
const colourWords = c => (c || '').toLowerCase().split(/ and |, |\//).map(w => w.trim()).filter(Boolean);
const swatches = c => colourWords(c).filter(w => COLOURS[w]).map(w => `<span class="tint-swatch" style="background: ${COLOURS[w]}" aria-hidden="true"></span>`).join('');

module.exports = { groups, GANGS, FACTIONS, PRIVATE, jobs: jobsFile, groupsFile, groupsBySpawn, groupByModel, shortName, colourWords, swatches, COLOURS };
