---
title: "Mangoamp: ripe radio in the terminal"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, music, tools]
summary: "A radio player in Go that stays open all day. On text interfaces, live stations and the pleasure of a program that does one thing."
---

[Mangoamp](https://github.com/floatingskies/mangoamp) was born from a small
annoyance: I wanted to hear radio while writing, without opening a browser,
without a login and without a window eating memory to play a 128 kbps stream.

The first version had two screens and one bug: audio kept playing after I closed
the program. Today it has 44 live stations, an **ON AIR** screen, a dancing
spectrum and a ticker with the current track.

## What it does

- A station list with genres, from lofi and ambient to house, drum and bass and
  chiptune.
- Audio handed to `mpv` or `ffplay`. Mangoamp carries no decoder.
- The track title is read on a second connection, so the ticker keeps moving
  even when audio is paused.
- Keys to search, set volume, mute and tune in.
- A layout that adapts: side by side on a wide terminal, a strip on top on a
  medium one, a compact list on a narrow one.

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## Why Go, and why terminal

I wanted one binary that opens in milliseconds and needs no runtime. Go does
that. For the interface I used Bubble Tea and Lip Gloss, the least painful way
to build a TUI today.

The terminal is not nostalgia. It is the interface that is already open while I
work. It does not steal focus, has no notifications and does not refresh in the
middle of a sentence. Mangoamp is a text window that makes nice noise. That is
exactly what I wanted.

## What I learned

**Streaming is fragile.** Half the work was handling dropped connections, streams
that change bitrate and stations that answer with an error. Playing radio is
easy; keeping it playing is the service.

**One thing done well is enough.** I tried favourites, history and download. None
of them fit "always on". I cut them all in the first version; later the playlist
came back because it solved a real problem.

**The interface state cannot depend on the audio.** Separating the audio process
from the interface was the decision that saved the project. `mpv` can restart
without bringing the screen down.

## What came after

The program grew: playlist on disk, seven themes, volume and pause through a
socket, custom stations in JSON and `--doctor`. This blog has posts about that
phase, and the repository is
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Open an
issue if a station does not play in your region.
