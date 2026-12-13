// Facts of the FiveM section. Texts are { en, fr }: the other languages show the English text.
// Sources: the official Cfx documentation (docs.fivem.net), the documentation of each framework and resource,
// and the GitHub repositories (licence, latest release) checked on DATE_FIVEM.
// Code names (resources, exports, events, natives, convars) are never translated.
const DATE_FIVEM = '2026-12-13';
const GH = r => `https://github.com/${r}`;
const AVATAR = owner => `https://github.com/${owner}.png?size=160`;
const CFX = p => `https://docs.fivem.net/docs/${p}`;

// ---------- frameworks ----------
const frameworks = [
  {
    slug: 'esx', name: 'ESX Legacy', resource: 'es_extended', avatar: AVATAR('esx-framework'),
    repo: GH('esx-framework/esx_core'), docs: 'https://documentation.esx-framework.org/', licence: 'GPL-3.0', version: '1.16.4 (esx_core release, 2026-10-18)',
    what: { en: 'The oldest of the big roleplay frameworks, maintained as ESX Legacy. The core resource is `es_extended`; jobs, society accounts, billing and the other features come as separate `esx_*` resources in the same monorepo.', fr: 'Le plus ancien des grands frameworks roleplay, maintenu sous le nom ESX Legacy. La ressource principale est `es_extended` ; métiers, comptes de société, factures et autres fonctions sont des ressources `esx_*` séparées, dans le même dépôt.' },
    deps: ['oxmysql', 'esx_lib'],
    install: { en: 'Simplest path: the ESX Legacy recipe of txAdmin. By hand: import `es_extended.sql` (tables `users`, `items`, `jobs`, `job_grades`), then start `oxmysql`, `ox_lib`, `es_extended` and, with ox_inventory, `ox_inventory` right after the framework.', fr: 'Le plus simple : la recette ESX Legacy de txAdmin. À la main : importer `es_extended.sql` (tables `users`, `items`, `jobs`, `job_grades`), puis lancer `oxmysql`, `ox_lib`, `es_extended` et, avec ox_inventory, `ox_inventory` juste après le framework.' },
    ensure: ['ensure oxmysql', 'ensure ox_lib', 'ensure es_extended', 'ensure ox_inventory'],
    api: {
      core: "ESX = exports['es_extended']:getSharedObject()",
      player: 'local xPlayer = ESX.GetPlayerFromId(source)',
      identifier: 'xPlayer.getIdentifier()',
      job: 'xPlayer.getJob() -- name, label, grade, grade_name, grade_label',
      setJob: "xPlayer.setJob('police', 0)",
      money: "xPlayer.getAccount('bank').money",
      addMoney: "xPlayer.addAccountMoney('bank', 500, 'reason')",
      removeMoney: "xPlayer.removeAccountMoney('money', 100, 'reason')",
      addItem: "xPlayer.addInventoryItem('bread', 1)",
      usable: "ESX.RegisterUsableItem('bread', function(source) end)",
      cbRegister: "ESX.RegisterServerCallback('res:name', function(source, cb, ...) cb(true) end)",
      cbTrigger: "ESX.TriggerServerCallback('res:name', function(result) end)",
      clientData: 'ESX.GetPlayerData()',
    },
    accounts: '`money`, `bank`, `black_money`',
    events: [
      ['esx:playerLoaded', 'server', 'playerId, xPlayer, isNew'],
      ['esx:playerLoaded', 'client', 'xPlayer, skin'],
      ['esx:setJob', 'client', 'job, lastJob'],
      ['esx:setJob', 'server', 'playerId, job, lastJob'],
      ['esx:setAccountMoney', 'server', 'playerId, accountName, money, reason'],
      ['esx:playerLogout', 'server', 'playerId'],
      ['esx:playerDropped', 'server', 'playerId, reason'],
    ],
    tables: '`users` (key `identifier`), `jobs`, `job_grades`, `items`; `owned_vehicles` comes from esx_vehicleshop.',
    notes: { en: ['With ox_inventory, use its exports (`exports.ox_inventory:AddItem`, `Search`…) instead of the xPlayer item functions.', 'The job is also in the replicated state bag `Player(source).state.job`.'], fr: ['Avec ox_inventory, utilisez ses exports (`exports.ox_inventory:AddItem`, `Search`…) plutôt que les fonctions d\'objets du xPlayer.', 'Le métier est aussi dans le state bag répliqué `Player(source).state.job`.'] },
  },
  {
    slug: 'qbcore', name: 'QBCore', resource: 'qb-core', avatar: AVATAR('qbcore-fivem'),
    repo: GH('qbcore-fivem/qb-core'), docs: 'https://docs.qbcore.org/', licence: 'GPL-3.0', version: '1.3.0 (fxmanifest; the repository has no releases)',
    what: { en: 'A roleplay framework built around `qb-core` and a set of `qb-*` resources (inventory, garages, banking, phone…). Players are characters identified by a `citizenid`; jobs and gangs share the same structure.', fr: 'Un framework roleplay construit autour de `qb-core` et d\'un ensemble de ressources `qb-*` (inventaire, garages, banque, téléphone…). Les joueurs sont des personnages identifiés par un `citizenid` ; métiers et gangs ont la même structure.' },
    deps: ['oxmysql'],
    install: { en: 'Simplest path: the QBCore recipe of txAdmin (`qbcore-fivem/txAdminRecipe`, OneSync on). It imports the SQL (`players`, `player_vehicles`, `bans`…) and starts `qb-core` before the `[qb]` folder.', fr: 'Le plus simple : la recette QBCore de txAdmin (`qbcore-fivem/txAdminRecipe`, OneSync activé). Elle importe le SQL (`players`, `player_vehicles`, `bans`…) et lance `qb-core` avant le dossier `[qb]`.' },
    ensure: ['ensure oxmysql', 'ensure qb-core', 'ensure [qb]'],
    api: {
      core: "local QBCore = exports['qb-core']:GetCoreObject()",
      player: 'local Player = QBCore.Functions.GetPlayer(source)',
      identifier: 'Player.PlayerData.citizenid',
      job: 'Player.PlayerData.job -- name, label, onduty, isboss, grade.level',
      setJob: "Player.Functions.SetJob('police', 0)",
      money: "Player.Functions.GetMoney('bank')",
      addMoney: "Player.Functions.AddMoney('bank', 500, 'reason')",
      removeMoney: "Player.Functions.RemoveMoney('cash', 100, 'reason')",
      addItem: "exports['qb-inventory']:AddItem(source, 'bread', 1, false, false, 'reason')",
      usable: "QBCore.Functions.CreateUseableItem('bread', function(source, item) end)",
      cbRegister: "QBCore.Functions.CreateCallback('res:name', function(source, cb, ...) cb(true) end)",
      cbTrigger: "QBCore.Functions.TriggerCallback('res:name', function(result) end)",
      clientData: 'QBCore.Functions.GetPlayerData()',
    },
    accounts: '`cash`, `bank`, `crypto` (dirty money is the `markedbills` item)',
    events: [
      ['QBCore:Server:PlayerLoaded', 'server', 'Player'],
      ['QBCore:Client:OnPlayerLoaded', 'client', '—'],
      ['QBCore:Client:OnJobUpdate', 'client', 'job'],
      ['QBCore:Server:OnJobUpdate', 'server', 'source, job'],
      ['QBCore:Server:OnMoneyChange', 'server', null],
      ['QBCore:Server:OnPlayerUnload', 'server', 'source'],
      ['QBCore:Client:OnPlayerUnload', 'client', '—'],
      ['QBCore:Player:SetPlayerData', 'client', 'PlayerData'],
    ],
    tables: '`players` (key `citizenid`), `player_vehicles`, `bans`, `playerskins`, `inventories`…',
    notes: { en: ['Every server function of `QBCore.Functions` is also an export: `exports[\'qb-core\']:GetPlayer(source)`.', '`QBCore:Server:OnPlayerLoaded` is a net event sent by the client: listen to `QBCore:Server:PlayerLoaded` on the server.'], fr: ['Chaque fonction serveur de `QBCore.Functions` est aussi un export : `exports[\'qb-core\']:GetPlayer(source)`.', '`QBCore:Server:OnPlayerLoaded` est un net event envoyé par le client : côté serveur, écoutez `QBCore:Server:PlayerLoaded`.'] },
  },
  {
    slug: 'qbox', name: 'Qbox', resource: 'qbx_core', avatar: AVATAR('Qbox-project'),
    repo: GH('Qbox-project/qbx_core'), docs: 'https://docs.qbox.re/', licence: 'GPL-3.0', version: 'v1.24.1 (2026-10-30)',
    what: { en: 'A fork of QBCore by former QBCore contributors, focused on performance and security and built on ox_lib and ox_inventory. A bridge keeps most QBCore scripts working: `qbx_core` provides `qb-core`.', fr: 'Un fork de QBCore par d\'anciens contributeurs de QBCore, centré sur la performance et la sécurité, bâti sur ox_lib et ox_inventory. Une passerelle garde la plupart des scripts QBCore fonctionnels : `qbx_core` fournit `qb-core`.' },
    deps: ['ox_lib', 'oxmysql', 'ox_inventory', '/onesync'],
    install: { en: 'Use the Qbox recipe of txAdmin. The server refuses to start without OneSync, a recent ox_lib and ox_inventory, and `setr inventory:framework "qbx"`. Start order: `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.', fr: 'Utilisez la recette Qbox de txAdmin. Le serveur refuse de démarrer sans OneSync, un ox_lib et un ox_inventory récents et `setr inventory:framework "qbx"`. Ordre : `ox_lib`, `qbx_core`, `ox_target`, `[ox]`, `[qbx]`.' },
    ensure: ['setr inventory:framework "qbx"', 'ensure ox_lib', 'ensure qbx_core', 'ensure ox_target', 'ensure [ox]', 'ensure [qbx]'],
    api: {
      core: '-- no core object: call the exports of qbx_core',
      player: 'local player = exports.qbx_core:GetPlayer(source)',
      identifier: 'player.PlayerData.citizenid',
      job: 'player.PlayerData.job -- name, label, onduty, isboss, grade.level',
      setJob: "exports.qbx_core:SetJob(source, 'police', 0)",
      money: "exports.qbx_core:GetMoney(source, 'bank')",
      addMoney: "exports.qbx_core:AddMoney(source, 'bank', 500, 'reason')",
      removeMoney: "exports.qbx_core:RemoveMoney(source, 'cash', 100, 'reason')",
      addItem: "exports.ox_inventory:AddItem(source, 'bread', 1)",
      usable: "-- usable items are defined in ox_inventory (data/items.lua)",
      cbRegister: "lib.callback.register('res:name', function(source, ...) return true end)",
      cbTrigger: "lib.callback.await('res:name', false, ...)",
      clientData: "exports['qb-core']:GetCoreObject().Functions.GetPlayerData() -- qb-core bridge",
    },
    accounts: '`cash`, `bank`, `crypto` (as QBCore); dirty money is the ox_inventory item `black_money` in the recipe',
    events: [
      ['QBCore:Server:PlayerLoaded', 'server', 'Player'],
      ['QBCore:Client:OnPlayerLoaded', 'client', '—'],
      ['QBCore:Client:OnJobUpdate', 'client', 'job'],
      ['QBCore:Server:OnJobUpdate', 'server', 'source, job'],
      ['qbx_core:server:onGroupUpdate', 'server', null],
      ['qbx_core:client:onGroupUpdate', 'client', null],
      ['qbx_core:server:playerLoggedOut', 'server', null],
    ],
    tables: '`players` (as QBCore), `player_vehicles` from qbx_vehicles (unique plate).',
    notes: { en: ['Players can hold several jobs and gangs (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).', 'The `qb-core` bridge can be turned off with `setr qbx:enableBridge "false"`.'], fr: ['Un joueur peut avoir plusieurs métiers et gangs (`exports.qbx_core:AddPlayerToJob`, `HasGroup`).', 'La passerelle `qb-core` se coupe avec `setr qbx:enableBridge "false"`.'] },
  },
  {
    slug: 'ox-core', name: 'ox_core', resource: 'ox_core', avatar: AVATAR('overextended'),
    repo: GH('overextended/ox_core'), docs: 'https://coxdocs.dev/ox_core', licence: 'LGPL-3.0', version: 'v1.5.14 (2026-05-29)',
    what: { en: 'A framework by Overextended (ox_lib, ox_inventory), written in TypeScript and designed around OneSync, state bags and server-side entities. Jobs and gangs are "groups"; money lives in bank accounts that characters and groups own.', fr: 'Un framework d\'Overextended (ox_lib, ox_inventory), écrit en TypeScript et pensé pour OneSync, les state bags et les entités côté serveur. Métiers et gangs sont des « groupes » ; l\'argent est sur des comptes bancaires détenus par les personnages et les groupes.' },
    deps: ['oxmysql', 'ox_lib', 'MariaDB 11.4+'],
    install: { en: 'Download a release (or build it with `bun i` and `bun run build`), or use the Overextended txAdmin recipe. Start `oxmysql`, `ox_lib`, `ox_core`, then `ox_target` and `ox_inventory`. Settings are convars (`ox:characterSlots`, `ox:spawnLocation`…).', fr: 'Téléchargez une publication (ou compilez avec `bun i` puis `bun run build`), ou utilisez la recette txAdmin d\'Overextended. Lancez `oxmysql`, `ox_lib`, `ox_core`, puis `ox_target` et `ox_inventory`. Les réglages sont des convars (`ox:characterSlots`, `ox:spawnLocation`…).' },
    ensure: ['ensure oxmysql', 'ensure ox_lib', 'ensure ox_core', 'ensure ox_target', 'ensure ox_inventory'],
    api: {
      core: "local Ox = require '@ox_core.lib.init'",
      player: 'local player = Ox.GetPlayer(source)',
      identifier: 'player.charId -- also player.stateId, player.userId',
      job: "player.getGroup('police') -- grade, or nil",
      setJob: "player.setGroup('police', 1)",
      money: 'player.getAccount()',
      addMoney: "player.getAccount().addBalance({ amount = 500, message = 'reason' })",
      removeMoney: "player.getAccount().removeBalance({ amount = 100, message = 'reason' })",
      addItem: "exports.ox_inventory:AddItem(source, 'bread', 1)",
      usable: "-- usable items are defined in ox_inventory (data/items.lua)",
      cbRegister: "lib.callback.register('res:name', function(source, ...) return true end)",
      cbTrigger: "lib.callback.await('res:name', false, ...)",
      clientData: "-- client OxPlayer: userId, charId, stateId, get(), getGroup()",
    },
    accounts: 'Bank accounts (OxAccount) owned by a character or a group; cash is the `money` item of ox_inventory',
    events: [
      ['ox:playerLoaded', 'server', 'playerId, userId, charId'],
      ['ox:playerLoaded', 'client', 'playerId, isNew'],
      ['ox:setGroup', 'server', 'playerId, groupName, grade'],
      ['ox:setGroup', 'client', 'groupName, grade'],
      ['ox:playerLogout', 'server', 'playerId, userId, charId'],
      ['ox:updatedBalance', 'server', null],
      ['ox:playerDeath', 'client', null],
    ],
    tables: '`users`, `characters`, `ox_groups`, `accounts`… (created by ox_core on start)',
    notes: { en: ['State bags: `groups`, `group.<name>`, `status.<name>`, `license.<name>`.', 'JavaScript and TypeScript resources use the npm package `@overextended/ox_core`.'], fr: ['State bags : `groups`, `group.<name>`, `status.<name>`, `license.<name>`.', 'Les ressources JavaScript et TypeScript utilisent le paquet npm `@overextended/ox_core`.'] },
  },
];
// Other frameworks of the official Cfx list, without a page of their own.
const otherFrameworks = [
  { name: 'ND Framework', repo: GH('ND-Framework/ND_Core'), docs: 'https://ndcore.dev/', licence: 'GPL-3.0', version: 'v2.3.2 (2025-02-22)', what: { en: 'Character framework; ox_inventory supports it (`inventory:framework "nd"`).', fr: 'Framework de personnages ; ox_inventory le prend en charge (`inventory:framework "nd"`).' } },
  { name: 'vRP', repo: GH('vRP-framework/vRP'), docs: 'https://vrp-framework.github.io/vRP/', licence: 'MIT', version: '1.0 (2018-10-09)', what: { en: 'Older modular framework; the last release dates from 2018.', fr: 'Framework modulaire plus ancien ; la dernière publication date de 2018.' } },
];

// ---------- libraries: code that other resources call (exports, imports, @resource files) ----------
const libraries = [
  { group: 'core', name: 'ox_lib', owner: 'overextended', repo: GH('overextended/ox_lib'), docs: 'https://coxdocs.dev/ox_lib', licence: 'LGPL-3.0', version: 'v3.43.2', usage: "shared_script '@ox_lib/init.lua'",
    what: { en: 'Reusable modules and UI: callbacks, zones and points, notifications, menus, context menus, input dialogs, progress bars, caching, locales.', fr: 'Modules et interface réutilisables : callbacks, zones et points, notifications, menus, menus contextuels, boîtes de saisie, barres de progression, cache, traductions.' } },
  { group: 'core', name: 'oxmysql', owner: 'overextended', repo: GH('overextended/oxmysql'), docs: 'https://coxdocs.dev/oxmysql', licence: 'LGPL-3.0', version: 'v2.15.0', usage: "MySQL.query.await('SELECT * FROM users WHERE identifier = ?', { id })",
    what: { en: 'MySQL and MariaDB connector, replacing mysql-async and ghmattimysql. Connection string in `set mysql_connection_string`.', fr: 'Connecteur MySQL et MariaDB, qui remplace mysql-async et ghmattimysql. Chaîne de connexion dans `set mysql_connection_string`.' } },
  { group: 'utility', name: 'PolyZone', owner: 'mkafrin', repo: GH('mkafrin/PolyZone'), docs: GH('mkafrin/PolyZone/wiki'), licence: 'MIT', version: 'v2.6.2', usage: "client_scripts { '@PolyZone/client.lua', '@PolyZone/BoxZone.lua' }",
    what: { en: 'Polygon, box, circle and entity zones on the client. ox_lib offers the same with `lib.zones` (`lib.zones.box`, `lib.zones.poly`, `lib.zones.sphere`).', fr: 'Zones polygone, boîte, cercle et entité côté client. ox_lib offre la même chose avec `lib.zones` (`lib.zones.box`, `lib.zones.poly`, `lib.zones.sphere`).' } },
  { group: 'utility', name: 'screenshot-basic', owner: 'citizenfx', repo: GH('citizenfx/screenshot-basic'), docs: GH('citizenfx/screenshot-basic'), licence: 'MIT', version: '—', usage: "exports['screenshot-basic']:requestScreenshot(function(data) end)",
    what: { en: 'Takes a screenshot of the game on the client, as a data URI or uploaded to a URL.', fr: 'Prend une capture d\'écran du jeu côté client, en data URI ou envoyée vers une URL.' } },
  { group: 'disdev', name: 'disdev-gta5-minigames', owner: 'Skyrise-Off', repo: GH('Skyrise-Off/disdev-gta5-minigames'), docs: GH('Skyrise-Off/disdev-gta5-minigames/blob/main/docs/api.md'), licence: 'MIT', version: 'v2.1.0', usage: "local success = exports['disdev-gta5-minigames']:BruteForce({ difficulty = 'normal' })",
    what: { en: 'The minigame screens of GTA V driven from Lua with one export each: BruteForce, HackConnect, Data crack, drilling (Fleeca, vault, laser) and safe cracking, using the game\'s own scaleform movies, sounds and animations. Standalone (no framework, no ox_lib, no NUI). The result is decided on the client: the server must check it.', fr: 'Les écrans de mini-jeux de GTA V pilotés depuis le Lua, un export chacun : BruteForce, HackConnect, Data crack, perçage (Fleeca, coffre, laser) et crochetage de coffre, avec les films scaleform, sons et animations du jeu. Autonome (sans framework, sans ox_lib, sans NUI). Le résultat est décidé côté client : le serveur doit le vérifier.' } },
];

// ---------- resources: things a server installs and uses as they are ----------
const resources = [
  { group: 'gameplay', name: 'ox_inventory', owner: 'overextended', repo: GH('overextended/ox_inventory'), docs: 'https://coxdocs.dev/ox_inventory', licence: 'GPL-3.0', version: 'v2.48.2', usage: "exports.ox_inventory:AddItem(source, 'bread', 1)",
    what: { en: 'Slot inventory with item metadata, stashes, shops and drops. Works with ESX, Qbox, ox_core and ND (`setr inventory:framework`).', fr: 'Inventaire à cases avec métadonnées d\'objets, coffres, boutiques et dépôts au sol. Marche avec ESX, Qbox, ox_core et ND (`setr inventory:framework`).' } },
  { group: 'gameplay', name: 'ox_target', owner: 'overextended', repo: GH('overextended/ox_target'), docs: 'https://coxdocs.dev/ox_target', licence: 'MIT', version: 'v1.18.1', usage: "exports.ox_target:addModel(`prop_atm_01`, { label = 'Use', onSelect = fn })",
    what: { en: '"Third eye" targeting: options on entities, models, zones and every ped or vehicle. Needs ox_lib.', fr: 'Ciblage « troisième œil » : options sur des entités, des modèles, des zones et tous les peds ou véhicules. Nécessite ox_lib.' } },
  { group: 'gameplay', name: 'ox_doorlock', owner: 'overextended', repo: GH('overextended/ox_doorlock'), docs: 'https://coxdocs.dev/ox_doorlock', licence: 'GPL-3.0', version: 'v1.23.0', usage: 'exports.ox_doorlock:setDoorState(doorId, 1)',
    what: { en: 'Door locks managed in game with `/doorlock`; standalone or with ox_core, Qbox and ESX. Needs oxmysql and ox_lib.', fr: 'Serrures de portes gérées en jeu avec `/doorlock` ; seul ou avec ox_core, Qbox et ESX. Nécessite oxmysql et ox_lib.' } },
  { group: 'gameplay', name: 'ox_fuel', owner: 'overextended', repo: GH('overextended/ox_fuel'), docs: 'https://coxdocs.dev/ox_fuel', licence: 'GPL-3.0', version: 'v1.5.4', usage: "Entity(vehicle).state.fuel",
    what: { en: 'Fuel for vehicles, stored in the `fuel` state bag of each vehicle; pumps and jerry cans.', fr: 'Carburant des véhicules, gardé dans le state bag `fuel` de chaque véhicule ; pompes et jerrycans.' } },
  { group: 'world', name: 'bob74_ipl', owner: 'Bob74', repo: GH('Bob74/bob74_ipl'), docs: GH('Bob74/bob74_ipl/wiki'), licence: 'MIT', version: '2.7.1', usage: "exports['bob74_ipl']:GetFranklinObject()",
    what: { en: 'Loads the IPLs and interior props of the base game and the online DLCs (houses, offices, bunkers, nightclubs…) and fixes holes in the map. See also our [IPL lists](../gta-v/places/ipls/index.md).', fr: 'Charge les IPL et les décors d\'intérieur du jeu de base et des DLC online (maisons, bureaux, bunkers, boîtes de nuit…) et bouche les trous de la carte. Voir aussi nos [listes d\'IPL](../gta-v/places/ipls/index.md).' } },
  { group: 'voice', name: 'pma-voice', owner: 'AvarianKnight', repo: GH('AvarianKnight/pma-voice'), docs: GH('AvarianKnight/pma-voice'), licence: 'MIT', version: 'v6.6.2', usage: "exports['pma-voice']:setPlayerRadio(channel)",
    what: { en: 'Proximity voice chat on the FiveM voice system (Mumble), with radio and phone calls.', fr: 'Chat vocal de proximité sur le système vocal de FiveM (Mumble), avec radio et appels téléphoniques.' } },
  { group: 'disdev', name: 'disdev-ox-target', owner: 'Skyrise-Off', repo: GH('Skyrise-Off/disdev-ox-target'), docs: GH('Skyrise-Off/disdev-ox-target#readme'), licence: 'MIT', version: 'v1.2.0 (fork of ox_target v1.18.1)', usage: "exports.ox_target:addModel(`prop_atm_01`, { label = 'Use', hold = 1500, onSelect = fn })",
    what: { en: 'Unofficial fork of ox_target with proximity prompts: a dot from a distance, then the key (E) and the action up close, instead of holding ALT. Same resource name, exports, options and events (qtarget scripts included); adds the optional fields `hold`, `inspect` and `secondary` (F key). Needs ox_lib 3.30.0 or newer.', fr: 'Fork non officiel d\'ox_target avec des invites de proximité : un point de loin, puis la touche (E) et l\'action de près, au lieu de maintenir ALT. Même nom de ressource, mêmes exports, options et events (scripts qtarget compris) ; ajoute les champs optionnels `hold`, `inspect` et `secondary` (touche F). Nécessite ox_lib 3.30.0 ou plus récent.' } },
  { group: 'disdev', name: 'disdev-item-images', owner: 'Skyrise-Off', repo: GH('Skyrise-Off/disdev-item-images'), docs: 'https://skyrise-off.github.io/disdev-item-images/', licence: 'CC-BY-4.0', version: 'v1.1.0', usage: 'ox_inventory/web/images/weed_baggy.png',
    what: { en: 'Pack of 182 item icons (256 × 256 PNG, transparent background) for ox_inventory, qb-inventory and any inventory that shows PNG pictures; the file name is the item name. Not a resource to start: copy the pictures into the inventory\'s image folder. Website with search and item definitions for ox_inventory, QBCore and ESX.', fr: 'Pack de 182 icônes d\'objets (PNG 256 × 256, fond transparent) pour ox_inventory, qb-inventory et tout inventaire qui affiche des images PNG ; le nom du fichier est le nom de l\'objet. Ce n\'est pas une ressource à lancer : copiez les images dans le dossier d\'images de l\'inventaire. Site avec recherche et définitions d\'objets pour ox_inventory, QBCore et ESX.' } },
];

// ---------- developer tools ----------
const tools = [
  { group: 'search', name: 'Plebmasters Forge', url: 'https://forge.plebmasters.de/', what: { en: 'Search the game\'s peds, objects (props), vehicles and clothing with pictures, model names and hashes.', fr: 'Recherche dans les peds, objets (props), véhicules et vêtements du jeu, avec images, noms de modèles et hash.' } },
  { group: 'reference', name: 'FiveM natives', owner: 'citizenfx', url: 'https://docs.fivem.net/natives/', what: { en: 'Reference of every native: GTA natives and CFX natives, by namespace, with parameters and examples.', fr: 'Référence de toutes les natives : natives GTA et natives CFX, par espace de noms, avec paramètres et exemples.' } },
  { group: 'reference', name: 'Cfx documentation', owner: 'citizenfx', url: 'https://docs.fivem.net/docs/', what: { en: 'Official FiveM documentation: scripting manual, server manual, resource manifest, game references (vehicles, peds, weapons, controls).', fr: 'Documentation officielle de FiveM : manuel de script, manuel serveur, manifeste, références du jeu (véhicules, peds, armes, contrôles).' } },
  { group: 'reference', name: 'GTA V data dumps', owner: 'DurtyFree', url: GH('DurtyFree/gta-v-data-dumps'), what: { en: 'JSON dumps of the game data: vehicles, peds, objects, weapons, IPLs, interiors. Several pages of this site use it.', fr: 'Exports JSON des données du jeu : véhicules, peds, objets, armes, IPL, intérieurs. Plusieurs pages de ce site s\'en servent.' } },
  { group: 'editors', name: 'CodeWalker', owner: 'dexyfex', url: GH('dexyfex/CodeWalker'), what: { en: '3D map viewer and editor for GTA V: browse the world, edit maps (YMAP, YTYP), explore the game archives (RPF Explorer). Windows. Licence: see the notice in its repository.', fr: 'Visionneuse et éditeur 3D de la carte de GTA V : parcourir le monde, modifier les cartes (YMAP, YTYP), explorer les archives du jeu (RPF Explorer). Windows. Licence : voir la notice de son dépôt.' } },
  { group: 'editors', name: 'OpenIV', url: 'https://openiv.com/', what: { en: 'Archive tool for GTA games: open and extract RPF files, view models and textures. Freeware, closed source: read its terms before use.', fr: 'Outil d\'archives des jeux GTA : ouvrir et extraire les fichiers RPF, voir modèles et textures. Gratuit, code fermé : lisez ses conditions avant usage.' } },
  { group: 'server', name: 'txAdmin', owner: 'citizenfx', url: 'https://txadmin.gg/', what: { en: 'Web panel shipped with FXServer: recipe deployer, live console, scheduled restarts, bans and warns, whitelist, in-game admin menu. MIT licence.', fr: 'Panneau web livré avec FXServer : déploiement de recettes, console en direct, redémarrages planifiés, bans et avertissements, liste blanche, menu admin en jeu. Licence MIT.' } },
  { group: 'server', name: 'FXServer artifacts', owner: 'citizenfx', url: 'https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/', what: { en: 'Downloads of the FiveM server builds for Windows (Linux: `build_proot_linux`). Pick a recommended build.', fr: 'Téléchargements des builds du serveur FiveM pour Windows (Linux : `build_proot_linux`). Prenez un build recommandé.' } },
  { group: 'ingame', name: 'vMenu', owner: 'TomGrobbe', url: GH('TomGrobbe/vMenu'), what: { en: 'Server-side trainer menu with permissions (ACE): vehicles, weapons, player and world options. GPL-3.0.', fr: 'Menu « trainer » côté serveur avec permissions (ACE) : options de véhicules, d\'armes, de joueur et de monde. GPL-3.0.' } },
  { group: 'dev', name: 'cfxlua-vscode', owner: 'overextended', url: GH('overextended/cfxlua-vscode'), what: { en: 'Visual Studio Code extension: CfxLua syntax (Lua 5.4 with FiveM additions) and native definitions for the Lua language server. MIT.', fr: 'Extension Visual Studio Code : syntaxe CfxLua (Lua 5.4 avec les ajouts de FiveM) et définitions des natives pour le serveur de langage Lua. MIT.' } },
];

// ---------- basics ----------
const manifestFields = [
  ['fx_version', { en: 'Manifest version: `cerulean` (current; NUI in a secure context, NUI callbacks over `https://`), `bodacious`, `adamant`.', fr: 'Version du manifeste : `cerulean` (actuelle ; NUI en contexte sécurisé, callbacks NUI en `https://`), `bodacious`, `adamant`.' }],
  ['game', { en: '`gta5` (FiveM), `rdr3` (RedM) or `common` (CitizenFX APIs only).', fr: '`gta5` (FiveM), `rdr3` (RedM) ou `common` (API CitizenFX seulement).' }],
  ['author / description / version', { en: 'Free metadata; any other key can be added the same way.', fr: 'Métadonnées libres ; toute autre clé peut s\'ajouter de la même façon.' }],
  ['client_script(s)', { en: 'Files run on the client. The extension picks the runtime: `.lua`, `.js`, `.net.dll`. Globs work (`client/*.lua`).', fr: 'Fichiers exécutés côté client. L\'extension choisit le runtime : `.lua`, `.js`, `.net.dll`. Les jokers marchent (`client/*.lua`).' }],
  ['server_script(s)', { en: 'Files run on the server.', fr: 'Fichiers exécutés côté serveur.' }],
  ['shared_script(s)', { en: 'Files run on both sides (config, locales, `@ox_lib/init.lua`).', fr: 'Fichiers exécutés des deux côtés (config, traductions, `@ox_lib/init.lua`).' }],
  ['file(s)', { en: 'Files sent to clients without running them: NUI files, JSON, data files.', fr: 'Fichiers envoyés aux clients sans les exécuter : fichiers NUI, JSON, fichiers de données.' }],
  ['ui_page', { en: 'HTML page of the NUI (the file must also be in `files`).', fr: 'Page HTML de la NUI (le fichier doit aussi être dans `files`).' }],
  ['dependency / dependencies', { en: 'Resources that must start first, and constraints: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`.', fr: 'Ressources à démarrer avant, et contraintes : `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<nom>`.' }],
  ['provide', { en: 'This resource replaces another one (for example `provide \'mysql-async\'`).', fr: 'Cette ressource en remplace une autre (par exemple `provide \'mysql-async\'`).' }],
  ['data_file', { en: 'Game data file of a given type: `data_file \'HANDLING_FILE\' \'data/handling.meta\'`.', fr: 'Fichier de données du jeu d\'un type donné : `data_file \'HANDLING_FILE\' \'data/handling.meta\'`.' }],
  ['this_is_a_map', { en: 'Marks a map resource (`this_is_a_map \'yes\'`).', fr: 'Marque une ressource de carte (`this_is_a_map \'yes\'`).' }],
  ['loadscreen', { en: 'HTML loading screen; `loadscreen_manual_shutdown \'yes\'` keeps it until the script closes it.', fr: 'Écran de chargement HTML ; `loadscreen_manual_shutdown \'yes\'` le garde jusqu\'à ce que le script le ferme.' }],
  ['escrow_ignore', { en: 'Files left readable when the resource goes through Asset Escrow.', fr: 'Fichiers laissés lisibles quand la ressource passe par l\'Asset Escrow.' }],
  ['server_only', { en: 'Clients download nothing from this resource.', fr: 'Les clients ne téléchargent rien de cette ressource.' }],
  ['node_version', { en: 'Node.js version of server JS: `16` by default, `22` available.', fr: 'Version de Node.js du JS serveur : `16` par défaut, `22` disponible.' }],
  ['lua54', { en: 'Deprecated: every Lua script now runs on Lua 5.4.', fr: 'Obsolète : tous les scripts Lua tournent désormais en Lua 5.4.' }],
];
const manifestExample = `fx_version 'cerulean'
game 'gta5'

author 'You'
description 'Example resource'
version '1.0.0'

shared_scripts { '@ox_lib/init.lua', 'config.lua' }
client_scripts { 'client/*.lua' }
server_scripts { '@oxmysql/lib/MySQL.lua', 'server/*.lua' }

ui_page 'web/index.html'
files { 'web/index.html', 'web/assets/*' }

dependencies { 'ox_lib', 'oxmysql', '/onesync' }`;

// sv_enforceGameBuild values (Cfx server manual, server commands, consulted DATE_FIVEM).
// n: build number (null: update without its own build, included in the build named by `in`); aliases as listed by Cfx;
// year: release of the update (GTABase title update list); packs: DLC pack codes of the update (to count its weapons, peds and IPLs);
// vehicleDlc: the `dlc` value of its vehicles in vehicles.json.
const builds = [
  { n: 1, aliases: '', name: 'Base game without DLC', year: null, packs: [], vehicleDlc: null },
  { n: 1604, aliases: 'xm18, christmas2018, mpchristmas2018', name: 'Arena War', year: 2018, packs: ['mpchristmas2018'], vehicleDlc: 'Arena War (build 1604)' },
  { n: null, in: 2060, aliases: '', name: 'The Diamond Casino & Resort', year: 2019, packs: ['mpvinewood'], vehicleDlc: 'The Diamond Casino & Resort (build 2060)' },
  { n: null, in: 2060, aliases: '', name: 'The Diamond Casino Heist', year: 2019, packs: ['mpheist3'], vehicleDlc: 'The Diamond Casino Heist (build 2060)' },
  { n: 2060, aliases: 'sum, mpsum', name: 'Los Santos Summer Special', year: 2020, packs: ['mpsum'], vehicleDlc: 'Los Santos Summer Special (build 2060)' },
  { n: 2189, aliases: 'h4, heist4, mpheist4', name: 'Cayo Perico Heist', year: 2020, packs: ['mpheist4'], vehicleDlc: 'Cayo Perico Heist (build 2189)' },
  { n: 2372, aliases: 'tuner, mptuner', name: 'Los Santos Tuners', year: 2021, packs: ['mptuner'], vehicleDlc: 'Los Santos Tuners (build 2372)' },
  { n: 2545, aliases: 'security, mpsecurity', name: 'The Contract', year: 2021, packs: ['mpsecurity'], vehicleDlc: 'The Contract (build 2545)' },
  { n: 2612, aliases: 'mpg9ec', name: '—', year: 2022, packs: ['mpg9ec'], vehicleDlc: 'Expanded & Enhanced Edition (mpg9ec)', enhancedOnly: true },
  { n: 2699, aliases: 'mpsum2', name: 'The Criminal Enterprises', year: 2022, packs: ['mpsum2'], vehicleDlc: 'The Criminal Enterprises (build 2699)' },
  { n: 2802, aliases: 'mpchristmas3', name: 'Los Santos Drug Wars', year: 2022, packs: ['mpchristmas3'], vehicleDlc: 'Los Santos Drug Wars (build 2802)' },
  { n: 2944, aliases: 'mp2023_01', name: 'San Andreas Mercenaries', year: 2023, packs: ['mp2023_01'], vehicleDlc: 'San Andreas Mercenaries (build 2944)' },
  { n: 3095, aliases: 'mp2023_02', name: 'The Chop Shop', year: 2023, packs: ['mp2023_02'], vehicleDlc: 'The Chop Shop (build 3095)' },
  { n: 3258, aliases: 'mp2024_01', name: 'Bottom Dollar Bounties', year: 2024, packs: ['mp2024_01'], vehicleDlc: 'Bottom Dollar Bounties (build 3258)' },
  { n: 3407, aliases: 'mp2024_02', name: 'Agents of Sabotage', year: 2024, packs: ['mp2024_02'], vehicleDlc: 'Agents of Sabotage (build 3407)' },
  { n: 3570, aliases: 'mp2025_01', name: 'Money Fronts', year: 2025, packs: ['mp2025_01'], vehicleDlc: 'Money Fronts (build 3570)' },
  { n: 3751, aliases: 'mp2025_02', name: 'A Safehouse in the Hills', year: 2025, packs: ['mp2025_02'], vehicleDlc: 'A Safehouse in the Hills (build 3751)' },
  { n: 3889, aliases: 'mp2026_01', name: 'The Kortz Center Heist', year: 2026, packs: ['mp2026_01'], vehicleDlc: 'The Kortz Center Heist (build 3889)' },
];

const serverCfg = [
  ['endpoint_add_tcp "0.0.0.0:30120"', { en: 'TCP address and port the server listens on (add the same with `endpoint_add_udp`).', fr: 'Adresse et port TCP d\'écoute du serveur (ajoutez la même chose avec `endpoint_add_udp`).' }],
  ['sv_maxclients 48', { en: 'Player slots, 1 to 2048. More than 32 needs OneSync; above 48 needs a paid Cfx tier.', fr: 'Places joueurs, de 1 à 2048. Plus de 32 demande OneSync ; au-delà de 48, une offre Cfx payante.' }],
  ['sv_licenseKey "..."', { en: 'Server key from portal.cfx.re. Keep it secret: never commit it.', fr: 'Clé serveur de portal.cfx.re. Gardez-la secrète : ne la publiez jamais.' }],
  ['set mysql_connection_string "mysql://user:password@localhost/db"', { en: 'Database connection for oxmysql; always `set`, never `setr`.', fr: 'Connexion à la base pour oxmysql ; toujours `set`, jamais `setr`.' }],
  ['set onesync on', { en: 'OneSync mode (`on`, `legacy`, `off`); often given on the command line (`+set onesync on`).', fr: 'Mode OneSync (`on`, `legacy`, `off`) ; souvent passé en ligne de commande (`+set onesync on`).' }],
  ['sv_enforceGameBuild 3407', { en: 'Game build (DLC content) every client must load; startup only.', fr: 'Build du jeu (contenu des DLC) que chaque client doit charger ; au démarrage seulement.' }],
  ['ensure ox_lib', { en: 'Starts a resource, or restarts it if it runs; `ensure [folder]` starts a whole category.', fr: 'Démarre une ressource, ou la redémarre si elle tourne ; `ensure [dossier]` démarre toute une catégorie.' }],
  ['add_ace group.admin command allow', { en: 'Permission (ACE) for a principal; `add_principal identifier.license:xxx group.admin` puts a player in a group.', fr: 'Permission (ACE) pour un principal ; `add_principal identifier.license:xxx group.admin` met un joueur dans un groupe.' }],
  ['sets Discord "https://discord.gg/..."', { en: '`sets` values are public (server list, `/info.json`); `setr` values are replicated to clients; `set` stays on the server.', fr: 'Les valeurs `sets` sont publiques (liste des serveurs, `/info.json`) ; les `setr` sont répliquées aux clients ; les `set` restent sur le serveur.' }],
  ['setr sv_stateBagStrictMode true', { en: 'Only the server may write state bags (default `false`).', fr: 'Seul le serveur peut écrire les state bags (par défaut `false`).' }],
  ['rcon_password "..."', { en: 'Enables remote console over UDP; unset means RCON is off.', fr: 'Active la console distante en UDP ; sans valeur, RCON est coupé.' }],
  ['set sv_enforceSteamAuth true', { en: 'Replaces `steam_webApiKey`, which no longer works since 2026-11-04.', fr: 'Remplace `steam_webApiKey`, qui ne marche plus depuis le 04/11/2026.' }],
];

const routingNatives = ['SetPlayerRoutingBucket(source, bucket)', 'GetPlayerRoutingBucket(source)', 'SetEntityRoutingBucket(entity, bucket)', "SetRoutingBucketEntityLockdownMode(bucket, 'strict')", 'SetRoutingBucketPopulationEnabled(bucket, false)'];

module.exports = { DATE_FIVEM, CFX, frameworks, otherFrameworks, libraries, resources, tools, manifestFields, manifestExample, builds, serverCfg, routingNatives };
