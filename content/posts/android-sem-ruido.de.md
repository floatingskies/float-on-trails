---
title: "Android ohne Lärm: Quiet und NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, datenschutz]
summary: "Ein Anrufblocker mit Whitelist und ein Taschennotizbuch. Zwei Apps, die es gibt, weil das Handy mir dienen soll und nicht umgekehrt."
---

Mein Handy wurde ein lauter Ort. Roboteranrufe, Spam, Betrug, unbekannte Nummer um
19 Uhr. Die Antwort des Markts ist eine App, die alle Berechtigungen verlangt,
Werbung zeigt und deine Kontakte an einen Server schickt.

Ich habe das Gegenteil gemacht.

## Quiet

**Quiet** blockiert unerwünschte Anrufe mit einer Whitelist: Steht die Nummer
nicht in den erlaubten Kontakten, endet der Anruf, ohne Alarm und ohne
Benachrichtigung.

Wichtig ist das Modell. Es ist keine Sperrliste, die du ewig fütterst. Es ist eine
Erlaubnisliste. Die Vorgabe ist Stille; was zählt, kommt durch.

Warum eine Whitelist:

- **Betrug wechselt die Nummer.** Eine Sperrliste läuft hinterher. Eine Whitelist
  nicht.
- **Eine unbekannte Nummer ist selten dringend.** Wer dich braucht, nutzt einen
  anderen Weg.
- **Weniger Entscheidungen.** Es gibt kein "Sperre ich das?". Es ist schon
  gesperrt.

Das Projekt ist kostenlos, ohne Werbung, ohne Paywall und ohne Datenverfolgung.
Es ist eine Kotlin-App, mit offenem Code und einer APK in den Releases.

Der ehrliche Preis: Ein Anruf von einer neuen Nummer wird blockiert. Das ist die
Funktion, nicht der Fehler. Wer von jeder Nummer erreichbar sein muss, ist nicht
die Zielgruppe.

## NoteFlow

**NoteFlow** ist eine App für Notizen, Skizzen und Tagebuch. Auch in Kotlin. Es
gibt sie, weil eine App zu öffnen, die für zwei Zeilen ein Konto verlangt, absurd
ist.

Auf dem Handy zu schreiben sollte wie auf Papier sein: öffnen, schreiben,
schließen. Keine erzwungene Synchronisierung, kein Abo, kein "Upgrade zum
Exportieren".

## Was beide teilen

- **Lokal zuerst.** Die Daten bleiben auf dem Gerät.
- **Kein Konto.** Keine Anmeldung, kein Login, kein Profil.
- **Eine Aufgabe.** Quiet blockiert. NoteFlow schreibt. Keine "Super-App".
- **Offener Code.** Du kannst ihn lesen, bauen und ändern.

## Was Android mich lehrte

Eine Berechtigung ist Design. Jede Berechtigung der App ist ein Versprechen an die
Person. Eine App, die für ihre Arbeit Kontakte, Telefon, Speicher und Standort
verlangt, verdient schlicht kein Vertrauen.

Ich lernte auch, dass das System kleine Apps schlecht behandelt: Ein SDK-Update
zerbricht den Build, der Hersteller beendet Hintergrundprozesse, der Store nimmt
Gebühren. Eine APK direkt auf GitHub zu veröffentlichen löst die Verteilung und
gibt die Kontrolle zurück.

## Das Muster, das ich will

Software soll verschwinden, wenn sie nicht benutzt wird. Quiet taucht nicht auf.
NoteFlow öffnet sich, wenn ich rufe.

Das ist alles, was ich von einer Handy-App verlange.
