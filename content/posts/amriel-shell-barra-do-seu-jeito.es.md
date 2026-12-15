---
title: "Amriel shell 1.6: la barra a tu manera"
date: "2026-12-15"
leitura: 5
tags: [linux, design, proyectos]
summary: "Un estante de widgets con arrastrar y soltar, un menú de dos páginas, un chequeo de salud y widgets nuevos. El Amriel shell llegó a la 1.6.1."
---

El [Amriel shell](https://github.com/floatingskies/amriel-shell) empezó como un
ejercicio de estilo: tres referencias, un escritorio Niri con Noctalia y un
plugin en Luau que dibuja todo dentro del propio shell. En las últimas semanas
se volvió lo que uso todos los días, y la versión 1.6.1 trae cambios que vale
la pena contar.

## El estante de widgets

La barra ahora tiene tres zonas: **Start**, **Center** y **End**. Cada zona
guarda sus widgets, y el estante (`Mod+Alt+Space`) muestra una zona por vez en
pestañas, con la cuenta de cada una.

Lo mejor es arrastrar y soltar. Tomas el asa de una fila y la sueltas entre
otras dos filas para elegir la posición, o la sueltas en uno de los tres
botones de zona para mover el widget de una vez. Para quien prefiere teclado y
clic, las flechas siguen ahí y un botón cambia el widget de zona.

El botón **Add a widget** abre la lista de widgets que todavía no están en la
barra. Al hacer clic en una fila, el widget entra en la zona activa.
**Reset widgets** devuelve el diseño por defecto de Amriel, pero pide un
segundo clic: un error no borra tu barra. Todo se guarda al instante en
`bar.main.start`, `bar.main.center` y `bar.main.end`, y aparece en la barra sin
reiniciar nada.

## Un menú en dos páginas

El menú de `Mod+Space` se había vuelto una pared de botones. Ahora tiene dos
páginas pequeñas: **Quick actions** con el día a día (widgets, ajustes,
atajos, apps, captura y sesión) y **Controls** con los interruptores, las
acciones de ventana y el chequeo de salud. La lista completa de apps queda a
un clic, en "Browse all apps".

## Widgets nuevos

El estante también ganó compañía:

- **Focus timer**: un Pomodoro de 25/5 con barra de progreso. El tiempo
  sobrevive a una recarga del plugin y a un reinicio del shell, y avisa cuando
  un ciclo terminó con el shell cerrado.
- **Updates**: cuenta las actualizaciones pendientes, como el módulo de
  Omarchy. Clic para actualizar, botón derecho para revisar otra vez.
- **Net speed**: velocidad de bajada y subida con un gráfico pequeño.
- **Daily spark**: una línea amable que cambia cada día.
- **Media**: lee la pista actual de MPRIS (`playerctl` o `gdbus`), de MPD
  (`mpc`) y, si nada responde, de los controles de Noctalia. Muestra
  "No media" en lugar de desaparecer de la barra.

## Amriel Doctor

`amriel-doctor` es un chequeo de salud del shell. Prueba las configs de Niri y
Noctalia, los archivos del plugin y su estado, la capa de fondo del overview,
las herramientas de medios y los comandos del día a día. Imprime `ok`, `warn`
o `fail` en cada ítem y sale con error cuando el problema es serio. Se abre
desde el menú, desde los ajustes o con `/am doctor` en el launcher.

## Instalación y seguridad

El instalador de una línea vuelve a funcionar: apuntaba a la rama `main`, pero
el repositorio usa `master`. También existe el paquete de Arch y CachyOS, con
`makepkg -si` y `amriel-install`.

`amriel-blur` y `amriel-corners` cambian desenfoque y esquinas, y ahora
escriben primero en un archivo temporal. Ejecutan `niri validate` sobre el
archivo nuevo: si la prueba falla, la config vieja queda y el motivo aparece
en pantalla. Un preset roto ya no deja a Niri sin config válida.

## Lo que más me gusta

El panel de atajos. Lee `niri/config.kdl` y traduce cada bind a palabras
comunes, con las teclas en fichas. Pasar de `Mod+Shift+V` a "Float or tile the
window" ahorra una consulta al archivo por día.

El Amriel shell sigue siendo un proyecto pequeño: dotfiles, un plugin y unos
scripts. Es a propósito. Si quieres probarlo, el repositorio está en
[github.com/floatingskies/amriel-shell](https://github.com/floatingskies/amriel-shell)
y el instalador se encarga del resto.
