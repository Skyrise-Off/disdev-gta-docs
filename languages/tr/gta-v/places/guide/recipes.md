---
title: "Tarifler"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 4
permalink: "/tr/gta-v/places/guide/recipes.html"
description: "Beş kısa, denenmiş kalıp tarifi: stilli bir mülk yükle, stili server'dan herkes için değiştir, karede döngü olmadan \"oyuncu içeride\" durumunu algıla,…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tarifler

Beş kısa, denenmiş kalıp tarifi: stilli bir mülk yükle, stili server'dan herkes için değiştir, karede döngü olmadan "oyuncu içeride" durumunu algıla, güvenle bir interior'a ışınlan ve bir organizasyon veya kulüp adını tabelasına çiz. Kod parçaları DisDev IPL'in yaptıklarının kısaltılmış halleridir; sayfa 3'teki `setActive` yardımcısını varsayarlar.

## 1. Stilli bir mülk yükle (client)

Örnek: Arcadius CEO ofisi. Her stil bir IPL'dir (adlar DisDev IPL'in `data/mpexecutive.json` dosyasından).

```lua
local OFFICE = {
    coords = vec3(-141.1987, -620.913, 168.8205),   -- a point inside the office
    styles = {
        warm = 'ex_dt1_02_office_01a', classical = 'ex_dt1_02_office_01b', vintage = 'ex_dt1_02_office_01c',
        contrast = 'ex_dt1_02_office_02a', rich = 'ex_dt1_02_office_02b', cool = 'ex_dt1_02_office_02c',
        ice = 'ex_dt1_02_office_03a', conservative = 'ex_dt1_02_office_03b', polished = 'ex_dt1_02_office_03c',
    },
}

local function loadOffice(style)
    for name, ipl in pairs(OFFICE.styles) do
        if name ~= style and IsIplActive(ipl) then RemoveIpl(ipl) end   -- one style at a time
    end
    local wanted = OFFICE.styles[style]
    if wanted and not IsIplActive(wanted) then RequestIpl(wanted) end
end

-- later, when the player is near (see recipe 3), with the interior ready:
local function decorate(interior, withCash)
    setActive(interior, 'office_chairs', true)
    setActive(interior, 'cash_set_01', withCash)
    RefreshInterior(interior)
end
```

Önce build kontrolü: bu ofis build 1604 veya üstünü gerektirir (katalogdaki `minBuild`).

## 2. Stili çalışma zamanında herkes için değiştir

**Server**'ın karar vermesini (bir admin komutu, bir satın alma, bir meslek event'i) ve geç katılanlar dahil **her** client'ın bunu göstermesini istersin.

### State bag mi, event mi?

| | State bag (`GlobalState`) | Ağ olayı |
|---|---|---|
| Geç katılanlar | Mevcut değeri okur (DisDev IPL client başlangıcında bir kez okur) | Katılımda yeniden göndermezsen kaçırır |
| Bir tick'te birkaç değişiklik | Ne zaman yazacağını sen seçersin (DisDev IPL yazmaları gruplar, aşağıya bak) | Her biri için bir event |
| `sv_stateBagStrictMode true` | Yalnızca server yazar: istediğin bu | Etkilenmez |

**Paylaşılan, kalıcı bir dünya durumu** için state bag daha uygundur. Tek seferlik efektler için event kullan. Kaynaklar: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (global state "server yazar, client okur"dur; `sv_stateBagStrictMode` ile yalnızca server bir state bag'i değiştirebilir).

### Sunucu

```lua
-- server: the only writer. Validate everything, a client never sends this value.
local STYLES = { warm = true, classical = true, vintage = true, contrast = true, rich = true,
                 cool = true, ice = true, conservative = true, polished = true }

local function setOfficeStyle(style, cash)
    if not STYLES[style] then return false, 'invalid_style' end
    GlobalState['myres:office'] = { style = style, cash = cash == true }   -- replicated to all clients
    return true
end
```

### İstemci

```lua
-- apply the value when it changes AND once at start (read the current value; do not wait for a change)
local function apply(value)
    if type(value) ~= 'table' then return end
    -- validate: the server is trusted, but a client script must never break on a bad value
    loadOffice(value.style)
    state.wantedCash = value.cash
    state.dirty = true            -- the watcher (recipe 3) re-applies when the player is near
end

AddStateBagChangeHandler('myres:office', 'global', function(_, _, value) apply(value) end)
CreateThread(function() apply(GlobalState['myres:office']) end)
```

DisDev IPL'den kopyalamaya değer ayrıntılar:

- **Handler yeni `value`'yu argüman olarak alır.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): handler içinde `GlobalState[...]` okuma.
- **Mevcut değeri başlangıçta bir kez oku** (`GlobalState['...']`), sonra değişiklikleri izle (`client/main.lua`).
- **Değişiklikleri birleştir.** DisDev IPL bag'i en fazla her 250 ms'de bir yazar ve client, kaç şey değişirse değişsin tick başına bir senkronizasyon ister (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Her iki tarafta doğrula.** Client her id'yi ve seçimi kendi kataloğuna karşı kontrol eder; böylece sahte veya uyumsuz bir bag onu bozamaz (`client/apply.lua`, `validLayers`).
- **Seçim yeniden başlatmadan sonra da kalmalıysa server'da kalıcı kıl**: DisDev IPL resource key-value deposunu kullanır, değişen her interior için bir anahtar (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Oyuncuya özel görünüm** (bir ziyaretçi sahibin dekorunu görür): server'dan `Player(src).state:set('myres:view', value, true)` yaz ve `('player:%d'):format(GetPlayerServerId(PlayerId()))` bag filtresiyle dinle (`client/main.lua`).
- **Stili değiştirme isteğine client'a güvenme.** Bir oyuncu bunu tetikleyebiliyorsa (bir menü), bag'i yazmadan önce server'da doğrula, hız sınırla ve sahipliği kontrol et.

## 3. "Oyuncu içeride" durumunu ucuza algıla

`Wait(0)` döngüsüne ihtiyacın yok ve hızlı bir döngüye nadiren ihtiyaç duyarsın.

**Seçenek A: yavaş bir tick'te yokla**, ilgilendiğin handle'ı karşılaştırarak:

```lua
-- 500 ms is enough to know "inside / outside"; what you do at 60 fps is a separate decision
CreateThread(function()
    local last = 0
    while true do
        local current = GetInteriorFromEntity(PlayerPedId())   -- 0 outside
        if current ~= last then
            last = current
            TriggerEvent('myres:interiorChanged', current)
        end
        Wait(500)
    end
end)
```

Bu, çoğu server'ın çalıştırdığı yükleyicinin kalıbıdır (`lib/observers/interiorIdObserver.lua`, 500 ms) ve DisDev IPL'in `Apply.whileInside` kalıbıdır (her 500 ms'de kontrol, karede çizim yalnızca içerideyken).

**Seçenek B: önce mesafeyle kapıla** (çok interior'un olduğunda en iyisi). DisDev IPL her interior'u 256 m'lik bir ızgaraya koyar, oyuncunun çevresindeki 9 hücrede interior yoksa 1500 ms uyur ve yalnızca oyuncuya yakın bir interior hâlâ yükleniyorsa 250 ms'ye uyanır (`client/watcher.lua`). Boştayken maliyet, her 1,5 sn'de bir konum okuması ve dokuz hücre aramasıdır.

**İçeride kare başına iş gerekiyorsa** (çizim, culling), yalnızca içerideyken çalıştır ve thread'in dışarıda uyumasına izin ver:

```lua
local function whileInside(interior, state, frame)
    local inside, nextCheck = false, 0
    while not state.stop do
        local now = GetGameTimer()
        if now >= nextCheck then
            inside = GetInteriorFromEntity(PlayerPedId()) == interior
            nextCheck = now + 500
        end
        if inside then frame(); Wait(0) else Wait(500) end
    end
end
```

Bu thread'i oyuncu yaklaştığında oluştur, ayrıldığında `state.stop = true` yap.

## 4. Bir interior'a güvenle ışınlan

Henüz stream edilmemiş bir interior'a ışınlanmak oyuncuyu zeminin içinden geçirir veya boşluğa düşürür. DisDev IPL'in debug ışınlanmasının yaptığı (`client/debug.lua`, `Debug.teleport`):

```lua
local function teleportIn(p)               -- p = vector4 (x, y, z, heading)
    local ped = PlayerPedId()
    DoScreenFadeOut(250)
    local t = GetGameTimer() + 1000
    while not IsScreenFadedOut() and GetGameTimer() < t do Wait(0) end   -- bounded wait

    RequestCollisionAtCoord(p.x, p.y, p.z)
    SetEntityCoordsNoOffset(ped, p.x, p.y, p.z, false, false, false)
    SetEntityHeading(ped, p.w)

    t = GetGameTimer() + 5000
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < t do
        RequestCollisionAtCoord(p.x, p.y, p.z)    -- ask again while waiting
        Wait(50)
    end
    DoScreenFadeIn(250)
end
```

Native'ler: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Onu sağlam yapan kurallar:

- **Işınlanmadan önce IPL'i iste**, böylece interior'un stream olma şansı olur (tarif 1).
- **Her beklemenin bir zaman aşımı vardır** (geçiş için 1 sn, collision için 5 sn). Sonsuza dek bekleyen bir ışınlanma oyuncuyu kilitler.
- **Beklerken collision istemeye devam et** (döngü içindeki `RequestCollisionAtCoord` çağrısı).
- Karart ve aç: ani belirmeyi ve interior'un "oturmasını" gizler.
- Entity set'li bir interior için bunları varıştan **sonra**, `IsInteriorReady(interior)` olduğunda uygula (sayfa 3), öncesinde değil.

> **Henüz doğrulanmadı:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`), DisDev IPL'in araştırmasında oyuncudan uzakta set uygulamadan önce bir interior'u bellekte tutmak için yararlı olarak listelenir (DisDev IPL araştırma notları, §5); ancak ne dokümanlar ne de kodumuz kesin davranışı gösterir. Bugün DisDev IPL'de kullanılmıyor.

## 5. Tabelalarda organizasyon ve kulüp adları (render target'lar, scaleform)

CEO ofisleri organizasyon adını bir duvar ekranında, biker clubhouse'ları kulüp adını bir karatahtada gösterir. Adlar entity set **değildir**: oyun, bir prop modeline bağlı **adlandırılmış bir render target**'a bir scaleform filmi çizer. DisDev IPL bunu oyun script'lerinin yaptığı gibi yapar (`client/signage.lua`, başlık: "am_mp_property_int").

Oyunla karşılaştırılarak doğrulanan tanımlar (`shared/catalogue.lua`):

| Tabela | Render target | Model | Scaleform filmi | Metot ve parametreler |
|---|---|---|---|---|
| CEO ofisi | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; büyük render target; çizim dikdörtgeni `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Motorcu kulüp binası | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; büyük render target; çizim dikdörtgeni `{0.0975, 0.105, 0.235, 0.35}` |

Ofis tabelasının `style` argümanı, ofis stili başına bir tam sayıdır: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Oyuncu bir tabela metni olan interior'a yaklaştığında, bir kez uygulanan sıra:

```lua
RegisterNamedRendertarget('prop_ex_office_text', false)           -- only if not already registered
LinkNamedRendertarget(GetHashKey('ex_prop_ex_office_text'))       -- only if not already linked
local renderId = GetNamedRendertargetRenderId('prop_ex_office_text')

local movie = RequestScaleformMovie('ORGANISATION_NAME')
while not HasScaleformMovieLoaded(movie) do Wait(50) end          -- add a timeout in real code

BeginScaleformMovieMethod(movie, 'SET_ORGANISATION_NAME')
ScaleformMovieMethodAddParamLiteralString('My Company')           -- the text
ScaleformMovieMethodAddParamInt(8)                                -- style: polished
ScaleformMovieMethodAddParamInt(0)
ScaleformMovieMethodAddParamInt(0)
EndScaleformMovieMethod()
SetScaleformMovieToUseLargeRt(movie, true)
```

Ve **her karede, yalnızca oyuncu içerideyken** (tarif 3'teki `whileInside`'ı kullan):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Ayrılırken: `SetScaleformMovieAsNoLongerNeeded(movie)` ve kaydettiysen `ReleaseNamedRendertarget('prop_ex_office_text')`.

DisDev IPL'in zor yoldan öğrendikleri:

- **Bir render target adı tüm oyunda yalnızca bir kez var olur.** İki ofis `prop_ex_office_text`'i paylaşır. Onu bir **kullanım sayacıyla** ayır, yalnızca son kullanıcı bıraktığında serbest bırak ve bunu durdurma anında **hemen** yap; sonradan uyanan bir thread'den asla: aksi halde sıradaki tabela (bir ofisten diğerine ışınlanma) az önce serbest bırakılmış bir target'a çizer (`client/signage.lua`, `Signage.claim` / `unclaim`; ayrıca stüdyo derslerinde kayıtlıdır, 13/12/2026).
- **Kaydetmeden önce kontrol et**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; yalnızca kaydettiğini serbest bırak (`owned`).
- **Filmi bir kez yükle, yalnızca içerideyken karede çiz.** DisDev IPL, oyuncu interior'un yarıçapı içindeyken yükler ve yalnızca `GetInteriorFromEntity` onun içeride olduğunu söylediğinde çizer (her 500 ms'de kontrol edilir). Tabela metni ayarlanmamışsa hiçbir şey çalışmaz.
- **Scaleform yüklemesine zaman aşımı koy** (5 sn) ve başarısız olursa bir kez logla.
- **Tabela metni düz metindir.** DisDev IPL, oyuncunun seçtiği bir ad biçimlendirme enjekte edemesin diye `~`, `<` ve `>` karakterlerini (oyun biçimlendirme kodları) reddeder (README).
- **Başka bir yükleyicinin** ofis tabelası sürümü, oyuncu yerdeyken `Wait(0)` ile döner (DisDev IPL araştırma notları, §2.6 madde 6). Bundan kaçın.

Kullanılan native'ler, hepsi native'lerde: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Henüz doğrulanmadı:** `SET_ORGANISATION_NAME`'in son iki tam sayı parametresinin ve `DrawScaleformMovie`'nin son parametresinin anlamı kaynaklarımızda belgelenmemiştir (DisDev IPL, oyunun yaptığı gibi `0, 0` ve `0` geçirir). Gece kulübü adları bir tabela değil, entity set'lerdir (DisDev IPL araştırma notları, §8).

## Sık yapılan hatalar

- **State bag'i client'tan yazmak** veya kimin istediğini kontrol etmeden bir net event'ten yazmak.
- **Değişiklik handler'ı içinde `GlobalState[key]` okumak** (hâlâ eski değeri tutar).
- **İlk okumayı unutmak**: değer ayarlandıktan sonra başlayan bir client varsayılan stili gösterir.
- **"Oyuncunun içeride olup olmadığını bilmek için" kalıcı bir `Wait(0)` thread'i.** Her 500 ms'de yokla ve kare başına işi yalnızca içeride çalıştır.
- **Önce ışınlanıp sonra collision istemek** veya collision'ı zaman aşımı olmadan beklemek.
- **Bir render target'ı iki kez kaydetmek** veya başka bir tabelanın hâlâ kullandığını serbest bırakmak.
- **`SetTextRenderId`'yi varsayılan target'a geri vermemek**: diğer tüm çizim çağrıları tabelaya gider.
- **Bir scaleform filmini bir kez yerine her karede yüklemek.**

## Kaynaklar

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), native'ler `kvp`
- native'ler `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (yukarıda adı geçen dosyalar)
- DisDev IPL kaynağı: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, yalnızca okundu): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
