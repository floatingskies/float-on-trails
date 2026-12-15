---
title: "Amriel shell 1.6: die Leiste nach deinem Kopf"
date: "2026-12-15"
leitura: 5
tags: [linux, design, projekte]
summary: "Ein Widget-Regal mit Ziehen und Ablegen, ein Menü mit zwei Seiten, ein Gesundheitscheck und neue Widgets. Der Amriel shell ist bei 1.6.1."
---

Der [Amriel shell](https://github.com/floatingskies/amriel-shell) begann als
Stilübung: drei Vorlagen, ein Niri-Desktop mit Noctalia und ein Luau-Plugin,
das alles im Shell selbst zeichnet. In den letzten Wochen wurde er das, was ich
täglich benutze, und Version 1.6.1 hat Änderungen, die ich gern erzähle.

## Das Widget-Regal

Die Leiste hat jetzt drei Zonen: **Start**, **Center** und **End**. Jede Zone
hält ihre Widgets, und das Regal (`Mod+Alt+Space`) zeigt eine Zone nach der
anderen in Reitern, mit der Anzahl.

Am besten ist das Ziehen und Ablegen. Du nimmst den Griff einer Zeile und legst
sie zwischen zwei andere Zeilen, um den Platz zu wählen, oder auf einen der drei
Zonenknöpfe, um das Widget sofort zu verschieben. Für Tastatur und Klick bleiben
die Pfeile, und ein Knopf schiebt das Widget in die nächste Zone.

**Add a widget** öffnet die Liste der Widgets, die noch nicht auf der Leiste
sind. Ein Klick auf eine Zeile setzt das Widget in die aktive Zone.
**Reset widgets** bringt das Amriel-Standardlayout zurück, fragt aber nach einem
zweiten Klick: ein Fehler löscht deine Leiste nicht. Jede Änderung speichert
sofort in `bar.main.start`, `bar.main.center` und `bar.main.end` und erscheint
ohne Neustart auf der Leiste.

## Ein Menü mit zwei Seiten

Das Menü von `Mod+Space` war eine Wand aus Knöpfen geworden. Jetzt hat es zwei
kleine Seiten: **Quick actions** mit dem Alltag (Widgets, Einstellungen, Tasten,
Apps, Aufnahme und Sitzung) und **Controls** mit den Schaltern, den
Fensteraktionen und dem Gesundheitscheck. Die volle App-Liste ist einen Klick
entfernt, unter „Browse all apps“.

## Neue Widgets

Das Regal bekam auch Gesellschaft:

- **Focus timer**: ein 25/5-Pomodoro mit Fortschrittsbalken. Die Zeit übersteht
  ein Neuladen des Plugins und einen Neustart des Shells, und es meldet, wenn
  eine Runde bei geschlossenem Shell endete.
- **Updates**: zählt offene Paketupdates, wie das Modul von Omarchy. Klick zum
  Aktualisieren, Rechtsklick zum erneuten Prüfen.
- **Net speed**: Download- und Uploadrate mit einem kleinen Graphen.
- **Daily spark**: eine freundliche Zeile, die jeden Tag wechselt.
- **Media**: liest den aktuellen Titel aus MPRIS (`playerctl` oder `gdbus`),
  aus MPD (`mpc`) und, wenn nichts antwortet, aus den Noctalia-Steuerungen. Es
  zeigt „No media“, statt von der Leiste zu verschwinden.

## Amriel Doctor

`amriel-doctor` ist ein Gesundheitscheck für den Shell. Er prüft die Konfigs von
Niri und Noctalia, die Plugin-Dateien und ihren Zustand, die Hintergrundebene
des Overviews, die Medienwerkzeuge und die täglichen Befehle. Er druckt `ok`,
`warn` oder `fail` pro Punkt und endet mit Fehler bei einem harten Problem. Du
öffnest ihn im Menü, in den Einstellungen oder mit `/am doctor` im Launcher.

## Installation und Sicherheit

Der Einzeiler-Installer geht wieder: er zeigte auf den Zweig `main`, aber das
Repository nutzt `master`. Es gibt auch ein Paket für Arch und CachyOS, mit
`makepkg -si` und `amriel-install`.

`amriel-blur` und `amriel-corners` ändern Weichzeichnen und Ecken und schreiben
jetzt zuerst in eine temporäre Datei. Sie führen `niri validate` auf der neuen
Datei aus: schlägt die Prüfung fehl, bleibt die alte Konfig und der Grund steht
auf dem Bildschirm. Eine kaputte Vorgabe lässt Niri nicht mehr ohne gültige
Konfig zurück.

## Was ich am meisten mag

Das Panel für die Tastenbelegung. Es liest `niri/config.kdl` und übersetzt jede
Belegung in normale Worte, mit den Tasten als Chips. Von `Mod+Shift+V` zu
„Float or tile the window“ spart einen Blick in die Datei pro Tag.

Der Amriel shell bleibt ein kleines Projekt: Dotfiles, ein Plugin und ein paar
Skripte. Das ist Absicht. Zum Ausprobieren liegt das Repository auf
[github.com/floatingskies/amriel-shell](https://github.com/floatingskies/amriel-shell),
und der Installer macht den Rest.
