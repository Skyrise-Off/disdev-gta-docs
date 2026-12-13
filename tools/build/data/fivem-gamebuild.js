// Prose of the sv_enforceGameBuild page (FiveM basics), { en, fr }; the other languages read the English text.
// The build table and the content of each build are generated from data/fivem.js (builds) and the game data.
// Facts: Cfx server manual (server commands: sv_enforceGameBuild, sv_replaceExeToSwitchBuilds), "What's changed in
// FiveM for GTAV Enhanced", the GET_GAME_BUILD_NUMBER native, the resource manifest (gameBuild constraint) and the
// client shortcut page (-b<build>), consulted on DATE_FIVEM.
const intro = {
  en: `\`sv_enforceGameBuild\` tells every client which game update (title update and DLC content) to load on your server. Vehicles, weapons, clothing, interiors and map changes of an update only exist in game when the server enforces that build or a later one. Each build contains everything added before it.`,
  fr: `\`sv_enforceGameBuild\` dit à chaque client quelle mise à jour du jeu (title update et contenu des DLC) charger sur votre serveur. Les véhicules, armes, vêtements, intérieurs et changements de carte d'une mise à jour n'existent en jeu que si le serveur impose ce build ou un plus récent. Chaque build contient tout ce qui a été ajouté avant lui.`,
};

const setIt = {
  en: `## Set it

1. Open \`server.cfg\` and add the line near the top, before the \`ensure\` lines. A number or one of its aliases both work.
2. With txAdmin, you can instead put \`+set sv_enforceGameBuild 3889\` in **Settings → FXServer → Additional Arguments**.
3. Restart the whole server (stop and start FXServer, or restart it from txAdmin). The value is read at startup only: \`restart\`, \`refresh\` or changing the convar while the server runs does nothing.
4. Connect once. Each player's FiveM restarts the game on the new build the first time (« build transition »). Players can skip it by starting FiveM with \`-b<build>\` in a shortcut (for example \`FiveM.exe -b3889\`).`,
  fr: `## Le régler

1. Ouvrez \`server.cfg\` et ajoutez la ligne vers le haut, avant les lignes \`ensure\`. Un numéro ou l'un de ses alias, les deux marchent.
2. Avec txAdmin, vous pouvez plutôt mettre \`+set sv_enforceGameBuild 3889\` dans **Settings → FXServer → Additional Arguments**.
3. Redémarrez tout le serveur (arrêt puis démarrage de FXServer, ou redémarrage depuis txAdmin). La valeur n'est lue qu'au démarrage : \`restart\`, \`refresh\` ou changer la convar pendant que le serveur tourne ne fait rien.
4. Connectez-vous une fois. Le FiveM de chaque joueur relance le jeu sur le nouveau build la première fois (« build transition »). Un joueur peut l'éviter en lançant FiveM avec \`-b<build>\` dans un raccourci (par exemple \`FiveM.exe -b3889\`).`,
};

const cfgExample = `# server.cfg: near the top, before the resources
sv_enforceGameBuild 3889

# same thing with an alias
# sv_enforceGameBuild mp2026_01`;

const tableIntro = {
  en: `## Every build

The copy button copies the whole \`server.cfg\` line. Rows without a number are updates that FiveM never got as a separate build: their content arrives with the next build.`,
  fr: `## Tous les builds

Le bouton de copie copie toute la ligne de \`server.cfg\`. Les lignes sans numéro sont des mises à jour que FiveM n'a jamais eues comme build à part : leur contenu arrive avec le build suivant.`,
};

const platforms = {
  en: `## FiveM Legacy and FiveM for GTAV Enhanced

| | FiveM Legacy | FiveM for GTAV Enhanced |
|---|---|---|
| Builds | every build of the table | only the latest one (The Kortz Center Heist) |
| Without the convar | set it explicitly | the latest build loads |
| \`sv_enforceGameBuild 1\` | base game without DLC | base game without DLC |
| Expanded & Enhanced vehicles (\`mpg9ec\`) | never spawn | available |
| Streamed assets | \`stream\` folder | \`stream_enhanced\` folder if present, else \`stream\` |

On Enhanced, choosing an older build is not possible: write your resources for the latest build, and check the content with \`IsModelInCdimage\` before you use it if your resource also targets Legacy servers.`,
  fr: `## FiveM Legacy et FiveM pour GTAV Enhanced

| | FiveM Legacy | FiveM pour GTAV Enhanced |
|---|---|---|
| Builds | tous les builds du tableau | seulement le dernier (The Kortz Center Heist) |
| Sans la convar | réglez-la toujours | le dernier build se charge |
| \`sv_enforceGameBuild 1\` | jeu de base sans DLC | jeu de base sans DLC |
| Véhicules Expanded & Enhanced (\`mpg9ec\`) | n'apparaissent jamais | disponibles |
| Assets streamés | dossier \`stream\` | dossier \`stream_enhanced\` s'il existe, sinon \`stream\` |

Sur Enhanced, on ne peut pas choisir un ancien build : écrivez vos ressources pour le dernier, et vérifiez le contenu avec \`IsModelInCdimage\` avant de l'utiliser si votre ressource vise aussi des serveurs Legacy.`,
};

const replaceExe = {
  en: `## sv_replaceExeToSwitchBuilds

This experimental convar decides how a client runs an older build:

- \`true\` (default on server versions up to 12871): the client downloads the files of that build and runs its old game executable.
- \`false\` (default from server version 12872): the client keeps the latest game executable and only loads the DLC packs of the enforced build.
- With \`sv_enforceGameBuild 1\`, the client always behaves as with \`false\`.

Players should see no difference. Cfx plans to make \`false\` the only behaviour; report any difference you notice as a bug.`,
  fr: `## sv_replaceExeToSwitchBuilds

Cette convar expérimentale décide comment un client fait tourner un ancien build :

- \`true\` (par défaut jusqu'à la version serveur 12871) : le client télécharge les fichiers de ce build et lance son ancien exécutable du jeu.
- \`false\` (par défaut à partir de la version serveur 12872) : le client garde le dernier exécutable du jeu et ne charge que les packs DLC du build imposé.
- Avec \`sv_enforceGameBuild 1\`, le client se comporte toujours comme avec \`false\`.

Les joueurs ne doivent voir aucune différence. Cfx prévoit de ne garder que \`false\` ; signalez toute différence comme un bug.`,
};

const inCode = {
  en: `## Check the build in code

- **Client:** \`GetGameBuildNumber()\` returns the build the game runs. The list of possible values also contains internal builds (such as 3323 or 3788), so compare with \`>=\` and never with \`==\`.
- **Server:** \`GetGameBuildNumber()\` returns \`0\` on FXServer. Read the convar instead: \`GetConvarInt('sv_enforceGameBuild', 0)\`.
- **Manifest:** \`dependency '/gameBuild:2944'\` (number or alias) stops the resource from starting on a lower build, with a clear message in the console.`,
  fr: `## Vérifier le build dans le code

- **Client :** \`GetGameBuildNumber()\` renvoie le build sur lequel tourne le jeu. La liste des valeurs possibles contient aussi des builds internes (comme 3323 ou 3788) : comparez avec \`>=\`, jamais avec \`==\`.
- **Serveur :** \`GetGameBuildNumber()\` renvoie \`0\` sur FXServer. Lisez plutôt la convar : \`GetConvarInt('sv_enforceGameBuild', 0)\`.
- **Manifeste :** \`dependency '/gameBuild:2944'\` (numéro ou alias) empêche la ressource de démarrer sur un build plus bas, avec un message clair dans la console.`,
};

const codeExample = `-- client: use a vehicle of The Chop Shop only when the build has it
local model = \`driftcypher\`
if GetGameBuildNumber() >= 3095 and IsModelInCdimage(model) then
  RequestModel(model)
  -- ...
end

-- server: the enforced build
local build = GetConvarInt('sv_enforceGameBuild', 0)
print(('Server enforces game build %d'):format(build))

-- fxmanifest.lua: refuse to start below build 2944
-- dependency '/gameBuild:2944'`;

const errors = {
  en: `## Common errors

| What you see | Why | Fix |
|---|---|---|
| A vehicle, ped or weapon of a recent update does not spawn; the model is invalid or \`IsModelInCdimage\` returns false | The enforced build is older than the update | Raise \`sv_enforceGameBuild\` to that update's build (see the table) and restart the server |
| One of the five Expanded & Enhanced vehicles (\`arbitergt\`, \`astron2\`, \`cyclone2\`, \`ignus2\`, \`s95\`) never spawns | Pack \`mpg9ec\` content exists only in GTA V Enhanced | Use another model on FiveM Legacy |
| A resource does not start; the console names a \`gameBuild\` dependency | Its manifest asks for a higher build | Raise the build or use an older version of the resource |
| An interior or IPL of an update is empty or missing | Build too low, or a map resource such as bob74_ipl expects a newer build | Raise the build; update the map resource |
| You changed the value and nothing changed | The convar is read at startup only | Stop and start the whole server |
| Players restart their game when they join | First connection on a new build | Normal; a shortcut with \`-b<build>\` avoids it |
| Add-on clothing shows the wrong pieces after a build change | Global drawable indexes shift when official collections are added | Save clothing with collection names and local indexes (collection-based natives) |
| \`sv_enforceGameBuild 3407\` on an Enhanced server has no effect | Enhanced supports only the latest build | Remove the line, or use \`1\` for the base game |`,
  fr: `## Erreurs courantes

| Ce que vous voyez | Pourquoi | Solution |
|---|---|---|
| Un véhicule, ped ou arme d'une mise à jour récente n'apparaît pas ; le modèle est invalide ou \`IsModelInCdimage\` renvoie false | Le build imposé est plus ancien que la mise à jour | Montez \`sv_enforceGameBuild\` au build de cette mise à jour (voir le tableau) et redémarrez le serveur |
| L'un des cinq véhicules Expanded & Enhanced (\`arbitergt\`, \`astron2\`, \`cyclone2\`, \`ignus2\`, \`s95\`) n'apparaît jamais | Le contenu du pack \`mpg9ec\` n'existe que dans GTA V Enhanced | Prenez un autre modèle sur FiveM Legacy |
| Une ressource ne démarre pas ; la console cite une dépendance \`gameBuild\` | Son manifeste demande un build plus haut | Montez le build ou prenez une version plus ancienne de la ressource |
| Un intérieur ou un IPL d'une mise à jour est vide ou absent | Build trop bas, ou une ressource de carte comme bob74_ipl attend un build plus récent | Montez le build ; mettez à jour la ressource de carte |
| Vous avez changé la valeur et rien n'a changé | La convar n'est lue qu'au démarrage | Arrêtez puis démarrez tout le serveur |
| Les joueurs relancent leur jeu en se connectant | Première connexion sur un nouveau build | Normal ; un raccourci avec \`-b<build>\` l'évite |
| Les vêtements add-on affichent les mauvaises pièces après un changement de build | Les index globaux des drawables se décalent quand des collections officielles s'ajoutent | Enregistrez les vêtements avec le nom de collection et l'index local (natives par collection) |
| \`sv_enforceGameBuild 3407\` sur un serveur Enhanced ne fait rien | Enhanced ne prend en charge que le dernier build | Retirez la ligne, ou mettez \`1\` pour le jeu de base |`,
};

const sources = [
  ['Cfx: server commands (sv_enforceGameBuild, sv_replaceExeToSwitchBuilds)', 'https://docs.fivem.net/docs/server-manual/server-commands/'],
  ['Cfx: what\'s changed in FiveM for GTAV Enhanced', 'https://docs.fivem.net/docs/developers/legacy-vs-enhanced/'],
  ['Cfx: GET_GAME_BUILD_NUMBER', 'https://docs.fivem.net/natives/?_0x804B9F7B'],
  ['Cfx: resource manifest (gameBuild constraint)', 'https://docs.fivem.net/docs/scripting-reference/resource-manifest/'],
  ['Cfx: drawable components and props by collection', 'https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/'],
  ['GTABase: GTA Online title updates (release years)', 'https://www.gtabase.com/grand-theft-auto-v/title-updates/'],
];

module.exports = { intro, setIt, cfgExample, tableIntro, platforms, replaceExe, inCode, codeExample, errors, sources };
