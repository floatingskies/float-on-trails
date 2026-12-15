---
title: "Android ohne Lärm: Quiet und NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privatsphäre]
summary: "Ein Anrufblocker mit Whitelist und ein Hosentaschen-Notizbuch. Zwei Apps, die es gibt, weil das Handy mir dienen soll und nicht umgekehrt."
---

Mein Handy ist ein lauter Ort geworden. Roboteranrufe, Spam, Betrug, eine
unbekannte Nummer um sieben Uhr abends. Die Antwort des Marktes ist eine App,
die jede Berechtigung verlangt, Werbung zeigt und deine Kontakte auf einen
Server schickt.

Ich habe das Gegenteil gemacht.

## Quiet

**Quiet** blockiert unerwünschte Anrufe mit einer Whitelist: Steht die Nummer
nicht in den erlaubten Kontakten, endet der Anruf, ohne Klingeln und ohne
Benachrichtigung.

Wichtig ist das Modell. Es ist keine Sperrliste, die du immer weiter fütterst,
sondern eine Erlaubnisliste. Stille ist der Standard, und nur Wichtiges kommt
durch. Drei Gründe:

- **Betrug wechselt die Nummer.** Eine Sperrliste läuft hinterher, eine
  Whitelist nicht.
- **Eine unbekannte Nummer ist selten dringend.** Wer dich braucht, nutzt einen
  anderen Weg.
- **Weniger Entscheidungen.** Es gibt kein "Soll ich blockieren?". Es ist schon
  blockiert.

Quiet ist kostenlos, ohne Werbung, ohne Paywall und ohne Tracking. Es ist eine
Kotlin-App, quelloffen, mit dem APK in den
[GitHub](https://github.com/floatingskies/quiet)-Releases.

Der Preis ist ehrlich: Ein Anruf von einer neuen Nummer wird blockiert. Das ist
die Funktion, nicht der Fehler. Wer jeden Anruf annehmen muss, ist nicht die
Zielgruppe.

## NoteFlow

**NoteFlow** ist eine App für Notizen, Skizzen und Tagebuch, ebenfalls in
Kotlin. Sie existiert, weil eine App, die für zwei Zeilen ein Konto verlangt,
einfach absurd ist.

Am Handy zu schreiben sollte wie auf Papier sein: auf, schreiben, zu. Kein
erzwungener Abgleich, kein Abo, kein "Upgrade zum Exportieren".

## Was beide teilen

- **Lokal zuerst.** Die Daten bleiben auf dem Gerät.
- **Kein Konto.** Keine Anmeldung, kein Login, kein Profil.
- **Eine Aufgabe.** Quiet blockiert; NoteFlow notiert. Kein "Super-App".
- **Offener Code.** Man kann ihn lesen, bauen und ändern.

## Was ich von Android gelernt habe

Berechtigung ist Design. Jede Berechtigung, die eine App verlangt, ist ein
Versprechen an die Person, die sie benutzt. Eine App, die Kontakte, Telefon,
Speicher und Standort braucht, um zu funktionieren, verdient kein Vertrauen.

Ich habe auch gelernt, dass das System kleine Apps nicht mag: Ein SDK-Update
bricht etwas, der Hersteller beendet Hintergrundprozesse, der Store nimmt eine
Gebühr. Das APK direkt auf GitHub zu veröffentlichen löst die Verteilung und
gibt die Kontrolle zurück.

## Der Standard, den ich will

Software sollte verschwinden, wenn sie nicht benutzt wird. Quiet taucht nicht
auf. NoteFlow öffnet sich, wenn ich es rufe.

Das ist alles, was ich von einer Handy-App verlange.
