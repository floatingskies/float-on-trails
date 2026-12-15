---
title: "Paketieren ist die Arbeit, die niemand sieht"
date: "2026-11-30"
leitura: 5
tags: [linux, fedora, paketierung, distribution]
summary: "Floatblue, Dotfiles und atomare Images: der Teil eines Projekts, der nie im Screenshot auftaucht, aber entscheidet, ob es auf dem Rechner eines anderen installiert."
---

Einen Schritt in Software erwähnt fast niemand: dafür sorgen, dass sie sich
installieren lässt. Dieser Schritt trennt "schau, was ich gemacht habe" von
"schau, was du benutzen kannst". Ich habe den Großteil des Jahres darin
verbracht.

## Float Labs und Floatblue

[Float Labs](https://github.com/float-labs-devel) ist das Labor, in dem diese
Arbeit lebt. Das Projekt im Einsatz ist **Floatblue**: ein Fedora-Atomic-Image,
gebaut mit BlueBuild, mit GNOME auf Bluefin DX, den GTK4-Apps des Labors und
`yogurt`, der Kommandozeile des Systems. Kifloat (KDE Plasma) und CoreFloat
(Server) sind geplant.

Atomare Images ändern die Logik. Du reparierst das System nicht an Ort und
Stelle, du baust ein anderes Image. Für einen fremden Rechner ist das
großartig: Geht ein Update schief, gehst du einfach zurück. Für die Entwicklung
ist es härter: Der Test endet nicht beim Build, er endet auf dem echten Rechner.
Ich habe den Deal akzeptiert.

Das Labor hat keine Firma, keine Sponsoren und keine Werbung. Es ist ein
Maintainer und ein Hardware-Bericht von dem, der auftaucht. Die Seite ist
[float-labs-devel.github.io](https://float-labs-devel.github.io/).

## Dotfiles und Nix

Ich halte auch Desktop-Konfiguration in Nix: `kde-nix`, `swayhome-nix` und
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles), das einen
Tokyo-Night-Desktop auf Debian GNOME ohne `sudo` einrichtet, für einen Rechner,
der nicht meiner ist.

Nix löst Reproduzierbarkeit und kostet eine Lernkurve. Die Konfiguration von
vorn zu schreiben ist leicht; zu erklären, warum sie funktioniert, ist die
Arbeit.

## Was Paketieren lehrt

- **Nutzer lesen kein Log.** Scheitert die Installation, muss die Meldung sagen,
  was zu tun ist, nicht wo die Zeile steht.
- **Eine Abhängigkeit ist ein Vertrag.** Ein Bibliotheks-Update kann den Rechner
  von jemandem brechen, den du nie triffst.
- **Alte Hardware ist Pflicht.** Ein Emulator gibt nicht den echten Fehler; ein
  Rechner mit 3 bis 4 GB schon.
- **Dokumentation gehört zum Paket.** Ohne Installationsseite existiert das
  Projekt nicht für den, der jetzt kommt.

Über Kernel, Treiber und atomare Updates habe ich mehr aus Build-Logs gelernt
als in jeder Vorlesung. Es ist nicht schön. Es ist nützlich.

## Eine Meinung

Eine Distro ist kein Hintergrundbild mit Namen. Sie ist eine Entscheidung
darüber, was kaputtgeht, für wen und mit welcher Fehlermeldung. Wer nur das
Theme wechselt und es Distro nennt, macht ein Theme — was auch gilt, aber eine
andere Arbeit ist.

Die unsichtbare Arbeit ist das, was ich weiter machen will. Wenn sie gut gemacht
ist, merkt sie niemand. Genau das ist der Punkt.
