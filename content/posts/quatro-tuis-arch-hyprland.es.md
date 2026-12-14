---
title: "Cuatro TUIs para Arch y Hyprland: paquetes, servicios, atajos y snapshots"
date: "2026-12-14"
leitura: 7
tags: [go, terminal, linux, arch, herramientas]
summary: "Cuatro programas pequeños en Go para tareas que ya hacía en la terminal: ver un paquete, mirar un servicio, recordar un atajo y tocar un snapshot."
---

Pasé el día de hoy escribiendo cuatro programas. Todos hacen lo mismo en áreas
distintas: toman una tarea que ya hacía en la terminal, con un comando
memorizado, y la vuelven una lista navegable.

Son **packages**, **services**, **keybinds** y **snapshots**. Este post es sobre
los cuatro.

## Lo que los cuatro comparten

Antes de las diferencias, el diseño es el mismo:

- **Go con Bubble Tea, Lip Gloss y Bubbles.** Un solo binario, abre en
  milisegundos.
- **Solo 16 colores ANSI.** El programa no tiene tema propio: hereda el de la
  terminal. Tokyo Night, Catppuccin, Gruvbox, Nord, Pywal, lo que esté en uso.
- **La misma gramática de teclas.** `j`/`k` y flechas para andar, `g`/`G` para
  arriba y abajo, `/` para filtrar, `R` para recargar, `Esc` para limpiar, `q`
  para salir.
- **Diálogo de confirmación** en toda acción que cambia el sistema, con `y`/`n`.
- **Acción de sistema con `pkexec` o `sudo`.** La terminal se libera para la
  contraseña y vuelve enseguida.
- **Una regla de Hyprland lista** y un módulo de Waybar en el README.

Si aprendiste uno, aprendiste los cuatro.

## packages

`packages` lista lo que está instalado con `pacman` y muestra los metadatos
completos del paquete seleccionado.

- `a` muestra todos, `e` los explícitos (`-Qe`), `o` los huérfanos (`-Qdt`) y `m`
  los extranjeros, es decir los del AUR (`-Qm`).
- `d` quita el paquete seleccionado.
- `c` quita los huérfanos y limpia la caché con `paccache`.
- `u` revisa actualizaciones, usando `checkupdates` de pacman-contrib.

Era la tarea que más hacía a mano: `pacman -Qdt` para encontrar huérfano,
`paccache -r` para limpiar, `pacman -Qi` para recordar de dónde vino el paquete.

## services

`services` lista units de sistema y de usuario de `systemd` y muestra el journal
de la unit seleccionada dentro del programa.

Las units que fallaron aparecen arriba, en rojo. Las de usuario llevan `@` antes
del nombre.

- `s`, `x` y `r` hacen start, stop y restart.
- `e` enciende o apaga el inicio en el boot.
- `J`/`K` ruedan el journal.

El caso de uso es simple: algo dejó de funcionar, y quiero ver el log sin abrir
otra terminal y escribir `journalctl -u` otra vez.

## keybinds

`keybinds` lee los atajos activos de Hyprland con `hyprctl binds -j`, los cruza
con los comentarios de `~/.config/hypr/hyprland.conf` y muestra una tabla
buscable.

`Enter` ejecuta el atajo seleccionado con `hyprctl dispatch`.

Sirve para lo que todo el que usa Hyprland conoce: recordar qué combinación abre
qué, sin abrir el archivo de configuración y buscar.

Tiene un límite honesto: Hyprland 0.5x reporta algunos binds como callbacks con
argumento de índice. Aparecen en la tabla, pero `Enter` muestra un aviso en vez de
despachar. Prefiero avisar a fingir que funcionó.

## snapshots

`snapshots` es para Btrfs. Detecta `snapper` o `timeshift`, lista los snapshots
y deja crear, borrar y ver las instrucciones de rollback.

- `n` crea un snapshot, pidiendo la descripción.
- `d` borra el seleccionado.
- `i` muestra las instrucciones seguras de rollback.

Si no hay ni `snapper` ni `timeshift`, la pantalla explica qué instalar, en vez
de mostrar una lista vacía.

## Por qué TUI y no ventana

Porque la tarea ya vive en la terminal. Una app gráfica para ver el log de una
unit sería otra ventana que manejar, otro tema que combinar, otra actualización.

La TUI hereda el tema de la terminal y abre con una tecla en Hyprland:

```ini
bind = SUPER SHIFT, P, exec, foot -a packages -e packages
```

Y Waybar gana un módulo que abre el programa con un clic.

El costo es que la curva de aprendizaje es de teclado. La ganancia es que el
programa abre en milisegundos y no pide nada más que una terminal.

## Cómo instalar

Los cuatro repositorios todavía son privados, así que el comando usa el GitHub
CLI autenticado:

```sh
gh api repos/floatingskies/packages/contents/install.sh \
  -H "Accept: application/vnd.github.raw" | sh
```

El script baja, compila con Go 1.24.2 o más nuevo e instala en `~/.local/bin`.
También se puede compilar:

```sh
make build
make install PREFIX=$HOME/.local
```

Dependencias: `pacman` en packages, `systemctl` y `journalctl` en services,
`hyprctl` en keybinds, y `snapper` o `timeshift` en snapshots.

Cuando los repositorios sean públicos, el `curl` directo de `install.sh` también
funciona.

## Lo que aprendí con el cuarto

**Copiar la estructura es la parte fácil.** Los cuatro nacieron del mismo
esqueleto: lista, detalle, filtro, acción, confirmación. El trabajo de verdad fue
entender el comando de cada área y cuándo pedir contraseña.

**El tema de la terminal es el diseño.** Con 16 colores y sin fuente propia, el
programa queda igual en cualquier setup. Eso vale más que un visual exclusivo.

**Herramienta pequeña termina.** Los cuatro quedaron listos el mismo día, con
README, atajos e integración. Es la ventaja del alcance pequeño.

**Límite en la pantalla, no en el README.** keybinds avisa cuando no puede
ejecutar. snapshots explica cuando falta dependencia. La persona no queda a
oscuras.
