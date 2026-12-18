---
title: "Alapvető biztonság"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 12
permalink: "/hu/fivem/tutorials/security.html"
description: "Néhány beállítás és szokás megállítja az új FiveM szerverek elleni támadások többségét. Csináld meg őket, mielőtt megnyitod a szervert a nyilvánosság előtt."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Alapvető biztonság

Néhány beállítás és szokás megállítja az új FiveM szerverek elleni támadások többségét. Csináld meg őket, mielőtt megnyitod a szervert a nyilvánosság előtt.

## 1. A titkok maradjanak titkok

- A **licenckulcsod**, az adatbázisjelszavad és minden API-kulcs egy külön fájlba kerüljön, amelyet sosem osztasz meg, például `secrets.cfg`, amelyet a `server.cfg` tölt be:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- A privát értékekhez `set`-et használj. A `setr` minden kliensnek elküldi az értéket, a `sets` pedig közzéteszi a szerverlistában.

## 2. A távoli konzol kikapcsolva

Az RCON (távoli konzol UDP-n) ki van kapcsolva, amíg az `rcon_password` nincs beállítva. Helyette a szervert a txAdminból kezeld.

{: .warning }
**Figyelem:** Ha tényleg szükséged van az RCON-ra, használj hosszú, véletlenszerű jelszót, és soha ne használd újra. Aki megszerzi, az irányítja a szervert.

## 3. A Script Hook elutasítása

```cfg
sv_scriptHookAllowed 0
```

A `0` (false) az alapértelmezés: tartsd meg. A Script Hook V engedélyezése lehetővé teszi, hogy a játékosok helyi mod menüket futtassanak a szervereden.

## 4. Steam azonosítók (opcionális)

A `steam_webApiKey` már nem működik (2026-11-04 óta). Ha a szabályaid vagy a scriptjeid `steam:` azonosítókra támaszkodnak, inkább kérj összekötött Steam-fiókot:

```cfg
set sv_enforceSteamAuth true
```

Egyébként a `license:` vagy a `fivem:` azonosítókat részesítsd előnyben, amelyek minden játékosnak megvannak.

## 5. Jogosultságok ACE-vel

A FiveM beépített hozzáférés-vezérlése jogokat (**ACE-ket**) ad **principaloknak** (csoportoknak vagy játékosoknak). Az admin jogokat azonosítóknak add, soha nem neveknek:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tipp:** A frameworkök a saját csoportjaikat az ACE-hez rendelik (`group.admin`, `qbcore.god`…): kövesd a frameworköd útmutatóját. A txAdminnak saját admin fiókjai és jogosultságai vannak, amelyek függetlenek a játékbeli ACE-től.

## 6. A játékosok IP-címének elrejtése

```cfg
set sv_endpointPrivacy true
```

A játékosok IP-címei ekkor el vannak rejtve a nyilvános szerverjelentések elől.

## 7. Soha ne futtass kiszivárgott scripteket

A kiszivárgott, „nulled” vagy crackelt resource-ok a **backdoorok** elhelyezésének gyakori módja: rejtett kód, amely adminjogot ad egy idegennek, parancsokat futtat, ellopja az adatbázisodat vagy a licenckulcsodat, vagy egy távoli szervert hív. Emellett sértik a Cfx feltételeit és a szerző jogait.

- Resource-okat csak a szerzőjüktől tölts le (GitHub release-ek, a szerző boltja, a Cfx Portal az escrow-olt asseteknél).
- Mielőtt ismeretlen forrásból telepítesz egy ingyenes scriptet, keresd benne a `PerformHttpRequest`, `load(`, `assert(load` kifejezéseket, a hosszú kódolt stringeket és az obfuszkált kódot.
- Az Asset Escrow-val védett fizetős resource-ok a Cfx-fiókodhoz érkeznek: sosem kell „ingyenes másolat”.

## 8. Szerveroldali ellenőrzések a saját scriptjeidben

A kliens módosítható: soha ne bízz abban, amit küld. A szervernek minden olyan eseménynél, amely pénzt vagy tárgyakat ad, ellenőriznie kell a jogosultságokat, a távolságokat, az összegeket és a cooldownokat. Kapcsold be a `setr sv_stateBagStrictMode true` beállítást, ha a resource-aid csak a szerverről írnak state bageket (lásd [State bagek](../basics/state-bags.md)).

## Ellenőrzőlista

| Tétel | Kész, ha |
|---|---|
| Licenckulcs és jelszavak | a `secrets.cfg`-ben vannak, nincsenek megosztva |
| RCON | az `rcon_password` nincs beállítva |
| Script Hook | `sv_scriptHookAllowed 0` |
| Adminok | ACE az azonosítókon, txAdmin fiókok erős jelszóval |
| A txAdmin 40120-as portja | zárva az internet felé, vagy az IP-dre korlátozva |
| Resource-ok | csak a szerzőiktől, naprakészen tartva ([A szerver frissítése](update.md)) |

<small>Források: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Megtekintve: 2026-12-13.</small>
