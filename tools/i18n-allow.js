// Texts tools/check-i18n.js accepts identical to English, besides the names it reads from the data (vehicles, weapons, places,
// missions, companies…) and the code and proper names of the check itself. Keep every list short and justified:
// - common: names every language writes the same (trademarks, game terms kept in English on purpose);
// - lang: words a language really writes the same as English (each one checked by hand: a real word of the language,
//   or a technical term its developers use as is, such as Framework or Script);
// - pages: names that only make sense on some pages (key = start of the page path, as in the English site).
module.exports = {
  common: ['Alchemist', 'Alchemist (Cfx)', 'Catalyst (Cfx)', 'Blender + Sollumz', 'Script Hook', 'FiveM Legacy', 'Windows', 'Debian / Ubuntu'], // tools and systems
  lang: {
    'fr': ['Add-on', 'Admins', 'Agriculture', 'Arguments', 'Builds', 'Cafés', 'Centre (x, y)', 'Classes', 'Collision', 'Concepts', 'Construction', 'Culture', 'Documentation', 'Events', 'Extension', 'Factions', 'Finance', 'Framework', 'Frameworks', 'Gameplay', 'Gangs', 'Global', 'Grades', 'Image', 'Index', 'Internet', 'Licence', 'Menu', 'Mission', 'Missions', 'Mode', 'Muscle cars', 'Note', 'Notes', 'Peds', 'Pharmacies', 'Ports', 'Position', 'Position (x, y, z)', 'Restaurants', 'Script', 'Scripts', 'Services', 'Source', 'Sources', 'Supercars', 'Textures', 'trains', 'Trains', 'Transport', 'Turquoise', 'Type', 'Types', 'Version', 'Zone', 'Zones'],
    'de': ['Cafés', 'Crew', 'Edition', 'Events', 'Framework', 'Frameworks', 'Gameplay', 'Gangs', 'Hotels', 'Index', 'Internet', 'Job', 'Link', 'Mission', 'Name', 'Peds', 'Position', 'Position (x, y, z)', 'Repository', 'Restaurants', 'SUVs', 'Software', 'Status', 'Update', 'Version', 'Zone'],
    'es': ['Alcohol', 'Framework', 'Frameworks', 'Idea', 'Interior', 'Interior (MLO)', 'Internet', 'Muscle cars', 'Peds', 'Pickups', 'Script', 'Scripts', 'Software'],
    'pt-br': ['Aliases', 'Cafés', 'Classes', 'Fast food', 'Framework', 'Frameworks', 'Interior', 'Interior (MLO)', 'Internet', 'Link', 'Menu', 'Muscle cars', 'Off-road', 'Peds', 'Script', 'Scripts', 'Software', 'SUVs', 'Vans'],
    'nl': ['1 model', 'Alcohol', 'Cafés', 'Crew', 'Events', 'Framework', 'Frameworks', 'Game', 'Gameplay', 'Games', 'Games (wiki)', 'Home', 'Hotels', 'Index', 'Internet', 'Job', 'Label', 'Link', 'Menu', 'model', 'Multiplayer', 'Muscle cars', 'Peds', 'Repository', 'Resources', 'Restaurants', 'Script', 'Scripts', 'Sedans', 'Shotguns', 'Software', 'Status', 'Supercars', 'Tip', 'Type', 'Types', 'Update', 'Zone', 'Zones'],
    'pl': ['1 model', 'Fast food', 'Framework', 'Frameworks', 'Internet', 'Link', 'Menu', 'model', 'Status', 'Transport'],
    'tr': ['1 model', 'Fast food', 'Framework', 'model'],
    'it': ['Fast food', 'Framework', 'Frameworks', 'Gameplay', 'Home', 'Idea', 'Internet', 'Link', 'Menu', 'Repository', 'Script', 'Software', 'Zone'],
    'cs': ['1 model', 'Finance', 'Framework', 'Index', 'Internet', 'Licence', 'model', 'Multiplayer', 'Software', 'Tip'],
    'sv': ['Events', 'Framework', 'Index', 'Internet', 'Muscle cars', 'Peds', 'Position', 'Position (x, y, z)', 'Press', 'Rank', 'Status', 'Transport', 'Version'],
    'da': ['1 model', 'Events', 'Framework', 'Frameworks', 'Gameplay', 'Internet', 'Job', 'Link', 'Menu', 'Mission', 'model', 'Multiplayer', 'Muscle cars', 'Peds', 'Pickups', 'Position', 'Position (x, y, z)', 'Repository', 'Script', 'Scripts', 'Side', 'Software', 'Status', 'Tip', 'Transport', 'Type', 'Version', 'Zone'],
    'ro': ['1 model', 'Framework', 'Gameplay', 'Index', 'Interior', 'Interior (MLO)', 'Internet', 'Job', 'Link', 'model', 'Multiplayer', 'Muscle cars', 'Off-road', 'Script', 'Software', 'Transport', 'Zone'],
    'hu': ['Internet', 'Link'],
  },
  pages: {},
};
