---
title: "Linux thematisieren ist Design, nicht Deko"
date: "2026-12-09"
leitura: 5
tags: [linux, design, omarchy, gtk]
summary: "Ein Theme ist kein Hintergrundbild. Es ist Typografie, Kontrast, Abstand und Respekt vor der Hardware. Eine Verteidigung von jemandem, der Stunden an einer Leiste dreht."
---

In jedem Ricing-Gespräch kommt ein Satz: "Warum verschwendest du Zeit damit?". Die
kurze Antwort ist, dass es mir gefällt. Die lange ist, dass Thematisieren
Interface-Design ist, angewandt auf ein System, das ich acht Stunden am Tag
benutze.

## Ein Theme ist ein visueller Vertrag

Ein gutes Theme ändert nicht nur die Knopf-Farbe. Es entscheidet:

- **Kontrast.** Text auf Hintergrund, Knopf auf Leiste, Fokuszustand über allem.
- **Hierarchie.** Was Titel ist, was Text, was Zusatzinformation.
- **Rhythmus.** Abstand zwischen Einträgen, Zeilenhöhe, Eckenradius.
- **Einheit.** Derselbe Akzent in GTK, Terminal, Browser und Fenstermanager.

Fehlt eines dieser Teile, sieht das System "im Screenshot schön" aus und ist im
Gebrauch anstrengend. Das ist der Unterschied zwischen Palette und Theme.

## Der Omarchy-Fall

Omarchy bringt einen Weg, ein Theme zu verteilen: ein Ordner mit Farben, Schrift,
Hintergrund und den Dateien jeder Anwendung. Ich habe mehrere Varianten
veröffentlicht — Adventure Time, Quatre, Omakase, Floatiki Aero, Jellypine Night,
MangoPi, Aqua Ink und eine erweiterte Tokyo Night.

Die interessante Arbeit ist nicht, die Farbe zu wählen. Es ist, dieselbe Identität
an Orten mit anderen Regeln am Leben zu halten:

- Das Terminal nimmt 16 Farben und einen Akzent.
- GTK nimmt ein ganzes Stylesheet.
- Die Leiste nimmt Farbe pro Zustand, mit Transparenz.
- Der Hintergrund setzt die Temperatur des ganzen Bildschirms.

Jedes Teil hat eine technische Grenze. Das Theme ist der Vertrag zwischen ihnen.

## Cinnamon, Plasma, GTK

Ich pflege auch Themes außerhalb von Omarchy: die vier Themes für Cinnamon 6.8
unter Linux Mint 27 (OS X Leopard, OS X Yosemite, Unity 7 und Windows Vista), ein
Retro-Theme für BigLinux, ein Aero für Plasma und ein Material-Icon-Set. Jedes
existiert, weil der Desktop, den ich nutzte, eine echte Lücke hatte — ein kaputtes
Theme, schlechter Kontrast, ein fehlendes Symbol.

Ein Theme ist nicht nur Geschmack. Es ist Wartung: Wenn eine Bibliothek einen
Selektor umbenennt, bricht das Theme. Wer veröffentlicht, muss mitziehen.

## NixOS hat mein Konfigurieren geändert

Mein Sway-Setup und mein KDE-Setup sind in Nix versioniert. Das löst ein altes
Problem: Konfiguration in zwanzig Dateien verstreut, die Hälfte davon von einer
App geschrieben, die überschreibt, was du geschrieben hast.

Mit Nix ist die Konfiguration deklarativ und reproduzierbar. Das Theme auch. Wenn
ich etwas kaputt mache, gehe ich einen Commit zurück. Wenn ich den Rechner wechsle,
wende ich dieselbe Datei an. Der Preis ist die Lernkurve; der Gewinn ist, nicht bei
jeder Neuinstallation dasselbe zu reparieren.

## Design alter Systeme

Mein Interesse an alten Rechnern ist keine Nostalgie. Es ist Beschränkung. Wenn die
Hardware begrenzt ist, wiegt jede Designentscheidung: Animation kostet,
Transparenz kostet, eine schwere Schrift kostet.

Mit Beschränkung zu gestalten lehrt, was wesentlich ist. Ein Theme, das auf einem
Notebook von 2012 flüssig läuft, läuft wahrscheinlich überall flüssig. Daher der
Leitsatz: **old, but not obsolete**. Es geht nicht darum, alte Dinge aus Sport zu
benutzen. Es geht darum, gute Dinge zu machen, die keinen neuen Rechner verlangen.

## Wenn du anfangen willst

1. Wähle eine Palette mit gemessenem Kontrast, nicht nach Gefühl.
2. Bestimme eine Schrift für die Oberfläche und eine für Code.
3. Wende sie in einer App an. Sieh nach, ob der Fokuszustand erscheint.
4. Erst dann verteile sie auf den Rest des Systems.
5. Versioniere. Ein Theme ohne Geschichte verschwindet.

Und ja, der Hintergrund zählt. Er ist der Grund von allem, was du liest.
