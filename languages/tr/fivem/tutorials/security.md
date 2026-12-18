---
title: "Temel güvenlik"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 12
permalink: "/tr/fivem/tutorials/security.html"
description: "Birkaç ayar ve alışkanlık, yeni bir FiveM server'ına yönelik saldırıların çoğunu durdurur. Server'ı herkese açmadan önce bunları yap."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Temel güvenlik

Birkaç ayar ve alışkanlık, yeni bir FiveM server'ına yönelik saldırıların çoğunu durdurur. Server'ı herkese açmadan önce bunları yap.

## 1. Sırları gizli tut

- **Lisans anahtarın**, veri tabanı parolan ve tüm API anahtarların, asla paylaşmadığın ayrı bir dosyaya gider; örneğin `server.cfg` içinden yüklenen `secrets.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Özel değerler için `set` kullan. `setr` bir değeri her client'a gönderir, `sets` ise server listesinde yayımlar.

## 2. Uzak konsol kapalı

RCON (UDP üzerinden uzak konsol), `rcon_password` ayarlanmadığı sürece kapalıdır. Bunun yerine server'ı txAdmin'den yönet.

{: .warning }
**Dikkat:** RCON'a gerçekten ihtiyacın varsa uzun, rastgele bir parola kullan ve asla yeniden kullanma. Ona sahip olan herkes server'ı kontrol eder.

## 3. Script Hook'u reddet

```cfg
sv_scriptHookAllowed 0
```

`0` (false) varsayılandır: koru. Script Hook V'ye izin vermek, oyuncuların server'ında yerel mod menüleri çalıştırmasına olanak tanır.

## 4. Steam tanımlayıcıları (isteğe bağlı)

`steam_webApiKey` artık çalışmıyor (2026-11-04'ten beri). Kuralların veya script'lerin `steam:` tanımlayıcılarına dayanıyorsa, bunun yerine bağlı bir Steam hesabı iste:

```cfg
set sv_enforceSteamAuth true
```

Aksi halde her oyuncunun sahip olduğu `license:` veya `fivem:` tanımlayıcılarını tercih et.

## 5. ACE ile izinler

FiveM'in yerleşik erişim kontrolü, **principal**'lara (gruplar veya oyuncular) haklar (**ACE**'ler) verir. Yönetici haklarını asla adlara değil, tanımlayıcılara ver:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**İpucu:** Framework'ler kendi gruplarını ACE'ye eşler (`group.admin`, `qbcore.god`…): framework'ünün rehberini izle. txAdmin'in oyun içi ACE'den ayrı, kendi yönetici hesapları ve izinleri vardır.

## 6. Oyuncu IP'lerini gizle

```cfg
set sv_endpointPrivacy true
```

Oyuncu IP adresleri bu durumda herkese açık server raporlarından gizlenir.

## 7. Sızdırılmış script'leri asla çalıştırma

Sızdırılmış, "nulled" veya kırılmış resource'lar, **backdoor** yerleştirmenin yaygın bir yoludur: bir yabancıya yönetici hakları veren, komut çalıştıran, veri tabanını veya lisans anahtarını çalan ya da uzak bir server'ı çağıran gizli kod. Ayrıca Cfx şartlarını ve yazarın haklarını ihlal ederler.

- Resource'ları yalnızca yazarından indir (GitHub release'leri, yazarın mağazası, escrow'lu asset'ler için Cfx Portal).
- Bilinmeyen bir kaynaktan ücretsiz bir script kurmadan önce `PerformHttpRequest`, `load(`, `assert(load`, uzun kodlanmış string'ler ve obfuscate edilmiş kod için içinde ara.
- Asset Escrow ile korunan ücretli resource'lar Cfx hesabına teslim edilir: hiçbir zaman bir "ücretsiz kopyaya" ihtiyacın yoktur.

## 8. Kendi script'lerinde server tarafı kontroller

Client değiştirilebilir: gönderdiği hiçbir şeye güvenme. Server, para veya eşya veren her event için izinleri, mesafeleri, miktarları ve bekleme sürelerini kontrol etmelidir. Resource'ların state bag'leri yalnızca server'dan yazıyorsa `setr sv_stateBagStrictMode true` ayarını aç (bkz. [State bag'ler](../basics/state-bags.md)).

## Kontrol listesi

| Madde | Şu durumda tamam |
|---|---|
| Lisans anahtarı ve parolalar | `secrets.cfg` içinde, paylaşılmamış |
| RCON | `rcon_password` ayarlanmamış |
| Script Hook | `sv_scriptHookAllowed 0` |
| Yöneticiler | Tanımlayıcılarda ACE, güçlü parolalı txAdmin hesapları |
| txAdmin portu 40120 | internete kapalı veya IP'nle sınırlı |
| Resource'lar | yalnızca yazarlarından, güncel tutulmuş ([Server'ı güncelle](update.md)) |

<small>Kaynaklar: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Erişim tarihi: 2026-12-13.</small>
