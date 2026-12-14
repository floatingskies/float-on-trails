---
title: "Quiet ist gewachsen: Anrufsperre mit echten Regeln"
date: "2026-12-09"
leitura: 6
tags: [android, kotlin, datenschutz, werkzeuge]
summary: "Die App ist nicht mehr nur eine Whitelist. Sie bekam Nachtmodus, Pause, Sperre nach Vorwahl, durchsuchbaren Verlauf und CSV-Export."
---

Im Juli schrieb ich über [Quiet](https://github.com/floatingskies/quiet), eine
Android-App, die Anrufe per Whitelist blockiert. Die Idee bleibt: Steht die Nummer
nicht auf der Erlaubnisliste, klingelt es nicht.

Geändert hat sich, dass die Whitelist allein zu hart war. Manchmal wartest du auf
einen Anruf von einer neuen Nummer. Manchmal willst du nur nachts Ruhe. Manchmal
willst du eine ganze Vorwahl sperren, nicht jede Nummer.

Also wuchs die App. Dieser Beitrag handelt davon.

## Was dazukam

- **Geplanter Nachtmodus.** Du wählst die Zeiten, und die App blockiert nachts
  alles, mit Prüfung des Zeitraums.
- **Kurze Pause** für 1, 8 oder 24 Stunden, mit automatischer Rückkehr.
- **Sperre nach Vorwahl oder Präfix.** Du kannst eine ganze Region sperren.
- **Sperre privater und internationaler Anrufe**, jede mit eigener Option.
- **Eine Sperrliste**, die über der Vertrauensliste steht.
- **Notfall-Ausnahme.** 190, 192, 193, 197, 112 und 911 kommen durch, wenn du die
  Option anschaltest.
- **Häufiger Anrufer.** Drei Versuche oder mehr und die App markiert die Nummer.
- **Durchsuchbarer lokaler Verlauf**, mit Filtern nach Zeitraum, und **CSV-Export**.
- **JSON-Sicherung und Wiederherstellung**, ohne vorhandene Kontakte zu ersetzen.
- **Kontaktimport** mit einem Tippen.
- Helles, dunkles oder System-Theme, und eine Oberfläche in Material Design 3.

## Die Whitelist bleibt das Zentrum

Nichts davon ändert die Hauptregel. Die Vorgabe ist Stille; was zählt, kommt durch.

Die neuen Optionen sind für den Ausnahmefall da, nicht um eine App mit endlosen
Einstellungen zu werden. Wer nur Stille will, installiert, importiert Kontakte und
vergisst es.

Eine Entscheidung behielt ich: Eine leere Liste blockiert alles. Es ist
beängstigend, und es ist richtig. Wer die Liste nicht baut, bekommt keine
erfundene.

## Der ehrliche Preis

Die App kommt weiter als Debug-APK. Das heißt:

- Sie ist in keinem Store.
- Builds aus verschiedenen CI-Läufen können verschiedene Signaturen haben, also
  musst du vor einem Update vielleicht deinstallieren.
- Es gibt keine Synchronisierung zwischen Geräten. Die Liste bleibt im Telefon.

Für das, was die App tut, ist mir das lieber so. Ein Anrufblocker mit Konto und
Cloud wäre ein Blocker, der deine Kontakte woanders aufbewahrt.

## Projektseite

Quiet bekam eine Seite unter
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet). Sie hat
eine Beschreibung, Bilder und den Link zur neuesten APK.

Die APK direkt auf GitHub zu veröffentlichen löste die Verteilung, aber ohne Seite
wirkte das Projekt verlassen. Jetzt gibt es einen Ort zum Hinschicken, wenn jemand
fragt, was es ist.

## Was als Nächstes kommt

- Den Nachtmodus mit dem Systemwecker auf verschiedenen Geräten testen.
- Den Import von Nummern mit seltsamer Formatierung verbessern.
- Eine signierte Fassung veröffentlichen, damit Updates ohne Deinstallation gehen.

Der Code ist auf [floatingskies/quiet](https://github.com/floatingskies/quiet).
Es ist Kotlin, ohne Werbung, ohne Paywall und ohne Tracking.
