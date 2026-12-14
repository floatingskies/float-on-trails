---
title: "Omarchy-Themes: die Disziplin der Palette"
date: "2026-12-08"
leitura: 6
tags: [linux, design, omarchy, themes]
summary: "Acht veröffentlichte Themes und eine Regel, die für alle gilt: Die Akzentfarbe entscheidet den Rest. Über Palette, Kontrast, Hintergrundbilder und Verteilung."
---

Ein Theme zu veröffentlichen ist leicht. Acht zu veröffentlichen, die nach einem
Systemupdate weiter funktionieren, ist ein anderes Gespräch. Dieser Beitrag
handelt vom Teil, der nicht im Screenshot erscheint.

## Was heute existiert

- **Quatre** — Tokyo Night, beleuchtet vom Limettengrün von Quatre.
- **Jellypine Night** — Tokyo Night, Rosé Pine und Jellybeans in einer Palette.
- **MangoPi** — hell, Material Design 2, mit Mango.
- **Aqua Ink** — hell, mit Aqua-Licht und Comic-Tinte.
- **Breath of the Wild** — Hyrule-Nacht und Sheikah-Cyan.
- **Adventure Time** — dunkel, auf der Palette, die Gogh schon erfasst hat.
- **Tokyo Night ++** — die Basis, mit Kontrastkorrekturen.
- **Omakase** — die Farben von macOS Sequoia auf dem Golden-Tails-Hintergrund.

Jedes hat eine `preview.png`, eine dokumentierte Palette und einen
Installationsbefehl. Alle entstehen aus einer `colors.toml`, nicht aus zehn von
Hand bearbeiteten Dateien.

## Die Regel der einen Farbe

Der Unterschied zwischen einem schönen und einem brauchbaren Theme ist die
Disziplin der Akzentfarbe. Ein Theme hat zehn Farben, aber nur eine entscheidet den
Fokus: der Link, der Cursor, der aktive Tab, der Knopf. Die anderen geben Kontext.

Wenn zwei Farben um den Blick kämpfen, wird die Oberfläche laut. Wenn keine
kämpft, ist sie tot. Der richtige Punkt ist eine Farbe, die selten erscheint und
immer am richtigen Ort.

Dann kommen die langweiligen Regeln:

- **Kontrast.** Text auf Hintergrund muss beim Lesen bestehen, nicht in "ich sehe
  es auf meinem guten Monitor".
- **Neutrale mit Temperatur.** Reines Grau auf Blau wirkt schmutzig. Der
  Quatre-Hintergrund und der Jellypine-Hintergrund sind nicht dasselbe Schwarz.
- **Einheit zwischen Apps.** Das Theme ist nicht nur das Terminal. Es ist Neovim,
  VS Code, btop, Shell, Boot-Splash. Alles kommt aus `colors.toml`, oder das Theme
  bricht in der dritten Woche.

## Hintergrundbilder sind keine Dekoration

Ich behandle das Hintergrundbild als Teil des Themes. In Breath of the Wild gibt
es acht, eines für jede Spielstimmung. In Aqua Ink sind es vier animierte. In
Adventure Time ist es ein Paar, das zwischen Tag und Nacht wechselt.

Zugleich: Ein schönes Hintergrundbild mit schlechtem Kontrast ruiniert das Theme.
Wenn der Terminaltext auf dem Bild verschwindet, ist das Theme falsch.

## Über Figuren und Lizenz

Mehrere Themes nennen eine Figur: Quatre, Link, Jake und Finn. Ich nutze Farbe und
Anspielung, keine fremde Kunst. Das Hintergrundbild ist für das Theme gemacht, mit
klarer Lizenz, und der Name der Figur erscheint als Inspiration, nicht als
offizielles Produkt. Das ist kein langweiliges juristisches Detail: Es ist der
Grund, warum das Theme veröffentlicht bleiben kann.

## Verteilung ist das Theme

Der Befehl, der alles löst:

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
```

Und beim Update:

```bash
omarchy theme update
```

Ohne diesen Weg ist das Theme ein Ordner, den jemand aus einem Video kopiert und
nie aktualisiert. Mit ihm tritt das Theme ins Leben der Person. Der Rest folgt.

## Was ich noch will

- Einen einzelnen Index mit allen Themes und einer Vorschau in voller Größe.
- Automatische Kontrastprüfung in der CI.
- Ein helles Theme, das in GTK-Apps wirklich funktioniert, nicht nur im Terminal.

Bis dahin sind die Repositories auf
[GitHub](https://github.com/floatingskies).
