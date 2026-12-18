---
title: "De server bijwerken"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 11
permalink: "/nl/fivem/tutorials/update.html"
description: "Keeping a server up to date means three things: the server program (artifacts, with txAdmin inside), your resources, and the game build players load."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# De server bijwerken

Keeping a server up to date means three things: the server program (artifacts, with txAdmin inside), your resources, and the game build players load.

## Why it matters

- Cfx supports a **recommended** artifact until six weeks after the next one, a **latest** one until two weeks after the next one.
- Outdated servers show players an end-of-support (grey) or end-of-life (red) warning. Unsupported artifacts older than three months are no longer joinable from the server browser.

## 1. Update the artifacts (and txAdmin)

txAdmin ships inside FXServer: updating the artifacts updates txAdmin too.

1. Announce a restart and stop the server (txAdmin → *Stop*).
2. **Back up** the artifacts folder (`server/`), your `txData/` and your database.
3. Download the new **Latest Recommended** build ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) or [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Delete the **content** of `server/` and extract the new build into it. On Linux: `rm -rf alpine run.sh` in that folder, then `tar xf fx.tar.xz`.
5. Start the server as before and check the console and the version shown by txAdmin.

{: .warning }
**Let op:** Only replace the artifacts folder. Your resources, `server.cfg` and txAdmin data live in `txData/` (or your server-data folder) and must not be deleted.

{: .tip }
**Tip:** Try a new artifact on a test copy first, especially a *Latest Optional* one. If something breaks, put the backup of `server/` back: going back is just swapping folders.

## 2. Update your resources

1. Read the changelog or release notes of each resource before updating: look for **breaking changes**, new dependencies and SQL migrations.
2. Keep your own changes out of the original files when you can (config files, `editable` files), so an update does not overwrite them.
3. Replace the folder with the new release, keep your config, run the SQL migration if there is one.
4. Update the core first, in order: oxmysql → ox_lib → framework → ox_inventory/ox_target → the rest.
5. Restart the server and read the console.

{: .note }
**Opmerking:** Resources installed with Git can be updated with `git pull` in their folder; check for conflicts with your local edits first.

## 3. Choose the game build

The game build decides which DLC content (vehicles, clothing, interiors) exists on your server. It is read at startup only:

```cfg
sv_enforceGameBuild 3889
```

1. Check that your resources support the build you want (maps and clothing packs often name a minimum).
2. Change the line, restart the whole server, connect once: players switch build automatically.
3. After a build change, check add-on clothing and anything that stores clothing indexes.

All builds, aliases and what each one adds: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Troubleshooting

| Problem | Fix |
|---|---|
| Server does not start after an update | Restore the previous `server/` folder, then update the resource that fails (often an old one using a removed feature). |
| txAdmin asks to set up again | You deleted `txData/` or changed its location: restore it or start with the same `txDataPath`. |
| SQL errors after a resource update | A migration was not run: apply the resource's SQL update. |
| New DLC vehicles do not spawn | The game build is too low: raise `sv_enforceGameBuild`. |
| Players see an end-of-life warning | The artifacts are too old: update them (step 1). |

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Geraadpleegd op 2026-12-13.</small>
