---
title: "Linux Mint 27: escritorio tradicional, Wayland y cuatro temas"
date: "2026-12-15"
leitura: 6
tags: [linux, mint, temas, wayland]
summary: "Dejé CachyOS por Linux Mint 27 \"Adrien\", todavía en beta. Cinnamon 6.8 con Wayland de verdad, un escritorio tradicional que no tengo que parchear cada semana y cuatro temas nuevos basados en otros sistemas."
---

Dejé CachyOS. El sistema ahora es **Linux Mint 27 "Adrien"**, todavía en
beta. No fue un cambio de moda: quería un escritorio que no tuviera que
parchear cada semana, y Cinnamon 6.8 resolvió por fin lo que me faltaba.

## Qué es Mint 27

Linux Mint 27 está en beta desde finales de noviembre, sobre Ubuntu 26.04
LTS y kernel 7.0. El foco es Cinnamon 6.8, con ediciones Xfce y MATE también.
Es una versión de soporte largo, hasta 2031, y la estable está prevista para
cerca de Navidad.

Beta es beta. El propio equipo de Mint pide probarla en una máquina aparte o
en una máquina virtual, y sé el riesgo. Pero lo que ya funciona es
suficientemente bueno como para querer quedarme.

## Escritorio tradicional, moderno y con Wayland

Mint siempre fue el hogar del escritorio tradicional: panel abajo, menú de
aplicaciones, lista de ventanas, iconos en el escritorio. Nada de reinventar
la forma de usar el ordenador. La diferencia es que ahora convive con
tecnología actual.

En Cinnamon 6.8 la sesión **Wayland dejó de ser experimental**. Aceleración
3D, escalado fraccionado en pantallas HiDPI, distribuciones de teclado,
métodos de entrada (IBus y Fcitx5) y gestos táctiles uno a uno, que siguen el
dedo. Tiene pantalla de bloqueo y salvapantallas nuevos, y fondo distinto por
monitor. X11 sigue siendo la sesión por defecto, y eso es una elección
honesta: quien necesita estabilidad se queda en X11, quien quiere el futuro
elige Wayland al iniciar sesión.

Es la combinación que buscaba: un escritorio que entiendo entero, con imagen
de gente y Wayland sin dramas.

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

## Un ejemplo de ellos

Hice una página con un ejemplo en vivo de los cuatro: haz clic en las
pestañas y mira el panel, la ventana y los botones de cada uno montados solo
con CSS, sin imágenes y sin JavaScript.

- Ejemplo: [floatingskies.github.io/float-on-trails/temas](https://floatingskies.github.io/float-on-trails/temas)
- Código: [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard),
  [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite),
  [Unity 7](https://github.com/floatingskies/Unity-7),
  [Windows Vista](https://github.com/floatingskies/Windows-Vista)

El blog también cambió de ropa: esta página ahora usa un estilo inspirado en
Aqua, con rayas, botones de gel y barra azul. Es la misma idea del tema
Leopard, llevada a la web.

## Cómo quedo

Mint 27 se queda. El escritorio es predecible, Wayland funciona y los temas
son míos. Cuando salga la estable, a fin de año, actualizo sin cambiar nada de
lo que ya está aquí.

Cuatro sistemas, cuatro temas, un solo escritorio.
