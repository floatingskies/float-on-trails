---
title: "Mangoamp creció: playlist, ventana de pista y volumen en vivo"
date: "2026-12-14"
leitura: 6
tags: [go, terminal, música, herramientas]
summary: "La primera versión reproducía radio. La nueva recuerda lo que sonó, deja encontrar la canción otra vez y cambia el volumen sin reiniciar el stream."
---

[Mangoamp](https://github.com/floatingskies/mangoamp) nació hace dos semanas como
un reproductor de radio pequeño para la terminal. Escribí un post cuando solo
reproducía, paraba y mostraba la pista.

Desde entonces cambió bastante. Este post es sobre lo que cambió y por qué.

## Volumen y pausa sin reiniciar el stream

El primer problema era el más molesto: cada tecla de volumen mataba el `mpv` y
empezaba de nuevo. El stream volvía con retraso, en medio de un solo.

Ahora el volumen y la pausa van por un socket de control del `mpv`, así que el
audio sigue el mismo. Silencio, subo, pauso y vuelvo sin cortar la música.

Eso solo vale con `mpv`. Con `ffplay` o `mplayer`, el volumen todavía es una
aproximación. El programa dice qué reproductor usa.

## Playlist, al estilo Winamp

La radio en vivo no salta pista. No se puede pedir la próxima canción a una
emisora que ya está en el aire.

Lo que sí se puede hacer es recordar. Mangoamp anota el título que anuncia la
emisora, y la playlist se llena mientras escuchas. Cada línea tiene la hora y la
emisora.

- `tab` lleva las teclas a la lista de canales o a la playlist.
- `j` y `k` andan en la ventana con foco.
- `x` agranda o achica la playlist.
- `f` marca un canal (✦) o una canción (★).
- `1` a `9` sintonizan un canal de una vez.

La idea es simple: si sonó una canción buena, puedes encontrar el nombre después.

## La ventana TRACK

Al lado de la playlist ahora hay una ventana pequeña con la canción en foco:
artista, título, la emisora que la tocó y la hora en que empezó.

El título anunciado se corta en el primer guion, así "Philanthrope - Bloom" queda
como artista y título separados. Cada línea de la playlist guarda su emisora, y
la ventana sigue correcta después de cambiar de canal.

En terminal estrecha la ventana sale de escena y la línea de estado guarda los
detalles. En ventana baja mantiene artista y emisora, porque el título ya está en
la línea de la playlist.

## Emisoras propias

Mangoamp trae 14 emisoras. Ahora puedes añadir las tuyas en
`$XDG_CONFIG_HOME/mangoamp/stations.json`.

Una emisora con el mismo `slug` de una emisora incluida reemplaza a la incluida.
Las otras se añaden al final. Solo `name` y un `stream` http(s) son obligatorios.

Si el archivo tiene un error, Mangoamp muestra un aviso y sigue con la lista
incluida. Una configuración rota no tumba el programa.

## `--doctor` y el instalador

Antes, cuando no sonaba, no sabías si era el `mpv`, el stream o la terminal.

`mangoamp --doctor` muestra lo que el programa encontró: reproductor,
configuración y emisoras. El instalador también pasó a decir el comando de
paquete de cada distribución. Arch, Debian, Fedora, openSUSE, Alpine, Void y
macOS.

## Una interfaz que respira

La interfaz cambió también. El nombre del programa ganó un degradado, el volumen
se volvió barra, y el espectro ahora es espejado, suavizado entre cuadros y tiene
una onda de espera cuando nada suena.

El sello LIVE respira. El reloj desacelera cuando el audio está parado, así que un
Mangoamp ocioso casi no gasta CPU.

El layout también se adapta: lado a lado en terminal ancha, banda arriba en
terminal media y lista compacta cuando el espacio es corto.

## Lo que aprendí

**El estado de la pantalla no puede depender del audio.** Separar el proceso de
audio de la interfaz fue lo que dejó existir la playlist sin trabar la pantalla
cuando el `mpv` cae.

**Menos es más, hasta que llega la playlist.** Ya corté favoritos, historial y
descarga. La playlist quedó porque resuelve un problema real de la radio en vivo.

**Una herramienta pequeña tiene que ser honesta sobre el límite.** Mangoamp no
salta pista. Recuerda. Eso está en la pantalla, no solo en el README.

## Instalar

```sh
curl -fsSL https://raw.githubusercontent.com/floatingskies/mangoamp/main/install.sh | sh
mangoamp --doctor
```

El binario es estático y el instalador verifica el checksum. Necesita un
reproductor: `mpv`, `ffplay` o `mplayer`.

El código está en
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp).
