---
title: "Proyectos nuevos y lo que he estado haciendo"
date: "2026-12-14"
leitura: 5
tags: [personal, proyectos, lua, linux]
summary: "Un shell para Niri, un tercer framework en Lua, un Float Suite más firme y un Mangoamp más grande."
---

Desde el último balance no paré. Terminé cosas que estaban a medias, empecé dos
nuevas y pasé mucho tiempo arreglando lo que ya existía.

## Amriel shell

El [Amriel shell](https://github.com/floatingskies/amriel-shell) son dotfiles
para un escritorio Niri con Noctalia. Lo que más me gustó fue el plugin en
Luau: dibuja el menú, el panel de ajustes y la lista de atajos dentro de
Noctalia, sin una app GTK extra. Tiene tema claro y oscuro, paleta, dock en
cuatro posiciones, desenfoque, esquinas y teclado BR-ABNT2.

## Lua on Moonstone

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) tiene un
tercer miembro: [Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone).
Es un script Lua 5.4 sin dependencias. Lee `config/routes.toml`, entiende
Markdown y front matter, renderiza plantillas con herencia y bloques, resuelve
`base_url` y genera sitemap, feed, `404.html` y los comandos `init`, `generate`,
`serve` y `build`.

Ahora cada framework tiene su repositorio:
[rust-on-rush](https://github.com/floatingskies/rust-on-rush),
[python-on-trails](https://github.com/floatingskies/python-on-trails) y
[lua-on-moonstone](https://github.com/floatingskies/lua-on-moonstone).

## Float Suite y Mangoamp

El [Float Suite](https://github.com/floatingskies/float-suite) llegó a la
5.4.1 con MangoLoops, perfiles de espacio de trabajo y una revisión de errores:
texto de "tres herramientas" donde había cinco, una llave de CSS de más,
versiones viejas en las tarjetas y un lockfile desactualizado.

El [Mangoamp](https://github.com/floatingskies/mangoamp) pasó de 14 a 44
estaciones, tiene playlist, siete temas y paleta tomada del fondo de pantalla.

Los repositorios están todos en
[GitHub](https://github.com/floatingskies).
