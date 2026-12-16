---
title: "Mangoamp grew: playlist, track panel and live volume"
date: "2026-12-14"
leitura: 6
tags: [go, terminal, music, tools]
summary: "The first version played radio. The new one remembers what played, helps you find a song again and changes volume without restarting the stream."
---

[Mangoamp](https://github.com/floatingskies/mangoamp) started two weeks ago as a
small radio player for the terminal. I wrote a post when it only played,
stopped and showed the track.

Since then it changed a lot. This post is about what changed and why.

## Volume and pause without restarting the stream

The first problem was the most annoying one: every volume key killed `mpv` and
started it again. The stream came back late, in the middle of a solo.

Now volume and pause go through an `mpv` control socket, so the audio stays the
same. I mute, raise, pause and resume without cutting the music.

That only works with `mpv`. With `ffplay` or `mplayer`, volume is still an
approximation. The program says which player it uses.

## Playlist, Winamp style

Live radio cannot skip a track. You cannot ask the next song from a station that
is already on air.

What you can do is remember. Mangoamp writes down the title the station
announces, and the playlist fills while you listen. Each line has the hour and
the station.

- `tab` moves the keys to the channel list or to the playlist.
- `j` and `k` move in the window with focus.
- `x` grows or shrinks the playlist.
- `f` marks a channel (✦) or a song (★).
- `1` to `9` tune a channel at once.

The idea is simple: if a good song played, you can find the name later.

## The TRACK panel

Next to the playlist there is now a small window with the song under the
cursor: artist, title, the station that played it and the hour it started.

The announced title is split at the first dash, so "Philanthrope - Bloom"
becomes a separate artist and title. Every playlist line keeps its station, so
the panel stays right after a channel change.

On a narrow terminal the panel steps aside and the status line keeps the
details. On a short window it keeps artist and station, because the title is
already in the playlist row.

## Custom stations

Mangoamp ships 14 stations. Now you can add yours in
`$XDG_CONFIG_HOME/mangoamp/stations.json`.

A station with the same `slug` as a built-in one replaces it. The others are
appended. Only `name` and an http(s) `stream` are required.

If the file has a mistake, Mangoamp shows a notice and keeps the built-in list.
A broken config does not take the program down.

## `--doctor` and the installer

Before, when nothing played, you did not know if it was `mpv`, the stream or the
terminal.

`mangoamp --doctor` shows what the program found: player, config and stations.
The installer also names the package command for each distribution. Arch,
Debian, Fedora, openSUSE, Alpine, Void and macOS.

## An interface that breathes

The interface changed too. The program name has a gradient, volume became a bar,
and the spectrum is mirrored, eased between frames and has a standby wave when
nothing plays.

The LIVE badge breathes. The clock slows down when the audio is stopped, so an
idle Mangoamp uses almost no CPU.

The layout adapts as well: side by side on a wide terminal, a band on top on a
medium one, and a compact list when space is tight.

## What I learned

**Screen state cannot depend on audio.** Separating the audio process from the
interface is what let the playlist exist without freezing the screen when `mpv`
drops.

**Less is more, until the playlist arrives.** I already cut favorites, history
and download. The playlist stayed because it solves a real problem of live
radio.

**A small tool has to be honest about the limit.** Mangoamp cannot skip a track.
It remembers. That is on the screen, not only in the README.

## Install

```sh
curl -fsSL https://raw.githubusercontent.com/floatingskies/mangoamp/main/install.sh | sh
mangoamp --doctor
```

The binary is static and the installer checks the checksum. It needs a player:
`mpv`, `ffplay` or `mplayer`.

The code is at
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp).
