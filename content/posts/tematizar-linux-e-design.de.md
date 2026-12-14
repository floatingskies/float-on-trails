---
title: "Linux themen ist Design, nicht Dekoration"
date: "2026-12-09"
leitura: 6
tags: [linux, design, omarchy, gtk]
summary: "Ein Theme ist kein Hintergrundbild. Es ist Schrift, Kontrast, Abstand und Respekt vor der Hardware. Eine Verteidigung von jemandem, der Stunden an einer Leiste dreht."
---

Es gibt einen Satz, der in jedem Gespräch über Ricing auftaucht: "Warum
verschwendest du Zeit damit?". Die kurze Antwort ist: weil ich es mag. Die lange
ist: Theming ist Interface-Design, angewandt auf ein System, das ich acht Stunden
am Tag nutze.

## Ein Theme ist ein visueller Vertrag

Ein gutes Theme ändert nicht nur die Knopfdfarbe. Es entscheidet:

- **Kontrast.** Text auf Hintergrund. Knopf auf Panel. Fokus über allem.
- **Hierarchie.** Was Titel ist, was Text, was Metainformation.
- **Rhythmus.** Abstand zwischen Einträgen, Zeilenhöhe, Eckenradius.
- **Einheit.** Derselbe Akzent in GTK, im Terminal, im Browser und im
  Fenstermanager.

Fehlt eines dieser Stücke, ist das System "im Screenshot schön" und im Gebrauch
anstrengend. Das ist der Unterschied zwischen Palette und Theme.

## Der Fall Omarchy

Omarchy bringt einen Weg, Themes zu verteilen: ein Ordner mit Farben, Schrift,
Hintergrundbild und den Dateien jeder Anwendung. Ich veröffentlichte fünf
Variationen — Adventure Time, Quatre, Omakase, Floatiki Aero und eine erweiterte
Tokyo Night.

Die interessante Arbeit ist nicht, die Farbe zu wählen. Es ist, dieselbe Identität
an Orten mit anderen Regeln überleben zu lassen:

- Das Terminal nimmt 16 Farben und einen Akzent.
- GTK nimmt ein ganzes Stylesheet.
- Die Leiste nimmt Farbe je Zustand, mit Transparenz.
- Das Hintergrundbild bestimmt die Temperatur des ganzen Bildschirms.

Jedes Stück hat eine technische Grenze. Das Theme ist die Einigung dazwischen.

## Cinnamon, Plasma, GTK

Ich halte auch Themes außerhalb von Omarchy: Sprite GTK für Cinnamon, ein
Retro-Theme für BigLinux, ein Aero für Plasma über ein atomares Image und ein
Material-Icon-Set. Jedes existiert, weil der Desktop, den ich nutzte, eine echte
Lücke hatte — kaputtes Theme, schlechter Kontrast, fehlendes Icon.

Ein Theme ist nicht nur Geschmack. Es ist Wartung: Wenn die Bibliothek einen
Selektor umbenennt, bricht das Theme. Wer veröffentlicht, muss folgen.

## NixOS veränderte mein Konfigurieren

Mein Sway-Setup und mein KDE-Setup sind in Nix versioniert. Das löst ein altes
Problem: Konfiguration über zwanzig Dateien verteilt, die Hälfte von einer App
erzeugt, die überschreibt, was du schriebst.

Mit Nix ist die Konfiguration deklarativ und reproduzierbar. Das Theme auch. Wenn
ich etwas breche, gehe ich einen Commit zurück. Wenn ich den Rechner wechsle,
wende ich dieselbe Datei an.

Der Preis ist die Lernkurve. Der Vorteil ist, bei jeder Neuinstallation nicht
dasselbe zu reparieren.

## Design für alte Systeme

Mein Interesse an alten Rechnern ist keine Nostalgie. Es ist Beschränkung. Wenn
die Hardware begrenzt ist, wiegt jede Interface-Entscheidung: Animation kostet,
Transparenz kostet, eine schwere Schrift kostet.

Mit Beschränkung zu entwerfen lehrt, was wesentlich ist. Ein Theme, das auf einem
Notebook von 2012 flüssig läuft, läuft wahrscheinlich überall flüssig.

Daher der Wahlspruch: **old, but not obsolete**. Es geht nicht darum, aus Sport
alte Dinge zu nutzen. Es geht darum, gute Dinge zu machen, die keinen neuen
Rechner verlangen.

## Wenn du anfangen willst

1. Wähle eine Palette mit gemessenem Kontrast, nicht nach Auge.
2. Bestimme eine Schrift für die Oberfläche und eine für Code.
3. Wende sie in einer Anwendung an. Schau, ob der Fokuszustand erscheint.
4. Erst dann verteile sie auf den Rest des Systems.
5. Versioniere. Ein Theme ohne Verlauf ist ein Theme, das verschwindet.

Und ja, das Hintergrundbild zählt. Es ist der Grund von allem, was du liest.
