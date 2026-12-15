---
title: "Mi entorno de desarrollo: Mint 27, Go y dos frameworks"
date: "2026-12-13"
leitura: 6
tags: [linux, mint, go, python, rust, entorno]
summary: "Lo que corre en mi máquina: Linux Mint 27, Go para un binario pequeño, Python para editar rápido, Rust para confiar en el build. Y los temas que uso de verdad."
---

Todo el que programa tiene un entorno. El mío es menos original de lo que parece
y más decidido de lo que parece. Este post es su retrato.

## El sistema: Linux Mint 27

Trabajo en **Linux Mint 27 "Adrien"**, con Cinnamon 6.8. No por novedad, sino por
previsibilidad. Uso el escritorio todo el día, y tiene que ser ligero y hacer lo
que espero sin que yo lo arregle cada semana. Wayland dejó de ser experimental en
esta versión, y el escritorio es el que conozco desde chico.

Eso no significa quedarme en un solo lugar. Pruebo distros porque me gusta
experimentar, y pasar la tarde en una instalación que se rompe enseña más que leer
un manual. Mi [distro-journal](https://github.com/floatingskies/distro-journal)
existe para eso: anotar qué funcionó en cada una para no repetir el error.

Mis temas más usados, todos para Omarchy y GTK:

| Tema | Por qué |
| --- | --- |
| **Breath of the Wild** | Noche de Hyrule, texto de pergamino, cian Sheikah. Cansa menos de madrugada. |
| **Adventure Time** | Índigo de Ooo, crema cálido, amarillo de Jake. El más alegre de la lista. |
| **Floatiki Aero** | Vidrio esmerilado, fondo teal y acento aqua. Nostalgia de Frutiger Aero en Hyprland. |

Los tres salen de un `colors.toml` y generan terminal, Neovim, VS Code, btop y
shell. Cambio de tema cuando el día cambia de humor, no cuando la captura queda
linda.

## Los lenguajes, y para qué sirve cada uno

| Lenguaje | Uso | Por qué |
| --- | --- | --- |
| **Go** | Binario pequeño siempre encendido | Compila rápido, sin runtime, abre en milisegundos. Mangoamp es eso. |
| **Python** | Editar y ver al instante | Python on Trails lee el proyecto en cada request. Cambiaste la plantilla, recargó. |
| **Rust** | Un build en el que confío | Rush compila a un solo binario. `cargo test` y `clippy` antes de publicar. |

### Go

Go entró por la puerta de Mangoamp. Quería un reproductor de radio abierto todo
el día sin comer memoria. Aprendí a querer el lenguaje por el motivo equivocado:
no tiene gracia ninguna, y eso es una cualidad. Errores explícitos, sin excepciones
ocultas, sin magia de framework.

### Python on Trails

Python es donde escribo más rápido. `trails serve` en el puerto 4000, guardar el
archivo, apretar F5. Cuando escribo texto o pruebo diseño, no quiero esperar una
compilación. El blog que estás leyendo está hecho con él.

### Rust on Rush

Rust es para lo que tiene que durar. El mismo framework existe en Rust, con la
misma convención, y la guía se construye con él en CI. El ciclo:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

Si los tres primeros pasan, confío en lo que produce el último.

## El resto del entorno

Configuración de escritorio en Nix: `kde-nix` para KDE y `swayhome-nix` para
NixOS con Sway. [omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles)
instala un escritorio Tokyo Night en Debian GNOME sin `sudo`, para una máquina que
no es mía.

Fuera de eso: terminal, `git` y un editor. No tengo una pila de diez herramientas.
Cuantas menos piezas móviles, menos cosas se rompen el viernes.

## Música para calmar

Trabajo escuchando música. No es preferencia de estilo de vida; es necesidad. Soy
autista, y el sonido constante ayuda a calmar la cabeza y a concentrarme en una
sola cosa. El silencio, para mí, es ruido interno.

Por eso existe Mangoamp. Lofi, ambient, synthwave, chiptune. Sin anuncios, sin
login, sin algoritmo decidiendo por mí. Una lista de emisoras y un botón de play.
La música correcta no cambia lo que hago; me deja hacerlo.

## Cómo se ve un día

1. Abre la terminal y Mangoamp.
2. Elige una emisora.
3. Lee el issue, abre el proyecto.
4. `serve`, edita, prueba.
5. `cargo test` antes de commitear.
6. Escribe la documentación de lo que acaba de hacer.

No hay reuniones. Hay interrupciones mías, porque una idea tira de la otra. El
entorno es aburrido a propósito: existe para que yo no piense en él.

Si quieres copiar algo, los repositorios están en
[GitHub](https://github.com/floatingskies). El tema lo cambio. El flujo, no.
