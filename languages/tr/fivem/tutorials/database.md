---
title: "Veritabanını hazırlama"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 3
permalink: "/tr/fivem/tutorials/database.html"
description: "Çoğu framework ve script; oyuncuları, parayı ve eşyaları oxmysql resource'u üzerinden erişilen MySQL uyumlu bir veri tabanında saklar. MariaDB olağan seçimdir."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Veritabanını hazırlama

Çoğu framework ve script; oyuncuları, parayı ve eşyaları **oxmysql** resource'u üzerinden erişilen MySQL uyumlu bir veri tabanında saklar. MariaDB olağan seçimdir.

## Neye ihtiyacın var

- Çalışan bir server ([Windows](install-windows.md) veya [Linux](install-linux.md)).
- Windows'ta verilere bakmak için [HeidiSQL](https://www.heidisql.com/) (MariaDB yükleyicisi onu da kurabilir).

{: .note }
**Not:** Qbox, MariaDB ister (yazı sırasında 10.9 veya üstü); orada MySQL ve XAMPP desteklenmez. oxmysql de MariaDB'yi önerir: birçok resource MySQL 5.7 için yazılmıştır ve MySQL 8'de başarısız olabilir.

## 1. MariaDB kur

**Windows**

1. MariaDB yükleyicisini (`.msi`, güncel bir LTS sürümü) [mariadb.org](https://mariadb.org/download/) adresinden indir.
2. Çalıştır, varsayılanları koru ve istendiğinde `root` kullanıcısı için güçlü bir parola belirle.
3. Veri tabanının Windows ile başlaması için *Install as service* işaretli kalsın. Varsayılan port **3306**'dır.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Sorulara cevap ver: bir root parolası belirle (veya socket kimlik doğrulamasını koru), anonim kullanıcıları kaldır, uzaktan root girişine izin verme, test veri tabanını kaldır.

## 2. Veri tabanını ve kullanıcısını oluştur

Server'a yalnızca kendi veri tabanına erişebilen kendi kullanıcısını ver. Bir SQL konsolu aç (Linux'ta `sudo mariadb` veya `root` olarak giriş yapmış HeidiSQL'in sorgu sekmesi) ve çalıştır:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**İpucu:** ESX, ihtiyaç duyduğu haklar olarak `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` ve `ALTER`'ı listeler. Yalnızca `fivem.*` üzerinde her şeyi vermek daha basittir ve kullanıcıyı yine diğer veri tabanlarından uzak tutar.

Bunun yerine HeidiSQL ile: oturuma sağ tıkla → *Create new* → *Database*; sonra *Tools* → *User manager* → *Add*, bir ad ve parola ver, *Add object* → veri tabanın, hakları işaretle, *Save*.

## 3. oxmysql'i bağla

1. `oxmysql`'i resource'larına koy (txAdmin recipe'leri onu zaten içerir).
2. `server.cfg` içinde bağlantı dizesini veri tabanını kullanan **herhangi bir resource'tan önce** ayarla, sonra önce oxmysql'i başlat:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

Kabul edilen diğer biçim:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Dikkat:** Her zaman `set` kullan, asla `setr` veya `sets`: onlar parolanı her oyuncuya gönderir veya yayımlar. Parolada `; , / ? : @ & = + $ #` karakterlerinden kaçın ya da mecbursan ikinci biçimi kullan.

İsteğe bağlı yardımcılar:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Bir resource'un SQL'ini içe aktar

Birçok resource bir `.sql` dosyası gönderir. HeidiSQL'de: `fivem` veri tabanını seç, *File* → *Run SQL file*. Linux'ta:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB çalışmıyor veya başka bir portu dinliyor. Servisi başlat, portu kontrol et. |
| `Access denied for user` | Yanlış kullanıcı veya parola ya da kullanıcı başka bir host için oluşturulmuş. `localhost` için yeniden oluştur. |
| `Unknown database` | Bağlantı dizesindeki ad veri tabanıyla eşleşmiyor. |
| Adlardaki özel karakterlerde hatalar | Veri tabanı `utf8mb4` değil: yukarıdaki satırla yeniden oluştur. |
| `Table ... doesn't exist` | Framework'ün veya resource'un SQL'i içe aktarılmadı. |

## Sonraki adımlar

- [Bir framework kur](framework.md).

<small>Kaynaklar: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Erişim tarihi: 2026-12-13.</small>
