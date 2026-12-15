---
title: "Mangoamp"
categoria: "Tool"
stack: "Go"
status: "Active"
repo: "https://github.com/floatingskies/mangoamp"
ordem: "39"
summary: "Terminal radio, always on: 44 live stations, a playlist, seven themes and a dancing spectrum."
---

Radio player for the terminal, written in Go with Bubble Tea and Lip Gloss. Audio goes to `mpv` or `ffplay`; a stall in audio does not freeze the interface.

It has 44 stations, a playlist with history, a TRACK window, seven themes (one of them takes its palette from the wallpaper), search, custom stations in JSON and a layout that fits the terminal size. Volume and pause talk to `mpv` through a socket, without restarting the stream.
