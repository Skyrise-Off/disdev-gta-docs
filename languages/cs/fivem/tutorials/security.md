---
title: "Základní zabezpečení"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 12
permalink: "/cs/fivem/tutorials/security.html"
description: "Několik nastavení a zvyků zastaví většinu útoků na nový server FiveM. Udělej je dřív, než server otevřeš veřejnosti."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Základní zabezpečení

Několik nastavení a zvyků zastaví většinu útoků na nový server FiveM. Udělej je dřív, než server otevřeš veřejnosti.

## 1. Tajemství drž v tajnosti

- Svůj **licenční klíč**, heslo k databázi a případné klíče API dej do samostatného souboru, který nikdy nesdílíš, například `secrets.cfg`, načítaného ze `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Pro soukromé hodnoty používej `set`. `setr` pošle hodnotu každému klientovi a `sets` ji zveřejní v seznamu serverů.

## 2. Vzdálená konzole vypnutá

RCON (vzdálená konzole přes UDP) je vypnutý, dokud není nastaveno `rcon_password`. Server raději spravuj z txAdmin.

{: .warning }
**Pozor:** Pokud RCON opravdu potřebuješ, použij dlouhé náhodné heslo a nikdy ho nepoužívej jinde. Kdokoli s ním ovládá server.

## 3. Odmítni Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) je výchozí hodnota: ponech ji. Povolení Script Hook V umožní hráčům spouštět na tvém serveru lokální mod menu.

## 4. Identifikátory Steam (volitelné)

`steam_webApiKey` už nefunguje (od 2026-11-04). Pokud se tvá pravidla nebo skripty opírají o identifikátory `steam:`, vyžaduj místo toho propojený účet Steam:

```cfg
set sv_enforceSteamAuth true
```

Jinak dávej přednost identifikátorům `license:` nebo `fivem:`, které má každý hráč.

## 5. Oprávnění pomocí ACE

Vestavěná správa přístupu FiveM uděluje práva (**ACE**) **principalům** (skupinám nebo hráčům). Admin práva dávej identifikátorům, nikdy jménům:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tip:** Frameworky mapují své vlastní skupiny na ACE (`group.admin`, `qbcore.god`…): řiď se návodem svého frameworku. txAdmin má vlastní účty správců a oprávnění, oddělené od ACE ve hře.

## 6. Skryj IP hráčů

```cfg
set sv_endpointPrivacy true
```

IP adresy hráčů jsou pak skryty ve veřejných hlášeních o serveru.

## 7. Nikdy nespouštěj uniklé skripty

Uniklé, „nulled“ nebo crackované resourcy jsou častým způsobem, jak podstrčit **backdoory**: skrytý kód, který cizinci dává práva správce, spouští příkazy, krade tvou databázi nebo licenční klíč, nebo volá vzdálený server. Porušují také podmínky Cfx a práva autora.

- Resourcy stahuj jen od jejich autora (vydání na GitHubu, obchod autora, Cfx Portal pro assety pod escrow).
- Než nainstaluješ bezplatný skript z neznámého zdroje, prohledej ho na `PerformHttpRequest`, `load(`, `assert(load`, dlouhé zakódované řetězce a obfuskovaný kód.
- Placené resourcy chráněné Asset Escrow se doručují na tvůj účet Cfx: „bezplatnou kopii“ nikdy nepotřebuješ.

## 8. Kontroly na serveru ve vlastních skriptech

Klienta lze upravit: nikdy nevěř tomu, co posílá. Server musí u každého eventu, který dává peníze nebo předměty, kontrolovat oprávnění, vzdálenosti, částky a cooldowny. Zapni `setr sv_stateBagStrictMode true`, když tvé resourcy zapisují state bagy jen ze serveru (viz [State bagy](../basics/state-bags.md)).

## Kontrolní seznam

| Položka | Hotovo, když |
|---|---|
| Licenční klíč a hesla | v `secrets.cfg`, nesdíleno |
| RCON | `rcon_password` nenastaveno |
| Script Hook | `sv_scriptHookAllowed 0` |
| Správci | ACE na identifikátorech, účty txAdmin se silnými hesly |
| Port txAdmin 40120 | uzavřen do internetu nebo omezen na tvou IP |
| Resourcy | jen od autorů, udržované aktuální ([Aktualizace serveru](update.md)) |

<small>Zdroje: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Navštíveno 2026-12-13.</small>
