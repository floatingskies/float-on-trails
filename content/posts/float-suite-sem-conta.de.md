---
title: "Float Suite und Software, die kein Konto verlangt"
date: "2026-12-04"
leitura: 7
tags: [web, datenschutz, werkzeuge, javascript]
summary: "Ein Werkzeugkasten, der im Browser läuft und nichts an einen Server schickt. Über lokal zuerst, Workspace-Profile und was ich lernte, als ich KI-Hilfe nutzte, ohne die Architektur auszulagern."
---

[Float Suite](https://arikcnovais.github.io/float-suite/) begann als Übung: Ich
wollte reines HTML, CSS und JavaScript testen. Kein Framework, kein Build, keine
Abhängigkeit. Es wurde ein großes Programm, mit Issues von Menschen, die ich nicht
kenne und die Verbesserungen verlangen.

Heute ist es ein Werkzeugkasten für kreative und akademische Menschen: Text, Bild,
Notizen, Rechnen. Was du tippst, bleibt im Browser. Kein Login, keine Cloud, keine
Werbung, kein Tracker.

## Die Entscheidung, die das Projekt bestimmt

Jedes Umrechnungswerkzeug im Web will ein Konto. Eine Bilddatei an einen fremden
Server schicken, warten, herunterladen und dazu Werbung sehen — für eine Aufgabe,
die der Browser selbst kann. Das wollte ich im Alltag nicht, also setzte ich es
nicht in mein Programm.

Was es kostet:

- Ohne Konto gibt es kein "deine Dateien in der Cloud". Es gibt einen offenen Tab.
- Das Backup ist Sache der Person. Die App warnt, löst es aber nicht.
- Ohne Server gibt es keine Analyse. Ich weiß nicht, wie viele Menschen es nutzen.
  Ich lernte, damit zu leben.

Was es bringt:

- Es läuft offline nach dem ersten Laden.
- Es öffnet auf einem alten Rechner.
- Niemand muss mir vertrauen, um ein Dokument zu verwahren.

## Workspace-Profile

Am stolzesten bin ich auf den Teil, den fast niemand sieht: Jede App hat einen
Knopf **Workspace profile**, auch auf `Ctrl+Shift+P`. Du wählst das Programm, das
du schon kennst, und die Oberfläche ändert sich.

| App | Profile |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |

Das Profil ändert Layout-Werte, sichtbare Panels und Tastenkürzel. Es ändert nicht
das Dokument. Das ist der Unterschied zwischen Anpassung und Unordnung: Die Person
ändert das Werkzeug für ihre Gewohnheit, nicht den Inhalt.

## Architektur, kurz

Die 5.x-Basis ist in `docs/architecture-5x.md` beschrieben. Was zählt:

- **Gemeinsame Werte** — Farbe, Abstand und Schrift an einem Ort.
- **Befehlsregister und Aktionsbus** — jeder Knopf ruft dieselbe Schicht, so tun
  Kürzel, Menü und Palette dasselbe.
- **Workspace-Einstellungen** — das Profil ist Daten, nicht Code.
- **Layout-Haken** — die Vorgabe passt den Bildschirm an, ohne HTML zu doppeln.

Nichts davon ist meine Erfindung. Es ist das Minimum, damit ein großes Programm
kein Spaghetti wird. Der Unterschied ist, dass ich es in eine Datei schreibe, bevor
ich den Code schreibe.

## KI-Nutzung, ehrlich

Ich nutzte Hilfe von Sprachmodellen in Teilen von Float Suite. Die README sagt es
und ich wiederhole es hier. Das Werkzeug hilft bei wiederholendem CSS und beim
Erinnern an API-Details. Es entscheidet keine Architektur, testet nicht im Browser
der Person und weiß nicht, warum das Photopea-Profil ein Panel weniger braucht.

Das echte Risiko ist nicht, KI zu nutzen. Es ist, nicht zu verstehen, was in der
Datei blieb. Wenn ich eine Funktion nicht erklären kann, fliegt sie raus oder wird
neu geschrieben.

## Was offen ist

- Große Dateien importieren, ohne den Tab einzufrieren.
- Den Druckmodus fertigstellen.
- Die offenen Issues beantworten. Menschen warten.

Der Code liegt auf
[floatingskies/float-suite](https://github.com/floatingskies/float-suite). Es ist
HTML, CSS und JavaScript. Kein `npm install`. Datei öffnen und es läuft.
