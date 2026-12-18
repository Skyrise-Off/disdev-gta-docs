---
title: "NUI"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/fr/fivem/basics/nui.html"
description: "La NUI est l'interface HTML/JS d'une ressource, affichée comme une page plein écran au-dessus du jeu."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

La NUI est l'interface HTML/JS d'une ressource, affichée comme une page plein écran au-dessus du jeu.

1. Déclarez la page avec `ui_page` et listez chaque fichier qu'elle charge dans `files`. Les fichiers sont servis depuis `https://cfx-nui-<ressource>/`.
2. Du Lua vers la page : `SendNUIMessage(table)` ; la page le reçoit dans un event `message`.
3. De la page vers le Lua : un POST vers `https://<ressource>/<nom>`, traité par `RegisterNUICallback`. Répondez toujours au callback, sinon la requête reste bloquée.
4. Donnez souris et clavier avec `SetNuiFocus(true, true)` et rendez-les quand la page se ferme.

- Avec `nui_callback_strict_mode 'true'` (par défaut sur Enhanced), seule la page de la ressource peut appeler ses callbacks.
- Déboguez la page sur `http://localhost:13172/` ou avec `nui_devTools` dans F8.

## Exemple

```lua
-- client.lua
RegisterCommand('shop', function()
  SetNuiFocus(true, true)
  SendNUIMessage({ action = 'open' })
end)

RegisterNUICallback('close', function(data, cb)
  SetNuiFocus(false, false)
  cb({ ok = true })
end)
```

```js
// web/app.js
window.addEventListener('message', (e) => {
  if (e.data.action === 'open') document.body.hidden = false;
});

function close() {
  fetch(`https://${GetParentResourceName()}/close`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify({}),
  });
}
```

<small>Sources: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Consulté le 2026-12-13.</small>
