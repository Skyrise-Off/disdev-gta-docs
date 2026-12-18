---
title: "Instalarea unui framework"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 4
permalink: "/ro/fivem/tutorials/framework.html"
description: "Un framework dă serverului tău personaje, joburi, bani și obiecte. Alege unul pe server: ESX Legacy, QBCore sau Qbox (comparate în Comparația…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalarea unui framework

Un framework dă serverului tău personaje, joburi, bani și obiecte. Alege **unul** pe server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) sau [Qbox](../frameworks/qbox.md) (comparate în [Comparația framework-urilor](../frameworks/comparison.md)). Cea mai rapidă și mai sigură cale este o rețetă txAdmin.

## Înainte să începi

- Un server cu txAdmin ([Windows](install-windows.md) sau [Linux](install-linux.md)).
- O bază de date MariaDB și un utilizator ([Configurează baza de date](database.md)).
- Cheia ta de licență de pe [Cfx Portal](https://portal.cfx.re/).

## 1. Cu o rețetă txAdmin (recomandat)

1. Pornește un profil de server nou în txAdmin (prima pornire sau *Settings* → *Master Actions* → reset, pe o instalare nouă).
2. Alege **Popular Recipes** și framework-ul: *ESX Legacy*, *QBCore Framework* sau *QBox Framework*.
3. Păstrează folderul de date sugerat și deschide **Recipe Deployer**.
4. Lipește cheia de licență. Deschide opțiunile bazei de date: host `localhost`, port `3306`, utilizatorul, parola și numele bazei tale de date.
5. Apasă **Run Recipe**. Rețeta descarcă resursele, importă SQL-ul și scrie `server.cfg`.
6. Citește `server.cfg` generat, păstrează o copie, apoi **Save & Run Server**.
7. Pe QBCore, lasă prima pornire să se termine: instalează o singură dată pachete Node (yarn).

{: .tip }
**Sfat:** O rețetă dă un set coerent de versiuni care pornesc în ordinea corectă. Reconstruirea aceluiași lucru de mână este sursa principală a întrebărilor „nu pornește".

## 2. De mână

Descarcă ultimele release-uri de pe GitHub (nu butonul verde *Code* când există un release), pune-le în `resources/`, importă fișierele SQL, apoi pornește-le în această ordine.

**ESX Legacy** (importă `es_extended.sql`, apoi SQL-ul fiecărui addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importă `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (sunt necesare OneSync și ox_lib și ox_inventory recente):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Atenție:** Framework-ul trebuie să pornească înaintea oricărei resurse care îl folosește, iar oxmysql înaintea framework-ului. O resursă pornită prea devreme eșuează cu erori precum `attempt to index a nil value (global 'ESX')`.

## 3. Resursele ox

Majoritatea scripturilor moderne se bazează pe resursele Overextended, indiferent de framework (detalii în [Resurse](../resources.md) și [Biblioteci](../libraries.md)):

| Resursă | Ce face | Notă |
|---|---|---|
| `ox_lib` | Bibliotecă comună de UI și utilitare (meniuri, notificări, callback-uri, zone) | Încarc-o într-un manifest cu `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Acces la baza de date | Pornește primul, are nevoie de `mysql_connection_string` |
| `ox_inventory` | Inventar cu sloturi, obiecte, magazine, stash-uri | Obiectele în `ox_inventory/data/items.lua`; pornește imediat după framework |
| `ox_target` | Țintire de interacțiune „third eye" | Pornește înaintea scripturilor care adaugă ținte |

## 4. Verifică

1. Urmărește consola în timpul pornirii: fiecare linie de resursă trebuie să se termine fără erori roșii.
2. Conectează-te, creează un personaj, deschide inventarul.
3. Dă-ți drepturi de admin cu ACE (vezi [Securitate de bază](security.md)).

## Depanare

| Problemă | Remediu |
|---|---|
| Rețeta eșuează la descărcare | Limită de rată GitHub sau problemă de rețea: rulează-o din nou puțin mai târziu. |
| `Table 'fivem.users' doesn't exist` (ESX) sau `players` (QBCore) | SQL-ul framework-ului nu a fost importat în baza de date corectă. |
| Qbox refuză să pornească | OneSync oprit, `inventory:framework` nesetat sau ox_lib/ox_inventory prea vechi. |
| Inventarul este gol sau lipsesc obiecte | ox_inventory a pornit înaintea framework-ului sau obiectul nu este definit în `items.lua`. |
| Ecran negru la crearea personajului | O resursă de skin sau multicharacter a altui framework este amestecată: folosește setul rețetei. |

## Pașii următori

- [Instalează o resursă](resource.md).

<small>Surse: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Consultat la 2026-12-13.</small>
