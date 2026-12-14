---
title: "Paketieren ist die Arbeit, die niemand sieht"
date: "2026-11-30"
leitura: 6
tags: [linux, debian, paketierung, verteilung]
summary: "Arcana Linux, Floatfin und Dotfiles: der Teil des Projekts, der nie im Screenshot erscheint, aber entscheidet, ob es auf dem Rechner eines anderen landet."
---

Es gibt einen Schritt in jedem Softwareprojekt, über den niemand spricht: es
installierbar machen. Er trennt "schau, was ich gebaut habe" von "schau, was du
benutzen kannst".

Ich verbrachte einen großen Teil des Jahres damit.

## Arcana Linux

Arcana ist ein Desktop für alte 64-Bit-PCs: Debian sid mit PikaOS-Paketen, für
`x86-64-v2` neu gebaut.

Dieses Detail ist das ganze Projekt. PikaOS kompiliert für `x86-64-v3`, was AVX2,
FMA und BMI verlangt. Ein Intel Sandy Bridge hat das nicht. Das Programm startet
und stirbt mit `SIGILL`, dem verwirrendsten Fehler für jemanden, der nur einen
Browser öffnen wollte.

Also baut Arcana jedes Paket für v2 neu, prüft die CPU vor der Installation und
stoppt, bevor es die Platte berührt. Es nutzt Calamares, GRUB auf UEFI und BIOS,
und hat eine eigene Identität: Name, Logo, Farbe, Hintergrundbild. Das
PikaOS-Paket bleibt da, mit seiner Lizenz.

Nach dem ersten Login aktualisiert `arcana-welcome`, installiert Software,
richtet Flathub ein und zeigt Hilfe. Einmal. Das war es.

Und vor jedem Push:

```bash
v2/ci/preflight.sh
```

Das Skript prüft Marke, Rezept, Hintergrundbild und einiges, das ich vergesse. Ein
Prüfskript ist keine Bürokratie. Es ist Gedächtnis.

## Floatfin

Floatfin ist das andere Ende: ein atomares Fedora-Image, Budgie- und
MacBook-Edition, Fuchswappen und eine CLI namens `float`. Die Idee ist die gleiche
wie bei Arcana mit anderer Basis: ein System, das beim Update nicht bricht, mit
einer Identität, die nicht nur ein getauschtes Theme ist.

Ein atomares Image ändert die Logik. Du reparierst das System nicht vor Ort,
sondern baust ein anderes Image. Das ist gut für den Rechner eines anderen und
nervig für den, der entwickelt. Ich habe den Handel angenommen.

## Dotfiles und NixOS

Ich halte Desktop-Konfiguration auch in Nix: `kde-nix`, `swayhome-nix` und
`omadeb-dotfiles`, das einen Tokyo-Night-Desktop auf Debian GNOME ohne `sudo`
installiert.

Nix löst Reproduzierbarkeit und kassiert mit einer Lernkurve. Die Konfiguration
von Null zu schreiben ist leicht. Zu erklären, warum sie funktioniert, ist die
Arbeit.

## Was Paketieren lehrt

- **Nutzer lesen keine Logs.** Wenn die Installation scheitert, muss die Meldung
  sagen, was zu tun ist, nicht wo die Zeile liegt.
- **Eine Abhängigkeit ist ein Vertrag.** Eine Bibliothek zu aktualisieren kann den
  Rechner von jemandem brechen, den du nie triffst.
- **Testen auf alter Hardware ist Pflicht.** Ein Emulator gibt kein echtes
  `SIGILL`.
- **Dokumentation gehört zum Paket.** Ohne Installationsseite existiert das
  Projekt für den, der jetzt kommt, nicht.

Über glibc, ABI und CPU lernte ich mehr aus Build-Logs als in jeder Stunde. Es ist
nicht schön. Es ist nützlich.

## Eine Meinung

Eine Distribution ist kein Hintergrundbild mit Namen. Sie ist eine Entscheidung
darüber, was bricht, für wen, und mit welcher Fehlermeldung. Wer nur das Theme
tauscht und es Distribution nennt, macht ein Theme — was auch gilt, aber eine
andere Arbeit ist.

Die unsichtbare Arbeit will ich weiter machen. Wenn sie gut ist, merkt sie
niemand. Genau das ist der Punkt.

Repositories:
[Arcana](https://github.com/floatingskies/arcana-linux),
[Floatfin](https://github.com/floatingskies/floatfin),
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles).
