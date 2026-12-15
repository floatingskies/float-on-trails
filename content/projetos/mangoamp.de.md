---
title: "Mangoamp"
categoria: "Werkzeug"
stack: "Go"
status: "Aktiv"
repo: "https://github.com/floatingskies/mangoamp"
ordem: "39"
summary: "Terminal-Radio, immer an: 44 Live-Sender, Playlist, sieben Themes und ein tanzendes Spektrum."
---

Radio-Player für das Terminal, in Go mit Bubble Tea und Lip Gloss. Der Ton geht an `mpv` oder `ffplay`; ein Tonaussetzer friert die Oberfläche nicht ein.

Es gibt 44 Sender, eine Playlist mit Verlauf, ein TRACK-Fenster, sieben Themes (eines holt die Palette aus dem Hintergrundbild), Suche, eigene Sender in JSON und ein Layout, das zur Terminalgröße passt. Lautstärke und Pause sprechen per Socket mit `mpv`, ohne den Stream neu zu starten.
