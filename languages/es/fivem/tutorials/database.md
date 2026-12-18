---
title: "Preparar la base de datos"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 3
permalink: "/es/fivem/tutorials/database.html"
description: "La mayoría de los frameworks y scripts guardan jugadores, dinero y objetos en una base de datos compatible con MySQL, a la que se accede mediante el recurso…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Preparar la base de datos

La mayoría de los frameworks y scripts guardan jugadores, dinero y objetos en una base de datos compatible con MySQL, a la que se accede mediante el recurso **oxmysql**. MariaDB es la opción habitual.

## Qué necesitas

- Un servidor en marcha ([Windows](install-windows.md) o [Linux](install-linux.md)).
- En Windows, [HeidiSQL](https://www.heidisql.com/) para ver los datos (el instalador de MariaDB también puede instalarlo).

{: .note }
**Nota:** Qbox pide MariaDB (10.9 o posterior en el momento de escribir esto); MySQL y XAMPP no se admiten allí. oxmysql también recomienda MariaDB: muchos recursos se escribieron para MySQL 5.7 y pueden fallar en MySQL 8.

## 1. Instala MariaDB

**Windows**

1. Descarga el instalador de MariaDB (`.msi`, una versión LTS actual) desde [mariadb.org](https://mariadb.org/download/).
2. Ejecútalo, deja los valores por defecto y pon una contraseña segura al usuario `root` cuando te la pida.
3. Deja marcada la opción *Install as service* para que la base de datos arranque con Windows. El puerto por defecto es **3306**.

**Debian / Ubuntu**

```bash
sudo apt update && sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
sudo mariadb-secure-installation
```

Responde a las preguntas: pon una contraseña de root (o mantén la autenticación por socket), elimina los usuarios anónimos, no permitas el acceso remoto de root y elimina la base de datos de prueba.

## 2. Crea la base de datos y su usuario

Dale al servidor su propio usuario, que solo pueda acceder a su propia base de datos. Abre una consola SQL (`sudo mariadb` en Linux, o la pestaña de consultas de HeidiSQL con la sesión de `root`) y ejecuta:

```sql
CREATE DATABASE fivem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fivem'@'localhost' IDENTIFIED BY 'change-this-password';
GRANT ALL PRIVILEGES ON fivem.* TO 'fivem'@'localhost';
FLUSH PRIVILEGES;
```

{: .tip }
**Consejo:** ESX lista `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE` y `ALTER` como los permisos que necesita. Conceder todo solo sobre `fivem.*` es más sencillo y sigue manteniendo al usuario lejos de las demás bases de datos.

Con HeidiSQL, en cambio: clic derecho en la sesión → *Create new* → *Database*; después *Tools* → *User manager* → *Add*, pon un nombre y una contraseña, *Add object* → tu base de datos, marca los permisos y *Save*.

## 3. Conecta oxmysql

1. Pon `oxmysql` en tus recursos (las recetas de txAdmin ya lo incluyen).
2. En `server.cfg`, define la cadena de conexión **antes** de cualquier recurso que use la base de datos, y arranca oxmysql primero:

```cfg
set mysql_connection_string "mysql://fivem:change-this-password@localhost:3306/fivem?charset=utf8mb4"
ensure oxmysql
```

La otra forma aceptada:

```cfg
set mysql_connection_string "user=fivem;password=change-this-password;host=localhost;port=3306;database=fivem"
```

{: .warning }
**Atención:** Usa siempre `set`, nunca `setr` ni `sets`: enviarían tu contraseña a todos los jugadores o la publicarían. Evita `; , / ? : @ & = + $ #` en la contraseña, o usa la segunda forma si no te queda otra.

Ayudas opcionales:

```cfg
set mysql_slow_query_warning 150    # warn about slow queries
set mysql_debug true                # print every query (development only)
```

## 4. Importa el SQL de un recurso

Muchos recursos incluyen un archivo `.sql`. En HeidiSQL: selecciona la base de datos `fivem`, *File* → *Run SQL file*. En Linux:

```bash
mariadb -u fivem -p fivem < /path/to/resource/install.sql
```

## Resolución de problemas

| Problema | Solución |
|---|---|
| `ECONNREFUSED 127.0.0.1:3306` | MariaDB no está en marcha, o escucha en otro puerto. Arranca el servicio y comprueba el puerto. |
| `Access denied for user` | Usuario o contraseña incorrectos, o el usuario se creó para otro host. Vuelve a crearlo para `localhost`. |
| `Unknown database` | El nombre de la cadena de conexión no coincide con la base de datos. |
| Errores con caracteres especiales en los nombres | La base de datos no es `utf8mb4`: vuelve a crearla con la línea de arriba. |
| `Table ... doesn't exist` | No se importó el SQL del framework o del recurso. |

## Siguientes pasos

- [Instalar un framework](framework.md).

<small>Fuentes: [oxmysql documentation](https://overextended.dev/oxmysql), [MariaDB downloads](https://mariadb.org/download/), [MariaDB: CREATE USER and GRANT](https://mariadb.com/kb/en/grant/), [HeidiSQL](https://www.heidisql.com/), [ESX: installation (database)](https://documentation.esx-framework.org/legacy/installation), [Qbox: installation](https://docs.qbox.re/installation). Consultado el 2026-12-13.</small>
