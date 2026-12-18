---
title: "Grundläggande säkerhet"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 12
permalink: "/sv/fivem/tutorials/security.html"
description: "Några få inställningar och vanor stoppar de flesta attacker mot en ny FiveM-server. Gör dem innan du öppnar servern för allmänheten."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Grundläggande säkerhet

Några få inställningar och vanor stoppar de flesta attacker mot en ny FiveM-server. Gör dem innan du öppnar servern för allmänheten.

## 1. Håll hemligheterna hemliga

- Din **licensnyckel**, databaslösenordet och eventuella API-nycklar läggs i en separat fil som du aldrig delar, till exempel `secrets.cfg`, som läses in från `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Använd `set` för privata värden. `setr` skickar ett värde till varje klient och `sets` publicerar det i serverlistan.

## 2. Stäng av fjärrkonsolen

RCON (fjärrkonsol över UDP) är avstängd så länge `rcon_password` inte är satt. Sköt servern från txAdmin i stället.

{: .warning }
**Varning:** Om du verkligen behöver RCON, använd ett långt slumpmässigt lösenord och återanvänd det aldrig. Den som har det styr servern.

## 3. Neka Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) är standard: behåll det. Om du tillåter Script Hook V kan spelare köra lokala modmenyer på din server.

## 4. Steam-identifierare (valfritt)

`steam_webApiKey` fungerar inte längre (sedan 2026-11-04). Om dina regler eller skript bygger på `steam:`-identifierare, kräv i stället ett länkat Steam-konto:

```cfg
set sv_enforceSteamAuth true
```

Annars är det bättre att använda identifierarna `license:` eller `fivem:`, som varje spelare har.

## 5. Behörigheter med ACE

FiveMs inbyggda åtkomstkontroll ger rättigheter (**ACE:er**) till **principals** (grupper eller spelare). Ge adminrättigheter till identifierare, aldrig till namn:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tips:** Ramverk kopplar sina egna grupper till ACE (`group.admin`, `qbcore.god`…): följ ditt frameworks guide. txAdmin har egna adminkonton och behörigheter, separata från ACE i spelet.

## 6. Dölj spelarnas IP-adresser

```cfg
set sv_endpointPrivacy true
```

Spelarnas IP-adresser döljs då i offentliga serverrapporter.

## 7. Kör aldrig läckta skript

Läckta, "nulled" eller crackade resources är ett vanligt sätt att plantera **backdoors**: dold kod som ger en främling adminrättigheter, kör kommandon, stjäl din databas eller din licensnyckel, eller anropar en fjärrserver. De bryter också mot Cfx villkor och författarens rättigheter.

- Ladda bara ner resources från deras författare (GitHub-releaser, författarens butik, Cfx Portal för escrow-skyddade assets).
- Innan du installerar ett gratis skript från en okänd källa, sök i det efter `PerformHttpRequest`, `load(`, `assert(load`, långa kodade strängar och obfuskerad kod.
- Betalresources som skyddas med Asset Escrow levereras till ditt Cfx-konto: du behöver aldrig en "gratis kopia".

## 8. Kontroller på serversidan i dina egna skript

Klienten kan modifieras: lita aldrig på det den skickar. Servern måste kontrollera behörigheter, avstånd, belopp och cooldowns för varje event som ger pengar eller föremål. Slå på `setr sv_stateBagStrictMode true` när dina resources bara skriver state bags från servern (se [State bags](../basics/state-bags.md)).

## Checklista

| Punkt | Klart när |
|---|---|
| Licensnyckel och lösenord | ligger i `secrets.cfg`, delas inte |
| RCON | `rcon_password` är inte satt |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE på identifierare, txAdmin-konton med starka lösenord |
| txAdmin-port 40120 | stängd mot internet eller begränsad till din IP |
| Resurser | bara från sina författare, hålls uppdaterade ([Uppdatera servern](update.md)) |

<small>Källor: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Hämtad 2026-12-13.</small>
