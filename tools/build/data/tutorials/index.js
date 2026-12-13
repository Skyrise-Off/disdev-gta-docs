// FiveM tutorials: order of the pages and their sources (consulted on DATE_FIVEM of data/fivem.js).
// Each page body is <slug>.en.md (English) and <slug>.fr.md (French); the other languages read the English body.
// In a body, a line "!tip text", "!warning text" or "!note text" becomes a callout (see sections/fivem.js).
// Titles and card texts of every language: i18n/fivem-tutorials.js.
const CFX = p => `https://docs.fivem.net/docs/${p}`;
const TUTORIALS = ['install-windows', 'install-linux', 'database', 'framework', 'resource', 'vehicles', 'maps', 'clothing', 'streaming', 'asset-tools', 'update', 'security'];

const TUTORIAL_SOURCES = {
  'install-windows': [
    ['Cfx: setting up a server', CFX('server-manual/setting-up-a-server/')],
    ['Cfx: setting up a server using txAdmin', CFX('server-manual/setting-up-a-server-txadmin/')],
    ['Cfx: vanilla server', CFX('server-manual/setting-up-a-server-vanilla/')],
    ['Cfx: txAdmin', CFX('resources/txAdmin/')],
    ['Cfx: server commands', CFX('server-manual/server-commands/')],
    ['Cfx Portal', 'https://portal.cfx.re/'],
  ],
  'install-linux': [
    ['Cfx: vanilla server (Linux)', CFX('server-manual/setting-up-a-server-vanilla/#linux')],
    ['Cfx: txAdmin', CFX('resources/txAdmin/')],
    ['Linux artifacts', 'https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/'],
    ['ESX: installation (Linux)', 'https://documentation.esx-framework.org/legacy/installation'],
    ['systemd.service manual', 'https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html'],
  ],
  database: [
    ['oxmysql documentation', 'https://overextended.dev/oxmysql'],
    ['MariaDB downloads', 'https://mariadb.org/download/'],
    ['MariaDB: CREATE USER and GRANT', 'https://mariadb.com/kb/en/grant/'],
    ['HeidiSQL', 'https://www.heidisql.com/'],
    ['ESX: installation (database)', 'https://documentation.esx-framework.org/legacy/installation'],
    ['Qbox: installation', 'https://docs.qbox.re/installation'],
  ],
  framework: [
    ['Cfx: frameworks', CFX('server-manual/frameworks/')],
    ['ESX: installation', 'https://documentation.esx-framework.org/legacy/installation'],
    ['QBCore: Windows installation', 'https://qbcore.org/docs/guides/windows-installation'],
    ['Qbox: installation', 'https://docs.qbox.re/installation'],
    ['Overextended documentation (ox_lib, ox_inventory, ox_target)', 'https://overextended.dev/'],
  ],
  resource: [
    ['Cfx: introduction to resources', CFX('scripting-manual/introduction/introduction-to-resources/')],
    ['Cfx: resource manifest', CFX('scripting-reference/resource-manifest/')],
    ['Cfx: server commands', CFX('server-manual/server-commands/')],
    ['Cfx: finding resources', CFX('server-manual/finding-resources/')],
  ],
  vehicles: [
    ['Cfx: resource manifest (data_file)', CFX('scripting-reference/resource-manifest/')],
    ['Cfx: data files', CFX('game-references/data-files/')],
    ['Cfx: vehicle models', CFX('game-references/vehicle-references/vehicle-models/')],
  ],
  maps: [
    ['Cfx: resource manifest (this_is_a_map)', CFX('scripting-reference/resource-manifest/')],
    ['Cfx: raw .ymap and .ytyp files', CFX('cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/')],
    ['Cfx: assets manual (placing assets, map mods)', CFX('assets-manual/')],
    ['bob74_ipl', 'https://github.com/Bob74/bob74_ipl'],
  ],
  clothing: [
    ['Cfx: data files (SHOP_PED_APPAREL_META_FILE)', CFX('game-references/data-files/')],
    ['Cfx: drawable components and props by collection', CFX('scripting-manual/using-new-game-features/collection-based-natives/')],
    ['Cfx forum: stream clothes and props as add-ons', 'https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474'],
    ['durty-cloth-tool wiki: YMT game limit', 'https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues'],
  ],
  streaming: [
    ['Cfx: introduction to resources', CFX('scripting-manual/introduction/introduction-to-resources/')],
    ['Cfx: what\'s changed in FiveM for GTAV Enhanced (stream_enhanced)', CFX('developers/legacy-vs-enhanced/')],
    ['Cfx: client console commands (str_maxVehicleTextureRes)', CFX('client-manual/console-commands/')],
    ['Cfx forum: optimize texture size, fixing oversized assets', 'https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640'],
    ['Cfx: Alchemist', CFX('alchemist/')],
  ],
  'asset-tools': [
    ['Cfx: assets manual, tooling and workspace setup', CFX('assets-manual/beginner-series/part-1/')],
    ['Cfx: Alchemist', CFX('alchemist/')],
    ['Cfx: Catalyst', CFX('catalyst/')],
    ['CodeWalker (GitHub)', 'https://github.com/dexyfex/CodeWalker'],
    ['OpenIV', 'https://openiv.com/'],
    ['Sollumz (GitHub)', 'https://github.com/Sollumz/Sollumz'],
    ['Blender', 'https://www.blender.org/download/'],
  ],
  update: [
    ['Cfx: txAdmin (updates come with FXServer)', CFX('resources/txAdmin/')],
    ['Cfx: server download', CFX('server-download/')],
    ['Cfx: end of support and end of life of server builds', CFX('server-manual/end-of-support-end-of-life/')],
    ['Cfx: server commands (sv_enforceGameBuild)', CFX('server-manual/server-commands/')],
    ['ESX: updating', 'https://documentation.esx-framework.org/legacy/updating'],
  ],
  security: [
    ['Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)', CFX('server-manual/server-commands/')],
    ['Cfx: built-in ACL security', CFX('cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/')],
    ['Cfx: txAdmin permissions', CFX('resources/txAdmin/permissions/')],
    ['Cfx: what\'s changed in FiveM for GTAV Enhanced', CFX('developers/legacy-vs-enhanced/')],
    ['Cfx: Asset Escrow', CFX('server-manual/asset-escrow/')],
  ],
};

module.exports = { TUTORIALS, TUTORIAL_SOURCES };
