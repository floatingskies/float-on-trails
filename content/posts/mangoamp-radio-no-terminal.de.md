---
title: "Mangoamp: Radio, das im Terminal reift"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, musik, werkzeuge]
summary: "Ein Radio-Player in Go, der den ganzen Tag offen bleibt. Über Textoberflächen, Live-Sender und die Freude an einem Programm, das eine Sache tut."
---

Mangoamp entstand aus einem kleinen Ärger: Ich wollte beim Schreiben Radio hören,
ohne Browser zu öffnen, ohne Login und ohne ein Fenster, das Speicher frisst, um
einen 128-kbps-Stream zu spielen.

Die erste Fassung hatte zwei Bildschirme und einen Fehler: Der Ton lief weiter, als
ich das Programm schloss. Die heutige Fassung hat 14 Live-Sender, einen
**ON AIR**-Bildschirm, ein tanzendes Spektrum und eine Laufschrift mit dem
aktuellen Titel.

## Was es tut

- Senderliste mit Genre: lofi, ambient, synthwave, chiptune, Amiga, NCS, house,
  dubstep, drum and bass, trap, phonk, pop.
- Ton wird an `mpv` oder `ffplay` gegeben. Mangoamp trägt keinen Dekoder.
- Der Titel kommt über eine zweite Verbindung, so läuft die Laufschrift auch bei
  pausiertem Ton weiter.
- Tasten zum Suchen, Lautstärke, Stummschalten und Einwählen.
- Ein Layout, das sich anpasst: nebeneinander im breiten Terminal, ein Band oben
  im mittleren, eine enge Liste im schmalen.

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## Warum Go, und warum Terminal

Ich wollte ein einziges Programm, das in Millisekunden öffnet und keine Laufzeit
verlangt. Go löst das. Für die Oberfläche nutzte ich Bubble Tea und Lip Gloss, der
schmerzloseste Weg zu einer TUI heute.

Das Terminal ist keine Nostalgie. Es ist die Oberfläche, die schon offen ist, wenn
ich arbeite. Es stiehlt keinen Fokus, hat keine Benachrichtigung, aktualisiert
sich nicht mitten im Satz. Mangoamp ist ein Textfenster, das schön klingt. Genau
das wollte ich.

## Was ich lernte

**Streaming ist zerbrechlich.** Die Hälfte der Arbeit war, Verbindungen zu
behandeln, die abbrechen, Streams, die die Bitrate wechseln, und Sender, die mit
einem Fehler antworten. Radio zu spielen ist leicht. Es weiterzuspielen ist der
Dienst.

**Eine Sache gut zu machen reicht.** Ich versuchte Favoriten, Verlauf und
Download. Nichts passte zu "immer an". Ich schnitt alles weg. Das Programm wurde
kleiner und besser.

**Der Zustand der Oberfläche darf nicht vom Ton abhängen.** Den Tonprozess von der
Oberfläche zu trennen rettete das Projekt. `mpv` kann neu starten, ohne den
Bildschirm umzuwerfen.

## Was als Nächstes kommt

- Lautstärke und letzten Sender speichern.
- Eine Senderliste, die die Person in einer Textdatei baut.
- Pakete für Arch, Debian und Nix. Heute ist es `go build` und Hoffnung.

Wer ein Terminal nutzt und Radio mag: Das Repository ist
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Öffne ein
Issue, wenn ein Sender in deiner Region nicht läuft.
