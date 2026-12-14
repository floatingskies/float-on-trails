---
title: "Was ich gerade mache: Dezember 2026"
date: "2026-12-13"
leitura: 6
tags: [persönlich, projekte, rückblick]
summary: "Frameworks, Themes, Radio im Terminal und Werkzeuge ohne Konto. Ein Bild davon, wie ich arbeite, wenn niemand etwas verlangt."
---

Jemand fragte mich diese Woche, was ich den ganzen Tag mache. Die kurze Antwort
ist "Computerzeug". Die lange Antwort ist dieser Beitrag.

Ich baue in Serie. Das ist keine Eile, so denke ich: Eine Idee zieht die nächste,
und jedes kleine Projekt löst ein Stück des nächsten. Der Dezember war ein Monat
des Abschließens: Ich beendete Dinge, die monatelang offen waren, und begann
weniger als ich wollte.

## Die zwei Frameworks

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) hat am
meisten Zeit genommen. Die Idee ist einfach und stur: Eine Seite ist ein Ordner
mit Konventionen, kein Stapel Konfiguration. Dasselbe Design gibt es zweimal, in
Python und in Rust, weil ich beweisen wollte, dass die Idee nicht von der Sprache
abhängt.

Diesen Monat bekam der Leitfaden sechs Sprachen, eine Sitemap, `robots.txt` und
Entwürfe. Ich änderte auch den Entwicklungsserver: Er sendet jetzt
Sicherheitsheader und tut nicht so, als wäre er ein Produktionsserver. Ein
kleines Detail, aber genau die Art, die "läuft auf meiner Maschine" von "ich
vertraue dem" trennt.

Der Teil, den niemand sieht: Ich schreibe die Dokumentation, bevor ich die Arbeit
für fertig halte. Wenn ich eine Entscheidung nicht in drei Absätzen erklären
kann, ist die Entscheidung noch falsch.

## Die Themes

Ich veröffentlichte eine Familie von Themes für Omarchy. Aqua Ink, Jellypine
Night, MangoPi, Quatre, Breath of the Wild, Tokyo Night++, Adventure Time,
Omakase. Jedes entsteht aus einer Palette und einer Regel: eine Akzentfarbe,
genug Kontrast, und alles aus einer `colors.toml` erzeugt.

Ein Theme ist Design, aber auch Verteilung. Ein schönes Theme, das nur im
Screenshot existiert, stirbt in einer Woche. Deshalb hat jedes Repository einen
Installationsbefehl, eine Vorschau und ein Update.

## Das Radio

[Mangoamp](https://github.com/floatingskies/mangoamp) ist das neueste Projekt:
ein Radio-Player für das Terminal, in Go, mit 14 Live-Sendern. Es bleibt den
ganzen Tag offen, während ich schreibe. Es hat einen "ON AIR"-Bildschirm, ein
tanzendes Spektrum und eine Laufschrift mit dem aktuellen Titel.

Ich baute es, weil ich Musik wollte, ohne Browser zu öffnen, ohne Login und ohne
eine 300-MB-Electron-App für einen 128-kbps-Stream.

## Die Werkzeuge

[Float Suite](https://arikcnovais.github.io/float-suite/) wuchs über den Plan
hinaus. Es wurde ein Web-Werkzeugkasten für kreative und akademische Menschen:
Text, Bild, Notizen, Rechnen. Kein Konto, keine Cloud, kein Tracker. Was du
tippst, bleibt im Browser.

Und [Arcana Linux](https://floatingskies.github.io/arcana-linux/) läuft weiter:
PikaOS-Pakete für `x86-64-v2` neu gebaut, damit eine alte Maschine nicht mit
`SIGILL` stirbt. Das Projekt brachte mir am meisten über den langweiligen und
nötigen Teil bei: das Paketieren.

## Was draußen blieb

Eine ehrliche Liste dessen, was ich nicht tat:

- Ich schrieb nicht den Paginierungsbeitrag, den ich mir versprach.
- Ich beendete den Karten-Editor von Surfn nicht.
- Ich reparierte das Backup-Skript nicht, das im Oktober brach.
- Ich beantwortete nicht alle Float-Suite-Issues. Ich werde es tun.

Ich bin in der integrierten Oberstufe mit IT am IFRO, in Präsenz, und ich
schließe schon ab: Ich bin direkt durchgekommen. Danach will ich in ADS
weitergehen, Systemanalyse und -entwicklung. Der Präsenzunterricht kürzt meine
Zeit für Issues und Builds im Morgengrauen, und ich weiß, dass diese Zeit
temporär ist. Deshalb dokumentiere ich: Das nächste Ich ohne Zeit wird es
brauchen.

## Der Faden, der alles verbindet

Sieht man die Liste an, ist das Muster klar: Ich baue Werkzeuge, die keine
Erlaubnis verlangen. Kein Konto, kein Abo, keine Telemetrie, kein Server
dazwischen. Die Software läuft auf der Maschine der Person und die Daten bleiben
dort.

Das ist kein Kreuzzug gegen Firmen. Es ist eine Entscheidung über Kosten. Jeder
Login ist eine Tür, die schließen kann. Jeder Server ist ein Konto, das enden
kann. Ein Ordner statischer Dateien und ein kleines Programm leben länger als das
Geschäftsmodell, das sie schuf.

Wer folgen will: Die Repositories sind alle auf
[GitHub](https://github.com/floatingskies). Der nächste Beitrag sollte über
Mangoamp gehen; es verdient einen eigenen Text.
