---
title: "Mangoamp: radio that matures in the terminal"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, music, tools]
summary: "A radio player in Go that stays open all day. About text interfaces, live stations and the pleasure of a program that does one thing."
---

Mangoamp came from a small irritation: I wanted to hear radio while writing,
without opening the browser, without a login and without a window that eats
memory to play a 128 kbps stream.

The first version had two screens and one bug: the audio kept playing when I
closed the program. The current version has 14 live stations, an **ON AIR**
screen, a dancing spectrum and a ticker with the current track.

## What it does

- Station list with genre: lofi, ambient, synthwave, chiptune, Amiga, NCS,
  house, dubstep, drum and bass, trap, phonk, pop.
- Audio handed to `mpv` or `ffplay`. Mangoamp does not carry a decoder.
- Track title read by a second connection, so the ticker keeps moving even with
  the audio paused.
- Keys to search, adjust volume, mute and tune in.
- Layout that adapts: side by side in a wide terminal, a band on top in a medium
  terminal, a compact list in a narrow one.

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## Why Go, and why the terminal

I wanted a single binary that opens in milliseconds and asks for no runtime. Go
solves that. For the interface I used Bubble Tea and Lip Gloss, which are the
least painful way to build a TUI today.

The terminal is not nostalgia. It is the interface that is already open when I am
working. It does not steal focus, it has no notification, it does not update by
itself in the middle of a sentence. Mangoamp is a text window that makes a
pretty noise. It is exactly what I wanted.

## What I learned

**Streaming is fragile.** Half the work was handling connections that drop,
streams that change bitrate and stations that answer with an error. Playing radio
is easy. Keeping it playing is the service.

**One thing done well is enough.** I tried to add favorites, history and
download. None of that fit "always on". I cut it all. The program got smaller and
better.

**The interface state cannot depend on the audio.** Separating the audio process
from the interface was the decision that saved the project. `mpv` can restart
without taking the screen down.

## What comes next

- Save volume and the last station.
- A station list the person builds in a text file.
- Packaging for Arch, Debian and Nix. Today it is `go build` and hope.

If you use a terminal and like radio, the repository is
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Open an
issue if a station does not play in your region.
