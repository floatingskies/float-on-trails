---
title: "Linux Mint 27: klassischer Desktop, Wayland und vier Themes"
date: "2026-12-15"
leitura: 6
tags: [linux, mint, themen, wayland]
summary: "Ich habe CachyOS gegen Linux Mint 27 \"Adrien\" getauscht, noch in der Beta. Cinnamon 6.8 mit echtem Wayland, ein klassischer Desktop, den ich nicht jede Woche flicken muss, und vier neue Themes nach anderen Systemen."
---

Ich bin von CachyOS weg. Das System ist jetzt **Linux Mint 27 "Adrien"**, noch
in der Beta. Es war kein Wechsel aus Mode: Ich wollte einen Desktop, den ich
nicht jede Woche flicken muss, und Cinnamon 6.8 hat endlich geliefert, was mir
fehlte.

## Was Mint 27 ist

Linux Mint 27 ist seit Ende November in der Beta, auf Ubuntu 26.04 LTS und
Kernel 7.0. Im Mittelpunkt steht Cinnamon 6.8, dazu kommen Xfce und MATE. Es
ist eine LTS-Version, unterstützt bis 2031, und die stabile Fassung ist für
die Zeit um Weihnachten geplant.

Beta ist Beta. Das Mint-Team selbst bittet darum, sie auf einem anderen
Rechner oder in einer virtuellen Maschine zu testen, und ich kenne das Risiko.
Aber was schon läuft, ist gut genug, dass ich bleiben will.

## Klassischer Desktop, modern und mit Wayland

Mint war immer das Zuhause des klassischen Desktops: Leiste unten,
Anwendungsmenü, Fensterliste, Symbole auf dem Desktop. Nichts daran, wie man
den Rechner benutzt, wird neu erfunden. Der Unterschied ist, dass das jetzt
mit aktueller Technik zusammenlebt.

In Cinnamon 6.8 ist die **Wayland-Sitzung nicht mehr experimentell**.
3D-Beschleunigung, fraktionale Skalierung auf HiDPI-Displays,
Tastaturbelegungen, Eingabemethoden (IBus und Fcitx5) und Eins-zu-eins-
Gesten, die dem Finger folgen. Es gibt neue Sperrbildschirme und
Bildschirmschoner und ein eigenes Hintergrundbild pro Monitor. X11 ist noch
die Standard-Sitzung, und das ist eine ehrliche Wahl: Wer Stabilität braucht,
bleibt auf X11, wer die Zukunft will, wählt beim Login Wayland.

Das ist die Mischung, die ich gesucht habe: ein Desktop, den ich ganz
verstehe, ein Aussehen für Menschen und Wayland ohne Drama.

## Vier Themes, vier Systeme

Den Wechsel habe ich genutzt, um ein ruhendes Projekt fertigzumachen:
**vier Themes für Cinnamon 6.8**, jedes nach einem anderen Betriebssystem.
Es sind echte Themes, keine Hintergrundbilder. Sie ändern Fenster, Leiste,
Knöpfe, Menüs, GTK 3.24, GTK 4 (hell und dunkel) und libadwaita 1.5, 1.7 und
1.9.

| Theme | Basis | Was es bringt |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | Feine Streifen, blaue Gel-Knöpfe, Gumdrops und Glasfenster |
| **OS X Yosemite** | OS X 10.10 | Flach und leicht, durchsichtige Leisten und das Blau #2975E9 |
| **Unity 7** | Ubuntu | Dunkle Leiste, Starter links und das Orange von Ubuntu |
| **Windows Vista** | Windows Vista | Aero Glass, petrolfarbener Rand und glänzende Knöpfe |

Die Installation ist einfach: das Zip aus dem Release herunterladen und nach
`~/.themes` entpacken oder das Repository direkt dorthin klonen. Danach in den
Einstellungen unter Themes auswählen. Da Cinnamon 6.8 das von Mint 27 ist,
öffnen alle vier in der neuen Version sauber.

## Ein Beispiel dazu

Ich habe eine Seite mit einem Live-Beispiel der vier gebaut: Klicke auf die
Reiter und sieh Leiste, Fenster und Knöpfe von jedem, nur mit CSS gebaut, ohne
Bilder und ohne JavaScript.

- Beispiel: [floatingskies.github.io/float-on-trails/temas](https://floatingskies.github.io/float-on-trails/temas)
- Code: [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard),
  [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite),
  [Unity 7](https://github.com/floatingskies/Unity-7),
  [Windows Vista](https://github.com/floatingskies/Windows-Vista)

Auch der Blog hat neue Kleidung: Diese Seite nutzt jetzt ein Aussehen nach
Vorbild von Aqua, mit Streifen, Gel-Knöpfen und blauer Leiste. Es ist die
gleiche Idee wie beim Leopard-Theme, nur für das Web.

## Wie es für mich weitergeht

Mint 27 bleibt. Der Desktop ist vorhersehbar, Wayland läuft und die Themes
sind meine. Wenn die stabile Fassung Ende des Jahres kommt, aktualisiere ich,
ohne etwas von dem zu ändern, was schon hier ist.

Vier Systeme, vier Themes, ein Desktop.
