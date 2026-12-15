---
title: "Float Suite und Software, die kein Konto verlangt"
date: "2026-12-04"
leitura: 6
tags: [web, privatsphäre, werkzeuge, javascript]
summary: "Ein Werkzeugkasten, der im Browser läuft und nichts an einen Server schickt. Über local-first, Arbeitsbereichsprofile und was ich beim Einsatz von KI-Hilfe ohne ausgelagerte Architektur gelernt habe."
---

[Float Suite](https://floatingskies.github.io/float-suite/) begann als Übung: Ich
wollte reines HTML, CSS und JavaScript testen, ohne Framework, ohne Build und
ohne Abhängigkeit. Es wurde ein großes Programm, mit Issues von Leuten, die ich
nicht kenne und die Verbesserungen wollen.

Heute ist es ein Werkzeugkasten für kreative und akademische Arbeit: Text, Bild,
Notizen, Rechnen und Beats. Was du tippst, bleibt im Browser. Kein Login, keine
Cloud, keine Werbung, kein Tracker.

## Die Entscheidung, die das Projekt bestimmt

Jedes Konvertierungswerkzeug im Web will ein Konto. Eine Datei an einen
unbekannten Server schicken, warten, herunterladen und noch Werbung sehen — für
eine Aufgabe, die der Browser selbst macht. Das wollte ich nicht in meinem Alltag,
also habe ich es nicht in mein Programm eingebaut.

Was das kostet:

- Ohne Konto gibt es keine "Dateien in der Cloud". Es gibt einen offenen Tab.
- Die Sicherung ist Sache der Nutzerin. Die App warnt, sie löst es nicht.
- Ohne Server gibt es keine Auswertung. Ich weiß nicht, wie viele Leute es
  nutzen.

Was das bringt:

- Es läuft nach dem ersten Laden offline.
- Es öffnet auf alten Rechnern.
- Niemand muss mir vertrauen, um ein Dokument aufzubewahren.

## Arbeitsbereichsprofile

Am meisten freut mich der Teil, den fast niemand sieht: Jede App hat einen
Knopf für **Workspace profile**, auch auf `Ctrl+Shift+P`. Du wählst das Programm,
das du kennst, und die Oberfläche ändert sich.

| App | Profile |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

Das Profil ändert Layout-Tokens, sichtbare Paneele und Tastenkürzel. Es ändert
nicht das Dokument. Das ist der Unterschied zwischen Anpassung und Unordnung: Die
Person ändert das Werkzeug nach ihrer Gewohnheit, nicht den Inhalt.

## Architektur, kurz

Die 5.x-Basis ist in `docs/architecture-5x.md` dokumentiert. Was zählt:

- **Gemeinsame Tokens** — Farbe, Abstand und Schrift an einem Ort.
- **Befehlsregister und Aktionsbus** — jeder Knopf ruft dieselbe Schicht, so tun
  Kürzel, Menü und Palette dasselbe.
- **Arbeitsbereichseinstellungen** — das Profil sind Daten, kein Code.
- **Layout-Haken** — das Preset passt den Bildschirm an, ohne HTML zu doppeln.

Nichts davon ist meine Erfindung. Es ist das Minimum, damit ein großes Programm
kein Spaghetti wird. Der Unterschied ist, dass ich es in eine Datei schreibe,
bevor ich den Code schreibe.

## KI-Einsatz, ehrlich

Ich habe in Teilen von Float Suite Hilfe von Sprachmodellen genutzt. Das README
sagt es und ich sage es hier noch einmal. Das Werkzeug hilft bei repetitive CSS
und erinnert an API-Details. Es entscheidet nicht über Architektur, testet nicht
im Browser der Nutzerin und weiß nicht, warum das Photopea-Profil ein Paneel
weniger braucht.

Das echte Risiko ist nicht die KI. Es ist, nicht zu verstehen, was in der Datei
gelandet ist. Wenn ich eine Funktion nicht erklären kann, fliegt sie raus oder
wird neu geschrieben.

## Was offen ist

- Den Import großer Dateien verbessern, ohne den Tab einzufrieren.
- Den Druckmodus fertigstellen.
- Die offenen Issues beantworten. Leute warten.

Der Code liegt auf
[floatingskies/float-suite](https://github.com/floatingskies/float-suite). Es ist
HTML, CSS und JavaScript. Kein `npm install`. Öffne die Datei und es läuft.
