---
title: "Quiet ist gewachsen: Anrufblocker mit echten Regeln"
date: "2026-12-09"
leitura: 5
tags: [android, kotlin, privatsphäre, werkzeuge]
summary: "Die App ist nicht mehr nur eine Whitelist. Sie bekam Nachtmodus, Pause, Vorwahl-Blockierung, durchsuchbaren Verlauf und CSV-Export."
---

Im Juli habe ich über [Quiet](https://github.com/floatingskies/quiet)
geschrieben, eine Android-App, die Anrufe per Whitelist blockiert. Die Idee ist
gleich geblieben: Steht die Nummer nicht auf der Erlaubnisliste, klingelt das
Telefon nicht.

Was sich geändert hat, ist der Rest. Eine Whitelist allein war zu streng.
Manchmal wartet man auf einen Anruf von einer neuen Nummer, manchmal will man
nur nachts Ruhe, manchmal will man eine ganze Vorwahl sperren und nicht jede
Nummer. Also ist die App gewachsen.

## Was neu ist

- **Geplanter Nachtmodus**, mit Prüfung des Zeitfensters.
- **Temporäre Pause** für 1, 8 oder 24 Stunden, mit automatischer Rückkehr.
- **Blockieren nach Vorwahl oder Präfix**, um eine ganze Region zu stoppen.
- **Blockieren privater und internationaler Anrufe**, jeweils mit eigenem
  Schalter.
- **Eine Sperrliste**, die die Vertrauensliste schlägt.
- **Notfall-Ausnahme.** 190, 192, 193, 197, 112 und 911 kommen durch, wenn du
  sie einschaltest.
- **Häufiger Anrufer.** Ab drei Versuchen markiert die App die Nummer.
- **Durchsuchbarer lokaler Verlauf**, mit Datumsfilter, und **CSV-Export**.
- **Sicherung und Wiederherstellung als JSON**, ohne vorhandene Kontakte zu
  überschreiben.
- **Kontaktimport mit einem Tipp.**
- Helles, dunkles oder System-Theme, mit Material-Design-3-Oberfläche.

## Die Whitelist bleibt im Zentrum

Nichts davon ändert die Hauptregel: Stille ist der Standard, und nur Wichtiges
kommt durch. Die neuen Optionen sind für die Ausnahme da, nicht um die App in
eine endlose Einstellungsseite zu verwandeln. Wer nur Stille will, installiert
sie, importiert die Kontakte und vergisst sie.

Eine Entscheidung habe ich behalten: Eine leere Liste blockiert alles. Das ist
unheimlich, und es ist richtig. Wenn du die Liste nicht gebaut hast, erfindet
die App keine.

## Der ehrliche Preis

Quiet wird noch als Debug-APK verteilt. Das heißt:

- Es ist in keinem Store.
- Builds verschiedener CI-Läufe können verschiedene Signaturen haben; du musst
  vielleicht vor dem Update deinstallieren.
- Es gibt keinen Abgleich zwischen Geräten. Die Liste bleibt auf dem Telefon.

Für das, was die App tut, ist mir das lieber. Ein Anrufblocker mit Konto und
Cloud wäre ein Blocker, der deine Kontakte woanders aufbewahrt.

## Projektseite

Quiet hat eine Seite unter
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet) bekommen,
mit Beschreibung, Bildschirmfotos und dem Link zum neuesten APK. Das APK direkt
auf GitHub zu veröffentlichen löste die Verteilung; die Seite löste die Frage,
was das Projekt eigentlich ist.

## Was kommt

- Den Nachtmodus mit dem Systemwecker auf verschiedenen Telefonen testen.
- Den Import von Nummern mit seltsamer Formatierung verbessern.
- Einen signierten Build veröffentlichen, damit Updates kein Deinstallieren
  brauchen.

Der Code liegt auf [floatingskies/quiet](https://github.com/floatingskies/quiet).
Es ist Kotlin, ohne Werbung, ohne Paywall und ohne Tracking.
