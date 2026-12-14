---
title: "Mi ambiente dev: Omarchy, Go y dos frameworks"
date: "2026-12-13"
leitura: 7
tags: [linux, omarchy, go, python, rust, ambiente]
summary: "Lo que corre en mi máquina: Omarchy, Go para binario pequeño, Python para editar rápido, Rust para confiar en el build. Y los temas que uso de verdad."
---

Todo el que programa tiene un ambiente. El mío es menos original de lo que
parece y más decidido de lo que parece. Este post es su retrato.

## El sistema: Omarchy

Trabajo en Omarchy, la base Arch con Hyprland. No por la novedad: por la
velocidad de ajustar una cosa sin reiniciar el mundo. Uso el escritorio todo el
día, así que necesita ser previsible y ligero.

Eso no significa que me quede en el mismo escritorio. Pruebo distro porque me
gusta experimentar. Y porque, admito, tengo un lado masoquista: pasar la tarde en
una instalación que se rompe enseña más que una tarde leyendo manual. Mi
[distro-journal](https://github.com/floatingskies/distro-journal) existe para eso:
catalogar lo que funcionó en cada una, para no repetir el error.

Los tres temas que más usé hasta hoy:

| Tema | Por qué |
| --- | --- |
| **Breath of the Wild** | Noche de Hyrule, texto de pergamino, cian Sheikah. Cansa menos la vista de madrugada. |
| **Adventure Time** | Azul índigo de Ooo, crema cálido, amarillo de Jake. El más alegre de la lista. |
| **Floatiki Aero** | Vidrio esmerilado, fondo teal y accent aqua. Nostalgia del Frutiger Aero hecha en Hyprland. |

Los tres salen de un `colors.toml` y generan terminal, Neovim, VS Code, btop y el
shell. Cambio de tema cuando el día cambia de humor, no cuando la captura queda
bonita.

## Los lenguajes, y para qué sirve cada uno

Uso tres lenguajes en el día a día, y cada uno tiene un papel claro.

| Lenguaje | Uso | Por qué |
| --- | --- | --- |
| **Go** | Binario pequeño y siempre encendido | Compila rápido, corre sin runtime, abre en milisegundos. Mangoamp es eso. |
| **Python** | Editar y ver al instante | Python on Trails lee el proyecto en cada request. Cambió el template, recargó. |
| **Rust** | Build que confío | Rush compila a un binario solo. `cargo test` y `clippy` antes de publicar. |

### Go

Go entró por la puerta del Mangoamp. Quería un reproductor de radio que quedara
abierto todo el día sin comer memoria. Aprendí a querer el lenguaje por el motivo
equivocado: no tiene ninguna gracia, y eso es una cualidad. Tratamiento de error
explícito, sin excepción escondida, sin magia de framework.

### Python on Trails

Python es donde escribo más rápido. `trails serve` en el puerto 4000, guardar el
archivo, apretar F5. Cuando estoy escribiendo texto o probando layout, no quiero
esperar compilación.

El blog que estás leyendo está hecho con él.

### Rust on Rush

Rust es para lo que necesita durar. El mismo framework existe en Rust, con la
misma convención, y la guía del sitio se construye con él en el CI. El ciclo es:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

Si los tres primeros pasan, confío en lo que genera el último.

## El resto del ambiente

Configuración de escritorio en Nix: `kde-nix` para KDE y `swayhome-nix` para
NixOS con Sway. `omadeb-dotfiles` instala un escritorio Tokyo Night en Debian
GNOME sin `sudo`, para máquina que no es mía.

Fuera de eso: terminal, `git` y un editor. No tengo una pila de diez herramientas.
Cuanto menos pieza móvil, menos cosa se rompe el viernes.

## Música para calmar

Trabajo oyendo música. No es preferencia de estilo de vida. Es necesidad: soy
autista, y el sonido constante ayuda a calmar la cabeza y dejar el foco en una
sola cosa. El silencio, para mí, es ruido interno.

Por eso existe Mangoamp. Lofi, ambient, synthwave, chiptune. Sin anuncio, sin
login, sin algoritmo decidiendo por mí. Una lista de emisoras y un botón de play.
La música correcta no cambia lo que hago; deja que lo haga.

## Cómo se ve un día

1. Abre la terminal y Mangoamp.
2. Elige una emisora.
3. Lee el issue, abre el proyecto.
4. `serve`, edita, prueba.
5. `cargo test` antes de commitear.
6. Escribe la documentación de lo que acaba de hacer.

No hay reunión. Hay interrupción de mí mismo, porque una idea tira de la otra. El
ambiente es aburrido a propósito: existe para que no piense en él.

Si quieres copiar algo, los repositorios están en
[GitHub](https://github.com/floatingskies). El tema lo cambio. El flujo, no.
