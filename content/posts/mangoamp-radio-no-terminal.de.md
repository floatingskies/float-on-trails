---
title: "Mangoamp: reifes Radio im Terminal"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, musik, werkzeuge]
summary: "Ein Radio-Player in Go, der den ganzen Tag offen bleibt. Über Textoberflächen, Live-Sender und die Freude an einem Programm, das eine Sache macht."
---

[Mangoamp](https://github.com/floatingskies/mangoamp) entstand aus einem kleinen
Ärger: Ich wollte beim Schreiben Radio hören, ohne Browser, ohne Login und ohne
ein Fenster, das Speicher frisst, um einen 128-kbps-Stream abzuspielen.

Die erste Version hatte zwei Bildschirme und einen Fehler: Der Ton lief weiter,
nachdem ich das Programm geschlossen hatte. Heute hat es 44 Live-Sender, einen
**ON AIR**-Bildschirm, ein tanzendes Spektrum und eine Laufschrift mit dem
aktuellen Titel.

## Was es macht

- Senderliste mit Genres, von Lofi und Ambient bis House, Drum and Bass und
  Chiptune.
- Ton geht an `mpv` oder `ffplay`. Mangoamp hat keinen Decoder.
- Der Titel wird über eine zweite Verbindung gelesen, so läuft die Laufschrift
  auch bei pausiertem Ton weiter.
- Tasten zum Suchen, Lautstärke, Stummschalten und Umschalten.
- Layout, das sich anpasst: nebeneinander im breiten Terminal, Leiste oben im
  mittleren, kompakte Liste im schmalen.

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

Ich wollte ein einziges Binary, das in Millisekunden öffnet und keine Runtime
braucht. Go löst das. Für die Oberfläche nutzte ich Bubble Tea und Lip Gloss, der
schmerzloseste Weg zu einer TUI.

Das Terminal ist keine Nostalgie. Es ist die Oberfläche, die offen ist, während
ich arbeite. Es stiehlt keinen Fokus, hat keine Benachrichtigungen und
aktualisiert sich nicht mitten im Satz. Mangoamp ist ein Textfenster, das schöne
Geräusche macht. Genau das wollte ich.

## Was ich gelernt habe

**Streaming ist zerbrechlich.** Die Hälfte der Arbeit war, Verbindungsabbrüche,
wechselnde Bitraten und Sender mit Fehlerantwort zu behandeln. Radio abzuspielen
ist leicht; es am Laufen zu halten ist der Dienst.

**Eine Sache gut gemacht reicht.** Ich probierte Favoriten, Verlauf und Download.
Nichts passte zu "immer an". In der ersten Version strich ich alles; später kam
die Playlist zurück, weil sie ein echtes Problem löste.

**Der Zustand der Oberfläche darf nicht vom Ton abhängen.** Den Audioprozess von
der Oberfläche zu trennen rettete das Projekt. `mpv` kann neu starten, ohne den
Bildschirm mitzunehmen.

## Was danach kam

Das Programm wuchs: Playlist auf der Platte, sieben Themes, Lautstärke und Pause
per Socket, eigene Sender in JSON und `--doctor`. Dieser Blog hat Beiträge über
diese Phase, und das Repository ist
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Öffne ein
Issue, wenn ein Sender in deiner Region nicht spielt.
