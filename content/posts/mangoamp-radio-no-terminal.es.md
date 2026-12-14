---
title: "Mangoamp: radio madura en la terminal"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, música, herramientas]
summary: "Un reproductor de radio en Go que queda abierto todo el día. Sobre interfaces de texto, emisoras en vivo y el placer de un programa que hace una cosa."
---

Mangoamp nació de una irritación pequeña: quería oír radio mientras escribía,
sin abrir el navegador, sin login y sin una ventana que come memoria para
reproducir un stream de 128 kbps.

La primera versión tenía dos pantallas y un bug: el audio seguía cuando cerraba
el programa. La versión actual tiene 14 emisoras en vivo, una pantalla **ON AIR**,
un espectro que baila y un letrero con la pista actual.

## Lo que hace

- Lista de emisoras con género: lofi, ambient, synthwave, chiptune, Amiga, NCS,
  house, dubstep, drum and bass, trap, phonk, pop.
- Audio entregado a `mpv` o a `ffplay`. Mangoamp no carga decodificador.
- Título de la pista leído por una segunda conexión, así el letrero sigue
  andando aun con el audio pausado.
- Teclas para buscar, ajustar volumen, silenciar y sintonizar.
- Layout que se adapta: lado a lado en terminal ancho, banda arriba en terminal
  medio, lista compacta en terminal estrecho.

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

Quería un binario único, que abre en milisegundos y no pide runtime. Go resuelve
eso. Para la interfaz usé Bubble Tea y Lip Gloss, que son la manera menos
dolorosa de hacer TUI hoy.

La terminal no es nostalgia. Es la interfaz que ya está abierta cuando estoy
trabajando. No roba foco, no tiene notificación, no se actualiza sola en medio de
una frase. Mangoamp es una ventana de texto que hace ruido bonito. Es exactamente
lo que quería.

## Lo que aprendí

**El streaming es frágil.** La mitad del trabajo fue tratar conexión que cae,
stream que cambia de bitrate y emisora que responde con error. Reproducir radio es
fácil. Seguir reproduciendo es el servicio.

**Una cosa bien hecha basta.** Intenté poner lista de favoritos, historial y
descarga. Nada de eso encajaba con "siempre encendido". Corté todo. El programa
quedó más pequeño y mejor.

**El estado de la interfaz no puede depender del audio.** Separar el proceso de
audio de la interfaz fue la decisión que salvó el proyecto. `mpv` puede reiniciar
sin tumbar la pantalla.

## Lo que viene después

- Guardar volumen y última emisora.
- Una lista de emisoras que la persona arma en un archivo de texto.
- Empaquetado para Arch, Debian y Nix. Hoy es `go build` y fe.

Si usas terminal y te gusta la radio, el repositorio es
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Abre un issue
si alguna emisora no suena en tu región.
