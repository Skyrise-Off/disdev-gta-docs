---
title: "NUI"
parent: "Základy FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/cs/fivem/basics/nui.html"
description: "NUI je HTML/JS rozhraní resourcu zobrazené jako celoobrazovková stránka nad hrou."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI je HTML/JS rozhraní resourcu zobrazené jako celoobrazovková stránka nad hrou.

1. Stránku deklaruj pomocí `ui_page` a v `files` uveď každý soubor, který načítá. Soubory se servírují z `https://cfx-nui-<resource>/`.
2. Z Lua na stránku: `SendNUIMessage(table)`; stránka to přijme v události `message`.
3. Ze stránky do Lua: POST na `https://<resource>/<name>`, zpracovaný pomocí `RegisterNUICallback`. Na callback vždy odpověz, jinak požadavek visí.
4. Myš a klávesnici předáš pomocí `SetNuiFocus(true, true)` a po zavření stránky je vrať.

- S `nui_callback_strict_mode 'true'` (na Enhanced výchozí) mohou callbacky volat jen vlastní stránky resourcu.
- Stránku ladíš na `http://localhost:13172/` nebo pomocí `nui_devTools` v F8.

## Příklad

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

<small>Zdroje: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Navštíveno 2026-12-13.</small>
