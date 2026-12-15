---
title: "Omarchy-Themes: die Disziplin der Palette"
date: "2026-12-08"
leitura: 5
tags: [linux, design, omarchy, themes]
summary: "Acht veröffentlichte Themes und eine Regel für alle: Die Akzentfarbe entscheidet den Rest. Über Palette, Kontrast, Hintergrundbilder und Verteilung."
---

Ein Theme zu veröffentlichen ist leicht. Acht zu veröffentlichen, die nach einem
Systemupdate noch funktionieren, ist eine andere Sache. Dieser Beitrag handelt
von dem Teil, der nie im Screenshot auftaucht.

## Was es heute gibt

- **Quatre** — Tokyo Night, beleuchtet von Quatres Limettengrün.
- **Jellypine Night** — Tokyo Night, Rosé Pine und Jellybeans in einer Palette.
- **MangoPi** — hell, Material Design 2, mit Mango.
- **Aqua Ink** — hell, mit Aqua-Licht und Comicheft-Tinte.
- **Breath of the Wild** — Hyrule-Nacht und Sheikah-Cyan.
- **Adventure Time** — dunkel, über der Palette, die Gogh schon katalogisiert hat.
- **Tokyo Night ++** — die Basis, mit Kontrastanpassungen.
- **Omakase** — macOS-Sequoia-Farben über dem Golden-Tails-Hintergrund.

Jedes hat `preview.png`, dokumentierte Palette und Installationsbefehl. Alle
werden aus einer `colors.toml` erzeugt, nicht aus zehn von Hand bearbeiteten
Dateien.

## Die Regel der einen Farbe

Der Unterschied zwischen einem schönen und einem benutzbaren Theme ist die
Disziplin der Akzentfarbe. Ein Theme hat zehn Farben, aber nur eine bestimmt den
Fokus: Link, Cursor, aktiver Tab, Knopf. Die anderen geben Kontext.

Wenn zwei Farben um den Blick kämpfen, ist die Oberfläche laut. Wenn keine
kämpft, ist sie tot. Richtig ist eine Farbe, die selten und immer am richtigen Ort
erscheint.

Dann kommen die langweiligen Regeln:

- **Kontrast.** Text auf Hintergrund muss zum Lesen reichen, nicht für "ich sehe
  es auf meinem guten Monitor".
- **Neutrale mit Temperatur.** Reines Grau auf Blau sieht schmutzig aus. Der
  Hintergrund von Quatre und Jellypine ist nicht dasselbe Schwarz.
- **Einheit zwischen Apps.** Das Theme ist nicht nur das Terminal: Es ist Neovim,
  VS Code, btop, Shell, Boot-Splash. Alles kommt aus `colors.toml`, sonst bricht
  das Theme in der dritten Woche.

## Hintergrundbilder sind keine Deko

Ich behandle das Hintergrundbild als Teil des Themes. Breath of the Wild hat
acht, eines für jede Spielstimmung. Aqua Ink hat vier animierte. Adventure Time
hat ein Paar, das zwischen Tag und Nacht wechselt.

Gleichzeitig ruiniert ein schöner Hintergrund mit schlechtem Kontrast das Theme.
Wenn der Terminaltext auf dem Bild verschwindet, ist das Theme falsch.

## Über Figuren und Lizenzen

Mehrere Themes nennen eine Figur: Quatre, Link, Jake und Finn. Ich nutze Farbe
und Anspielung, keine fremde Kunst. Der Hintergrund wird für das Theme gemacht,
mit klarer Lizenz, und der Name der Figur erscheint als Inspiration, nicht als
offizielles Produkt. Das ist kein langweiliges Rechtsdetail: Es ist der Grund,
warum das Theme veröffentlicht bleiben kann.

## Verteilung ist das Theme

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
omarchy theme update
```

Ohne diesen Weg ist ein Theme ein Ordner, den jemand aus einem Video kopiert und
nie aktualisiert. Mit ihm tritt das Theme in das Leben der Person ein. Der Rest
folgt.

## Was ich noch will

- Einen Index mit allen Themes und Vorschauen in voller Größe.
- Automatische Kontrastprüfung in der CI.
- Ein helles Theme, das in GTK-Apps wirklich funktioniert, nicht nur im Terminal.

Bis dahin liegen die Repositories auf
[GitHub](https://github.com/floatingskies).
