---
title: "Mangoamp: radio madura en la terminal"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, música, herramientas]
summary: "Un reproductor de radio en Go que se queda abierto todo el día. Sobre interfaces de texto, emisoras en vivo y el placer de un programa que hace una cosa."
---

[Mangoamp](https://github.com/floatingskies/mangoamp) nació de una molestia
pequeña: quería oír radio mientras escribía, sin abrir el navegador, sin login y
sin una ventana que se come memoria para tocar un stream de 128 kbps.

La primera versión tenía dos pantallas y un error: el audio seguía cuando cerraba
el programa. Hoy tiene 44 emisoras en vivo, pantalla de **ON AIR**, un espectro
que baila y un rótulo con la pista actual.

## Qué hace

- Lista de emisoras con género, de lofi y ambient a house, drum and bass y
  chiptune.
- Audio entregado a `mpv` o a `ffplay`. Mangoamp no carga decodificador.
- El título de la pista se lee por una segunda conexión, así el rótulo sigue
  andando aunque el audio esté en pausa.
- Teclas para buscar, ajustar volumen, silenciar y sintonizar.
- Diseño que se adapta: lado a lado en terminal ancha, franja arriba en una
  mediana, lista compacta en una estrecha.

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## Por qué Go, y por qué terminal

Quería un solo binario, que abra en milisegundos y no pida runtime. Go resuelve
eso. Para la interfaz usé Bubble Tea y Lip Gloss, la manera menos dolorosa de
hacer una TUI hoy.

La terminal no es nostalgia. Es la interfaz que ya está abierta cuando trabajo.
No roba foco, no tiene notificaciones y no se actualiza en medio de una frase.
Mangoamp es una ventana de texto que hace ruido bonito. Es exactamente lo que
quería.

## Lo que aprendí

**El streaming es frágil.** La mitad del trabajo fue tratar conexiones que caen,
streams que cambian de bitrate y emisoras que responden con error. Tocar radio es
fácil; seguir tocando es el servicio.

**Una cosa bien hecha basta.** Probé favoritos, historial y descarga. Nada
encajaba con "siempre encendido". Las corté todas en la primera versión; después
la lista de reproducción volvió porque resolvía un problema real.

**El estado de la interfaz no puede depender del audio.** Separar el proceso de
audio de la interfaz fue la decisión que salvó el proyecto. `mpv` puede
reiniciarse sin tumbar la pantalla.

## Lo que vino después

El programa creció: lista de reproducción en disco, siete temas, volumen y pausa
por socket, emisoras propias en JSON y `--doctor`. Este blog tiene posts sobre
esa fase, y el repositorio es
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Abre un
issue si alguna emisora no suena en tu región.
