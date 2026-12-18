---
title: "NUI"
parent: "FiveM temelleri"
grand_parent: "FiveM"
nav_order: 5
permalink: "/tr/fivem/basics/nui.html"
description: "NUI, bir resource'un HTML/JS arayüzüdür ve oyunun üzerinde tam ekran bir sayfa olarak gösterilir."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI, bir resource'un HTML/JS arayüzüdür ve oyunun üzerinde tam ekran bir sayfa olarak gösterilir.

1. Sayfayı `ui_page` ile tanımla ve yüklediği her dosyayı `files` içinde listele. Dosyalar `https://cfx-nui-<resource>/` adresinden sunulur.
2. Lua'dan sayfaya: `SendNUIMessage(table)`; sayfa bunu bir `message` event'inde alır.
3. Sayfadan Lua'ya: `https://<resource>/<name>` adresine POST; `RegisterNUICallback` ile karşılanır. Callback'i her zaman yanıtla, yoksa istek askıda kalır.
4. Fareyi ve klavyeyi `SetNuiFocus(true, true)` ile ver, sayfa kapanınca geri ver.

- `nui_callback_strict_mode 'true'` ile (Enhanced'da varsayılan olarak açık) callback'lerini yalnızca resource'un kendi sayfası çağırabilir.
- Sayfayı `http://localhost:13172/` adresinde veya F8'deki `nui_devTools` ile hata ayıkla.

## Örnek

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

<small>Kaynaklar: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Erişim tarihi: 2026-12-13.</small>
