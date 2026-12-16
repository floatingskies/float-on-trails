---
title: "Linux Mint 27: volver a casa"
date: "2026-12-15"
leitura: 9
tags: [linux, mint, temas, wayland, personal]
summary: "Pasé un año y medio peleando con Mint 22. Mint 27, todavía en beta, me devolvió una computadora que me gusta usar: tradicional, moderna, con Wayland y cuatro temas nuevos."
---

Dejé CachyOS. El sistema ahora es **Linux Mint 27 "Adrien"**, todavía en beta.
Esta vez el cambio no fue curiosidad: pasé un año y medio con Mint 22 dándome
dolores de cabeza, y Cinnamon 6.8 por fin resolvió lo que me faltaba.

## Un año y medio con Mint 22

No era un solo problema. Eran muchos pequeños, del tipo que aparece cada
semana. Una actualización que rompía algo, un escritorio que se trababa,
detalles que yo arreglaba y volvían dos días después. Me gustaba Mint, pero ya
estaba cansado de parchearlo.

Eso me llevó a probar otras cosas. CachyOS era rápido y moderno, y Niri me
enseñó mucho sobre cómo quiero usar la computadora. Pero yo quería un
escritorio que no tuviera que montar todos los días. Quería llegar a casa y
encontrar todo en su lugar.

## Qué es Mint 27

Linux Mint 27 está en beta desde fines de noviembre, sobre Ubuntu 26.04 LTS y
kernel 7.0. El foco es Cinnamon 6.8, con versiones en Xfce y MATE también. Es
una versión de soporte largo, hasta 2031, y la estable está marcada para cerca
de la Navidad.

Beta es beta. El propio equipo de Mint pide probarla en una máquina aparte o
en una máquina virtual, y conozco el riesgo. Pero lo que ya funciona es
suficiente para quedarme.

## Escritorio tradicional, moderno y con Wayland

Mint siempre fue el lugar del escritorio tradicional: panel abajo, menú de
aplicaciones, lista de ventanas, iconos en el escritorio. Nada de reinventar
cómo se usa la computadora.

En Cinnamon 6.8 la **sesión Wayland dejó de ser experimental**. Aceleración
3D, escala fraccionada en pantallas HiDPI, diseños de teclado, métodos de
entrada (IBus y Fcitx5) y gestos táctiles uno a uno, que siguen el dedo.
Ganó pantalla de bloqueo y salvapantallas nuevos, y fondo distinto por monitor.
X11 sigue siendo la sesión por defecto, y es una elección honesta: quien
necesita estabilidad se queda en X11, quien quiere el futuro elige Wayland en
el inicio de sesión.

Es la combinación que buscaba: un escritorio que entiendo entero, con una
imagen hecha para la gente y Wayland sin drama. Y sobre todo, una computadora
que vuelve a sentirse nueva. Está rápida, aguanta lo que hago y se deja cambiar
como a mí me gusta. Personalizar volvió a ser divertido, no una tarea de
reparación.

## Olor de casa

Hay una parte de esto que es memoria.

Empecé en la computadora a los tres años, con Windows 7. Fue el sistema de
toda mi infancia. La barra de tareas, los botones de Aero, el fondo que
cambiaba, el menú Inicio que abría solo para mirarlo. Usé Windows 7 muchos
años, hasta el día en que tuve que despedirme. Envejeció y el mundo siguió, pero
los recuerdos quedaron.

En el camino también hubo Ubuntu. El 14.04 y el 16.04 con Unity fueron mis
primeros contactos de verdad con Linux, y guardo buenos recuerdos de ellos: la
barra a la izquierda, los iconos, la sensación de estar frente a algo
diferente.

Mint 27 recuerda a los dos sin copiar a ninguno. Es familiar como Windows 7 era
familiar, es lindo sin ser llamativo, y tiene la misma lógica de escritorio que
aprendí a usar de chico. No es nostalgia vacía: es un lugar donde sé dónde están
las cosas.

Nací el 26 de junio de 2008. En 2026 tengo 18 años, y estoy en un comienzo
nuevo. Muchas cosas cambiaron, y el cambio pide suelo firme. Mint 27 es parte
de eso. Los buenos recuerdos de Windows 7 y de Ubuntu con Unity no quedaron en
el pasado: son la forma en que quiero usar la computadora ahora, mientras
construyo la próxima etapa de mi vida.

## Cuatro temas, cuatro sistemas

Aproveché el cambio para terminar un proyecto que estaba parado: **cuatro
temas para Cinnamon 6.8**, cada uno basado en un sistema operativo distinto.
Son temas de verdad, no fondos de pantalla. Cambian ventana, panel, botones,
menús, GTK 3.24, GTK 4 (claro y oscuro) y libadwaita 1.5, 1.7 y 1.9.

| Tema | Base | Lo que trae |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | Rayas finas, botones de gel azul, gominolas y ventanas de vidrio |
| **OS X Yosemite** | OS X 10.10 | Plano y ligero, barras translúcidas y el azul #2975E9 |
| **Unity 7** | Ubuntu | Panel oscuro, lanzador a la izquierda y el naranja de Ubuntu |
| **Windows Vista** | Windows Vista | Aero glass, borde azul petróleo y botones brillantes |

Instalar es simple: bajar el zip de la release y extraerlo en `~/.themes`, o
clonar el repositorio directo ahí. Después se elige en Configuración → Temas.
Como Cinnamon 6.8 es el de Mint 27, los cuatro ya abren bien en la versión
nueva.

El código de los cuatro está en GitHub:

- [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)
- [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)
- [Unity 7](https://github.com/floatingskies/Unity-7)
- [Windows Vista](https://github.com/floatingskies/Windows-Vista)

El blog también cambió de ropa: esta página ahora usa un estilo inspirado en el
blog de Linux Mint y en el de Clement Lefebvre, con barra verde, papel claro y
títulos en serif. Es la misma idea de tema, llevada a la web.

## Lo que construí en el medio

Cambiar de sistema no detuvo los proyectos.

[Amriel shell](https://github.com/floatingskies/amriel-shell) es un escritorio
Niri con Noctalia en dotfiles, con un plugin en Luau que dibuja el menú, los
ajustes y los atajos dentro de la propia barra.

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) sumó un
tercer miembro: [Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone).
La misma idea de sitio como carpeta con convenciones existe ahora en Rust,
Python y Lua. Este blog está hecho con Python on Trails.

[Float Suite](https://github.com/floatingskies/float-suite) llegó a la 5.4.1
con MangoLoops, un estudio de ritmos con secuenciador, piano roll, lista y
mezclador. Todo sin cuenta, sin nube y sin servidor.

También escribí los cuatro TUIs de Arch y Hyprland (packages, services,
keybinds y snapshots), mejoré las reglas de Quiet y publiqué una familia de
temas para Omarchy.

## Mangoamp: la radio de la terminal creció

[Mangoamp](https://github.com/floatingskies/mangoamp) nació como un reproductor
de radio pequeño para la terminal. La versión actual (v0.3.1) está bastante más
grande.

- **44 emisoras**, con las 30 de SomaFM entrando como rock, folk, metal, jazz,
  bossa nova, vaporwave y ambient.
- **Lista de reproducción de verdad**, al estilo Winamp: Mangoamp anota el
  título anunciado, guarda la emisora y la hora, y la lista queda en disco en
  `playlist.json`.
- **Volumen y pausa sin reiniciar el stream**, porque las teclas ahora hablan
  con `mpv` por un socket de control.
- **Siete temas**, incluido uno que saca la paleta del fondo con k-means en
  CIE Lab. Llegó en el PR #1 de [narayanls](https://github.com/narayanls), el
  primer pull request de otra persona en un proyecto mío.
- **Ventana TRACK**, emisoras propias en JSON, `--doctor` e instalador que
  verifica el checksum.

El código está en
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Si lo usas
y te falta algo, abre un issue.

## Float Labs

**Float Labs** es mi organización en GitHub,
[float-labs-devel](https://github.com/float-labs-devel). Es un laboratorio
independiente para construir aplicaciones y herramientas, sin empresa, sin
patrocinadores y sin anuncios.

El proyecto en producción es **Floatblue**: una imagen de Fedora Atomic hecha
con BlueBuild, con GNOME sobre Bluefin DX, las apps GTK4 del laboratorio
(notas, calendario, reloj, calculadora, noticias, apariencia, centro de control
y apps web) y `yogurt`, la línea de comandos del sistema. Kifloat (KDE Plasma)
y CoreFloat (servidor) están planeados. El laboratorio también reúne Float
Suite y otros trabajos abiertos.

El sitio es [float-labs-devel.github.io](https://float-labs-devel.github.io/).
Todo está abierto en GitHub, y respondo en las issues.

## Cómo quedo

Mint 27 se queda. El escritorio es predecible, Wayland funciona, los temas son
míos y la computadora vuelve a sentirse nueva. Cuando salga la estable, a fin
de año, actualizo sin cambiar nada de lo que ya está aquí.

Cuatro sistemas, cuatro temas, un solo escritorio. Y una vida nueva para seguir
construyendo.
