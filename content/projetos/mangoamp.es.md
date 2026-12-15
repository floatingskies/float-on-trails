---
title: "Mangoamp"
categoria: "Herramienta"
stack: "Go"
status: "Activo"
repo: "https://github.com/floatingskies/mangoamp"
ordem: "39"
summary: "Radio de terminal, siempre encendida: 44 emisoras en vivo, lista de reproducción, siete temas y un espectro que baila."
---

Reproductor de radio para la terminal, hecho en Go con Bubble Tea y Lip Gloss. El audio va a `mpv` o `ffplay`; un corte de audio no congela la interfaz.

Tiene 44 emisoras, lista de reproducción con historial, ventana TRACK, siete temas (uno saca la paleta del fondo de pantalla), búsqueda, emisoras propias en JSON y un diseño que se adapta al tamaño de la terminal. El volumen y la pausa hablan con `mpv` por socket, sin reiniciar el stream.
