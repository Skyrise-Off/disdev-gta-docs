---
title: "Securitate de bază"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 12
permalink: "/ro/fivem/tutorials/security.html"
description: "Câteva setări și obiceiuri opresc majoritatea atacurilor asupra unui server FiveM nou. Fă-le înainte să deschizi serverul publicului."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Securitate de bază

Câteva setări și obiceiuri opresc majoritatea atacurilor asupra unui server FiveM nou. Fă-le înainte să deschizi serverul publicului.

## 1. Ține secretele secrete

- **Cheia ta de licență**, parola bazei de date și orice chei API merg într-un fișier separat pe care nu îl împarți niciodată, de exemplu `secrets.cfg`, încărcat din `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Folosește `set` pentru valori private. `setr` trimite o valoare fiecărui client, iar `sets` o publică în lista de servere.

## 2. Consola de la distanță oprită

RCON (consola de la distanță prin UDP) este oprit atâta timp cât `rcon_password` nu este setat. Administrează serverul din txAdmin în schimb.

{: .warning }
**Atenție:** Dacă ai într-adevăr nevoie de RCON, folosește o parolă lungă și aleatorie și nu o refolosi niciodată. Oricine o are controlează serverul.

## 3. Refuză Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) este valoarea implicită: păstreaz-o. Permiterea Script Hook V lasă jucătorii să ruleze meniuri de mod locale pe serverul tău.

## 4. Identificatori Steam (opțional)

`steam_webApiKey` nu mai funcționează (din 2026-11-04). Dacă regulile sau scripturile tale se bazează pe identificatori `steam:`, cere în schimb un cont Steam legat:

```cfg
set sv_enforceSteamAuth true
```

Altfel, preferă identificatorii `license:` sau `fivem:`, pe care îi are fiecare jucător.

## 5. Permisiuni cu ACE

Controlul de acces integrat al FiveM dă drepturi (**ACE-uri**) **principalilor** (grupuri sau jucători). Dă drepturi de admin identificatorilor, niciodată numelor:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Sfat:** Framework-urile își mapează propriile grupuri pe ACE (`group.admin`, `qbcore.god`…): urmează ghidul framework-ului tău. txAdmin are propriile conturi de admin și permisiuni, separate de ACE din joc.

## 6. Ascunde IP-urile jucătorilor

```cfg
set sv_endpointPrivacy true
```

Adresele IP ale jucătorilor sunt atunci ascunse din rapoartele publice ale serverului.

## 7. Nu rula niciodată scripturi scurse

Resursele scurse, „nulled" sau crăpate sunt o cale frecventă de a planta **backdoor-uri**: cod ascuns care dă unui străin drepturi de admin, rulează comenzi, îți fură baza de date sau cheia de licență ori apelează un server de la distanță. Ele încalcă și termenii Cfx și drepturile autorului.

- Descarcă resursele doar de la autorul lor (release-uri GitHub, magazinul autorului, Cfx Portal pentru asset-uri sub escrow).
- Înainte să instalezi un script gratuit dintr-o sursă necunoscută, caută în el `PerformHttpRequest`, `load(`, `assert(load`, șiruri lungi codificate și cod obfuscat.
- Resursele plătite protejate cu Asset Escrow sunt livrate în contul tău Cfx: nu ai niciodată nevoie de o „copie gratuită".

## 8. Verificări pe server în propriile scripturi

Clientul poate fi modificat: nu te baza niciodată pe ce trimite. Serverul trebuie să verifice permisiuni, distanțe, sume și cooldown-uri pentru fiecare eveniment care dă bani sau obiecte. Activează `setr sv_stateBagStrictMode true` când resursele tale scriu state bags doar de pe server (vezi [State bags](../basics/state-bags.md)).

## Listă de verificare

| Element | Gata când |
|---|---|
| Cheia de licență și parolele | în `secrets.cfg`, neîmpărțite |
| RCON | `rcon_password` nesetat |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admini | ACE pe identificatori, conturi txAdmin cu parole puternice |
| Portul txAdmin 40120 | închis spre internet sau limitat la IP-ul tău |
| Resurse | doar de la autorii lor, ținute la zi ([Actualizează serverul](update.md)) |

<small>Surse: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultat la 2026-12-13.</small>
