---
title: "Mangoamp, Float Suite und der erste PR von jemand anderem"
date: "2026-12-14"
leitura: 6
tags: [go, web, terminal, werkzeuge]
summary: "Das Terminal-Radio bekam Farbthemen, 44 Sender und eine Website. Float Suite bekam Arbeitsbereich-Profile und MangoLoops. Und der erste Pull Request von einer anderen Person kam an."
---

Der Dezember war ein Monat zum Aufräumen. Ich beendete halbfertige Funktionen,
veröffentlichte die Mangoamp-Website und übersetzte den ganzen Blog. Aber der
Teil, der mir am meisten bedeutete, war nicht von mir: der erste Pull Request
einer anderen Person in einem meiner Projekte.

## Der PR, der nicht meiner war

[narayanls](https://github.com/narayanls) öffnete
[PR #1](https://github.com/floatingskies/mangoamp/pull/1) in Mangoamp. Es war
keine Komma-Korrektur. Es war ein vollständiges Farbsystem.

Was sie lieferte:

- **Sieben fertige Themen:** `mango`, `wallpaper`, `terminal`, `catppuccin`,
  `gruvbox`, `nord` und `tokyo-night`. Jedes mit einer hellen und einer dunklen
  Hälfte.
- **Eigene Themen als JSON**, in `~/.config/mangoamp/themes/`. Ein Thema
  erweitert ein anderes und ändert nur die Farben, die es nennt.
- **Das Thema `wallpaper`**, das die Palette mit k-means in CIE Lab aus dem
  Hintergrundbild holt und sich neu malt, wenn das Bild wechselt.
- **Erkennung des Hintergrundbilds** unter Omarchy, swww, hyprpaper, pywal,
  wallust, GNOME, Cinnamon, Budgie, KDE, XFCE, feh, nitrogen, macOS und
  Windows.
- **Prüfung:** Eine falsche Farbe und eine unbekannte Rolle werden mit einer
  klaren Meldung abgelehnt. Eine kaputte Datei wird übersprungen, und die
  anderen Themen laden weiter.

Und außerdem: keine neue Abhängigkeit, `go.mod` unverändert, README
aktualisiert und `--doctor` zeigt das aktive Thema. Ich las es, führte es aus
und führte es am selben Tag zusammen.

## Was ich beim Prüfen eines fremden PR lernte

**Ein guter PR erklärt sich selbst.** Der PR-Text sagte, was sich änderte, warum
und wo die Grenze lag. Die Prüfung wurde ein Test, keine Archäologie.

**Dokumentation ist Teil des Codes.** Weil das Format des Themas im README
stand, musste ich nichts über das JSON fragen.

**Das Design hielt.** Mangoamp trennte den Bildschirmzustand schon vom Audio.
Das Thema kam als eine weitere Schicht, ohne den Player anzufassen. Wenn eine
große Funktion landet, ohne den Rest zu brechen, war das Design richtig.

**Ein sichtbarer Fehler ist besser als ein stiller.** Ein Thema mit ungültiger
Farbe wird übersprungen und gemeldet. Das Programm wird nicht halb schön und
still.

Ihr Name steht in der Liste der Mitwirkenden, und das Standardthema bleibt
gleich. Das war der beste Teil des Monats: zu sehen, dass eine andere Person das
Programm benutzen und ändern konnte, ohne mit mir zu sprechen.

## Mangoamp: 44 Sender und eine Website

Das Radio wuchs. **30 SomaFM-Sender** kamen dazu, also ging die Liste von 14 auf
**44 Kanäle**. Es gibt Rock, Folk, Metal, Jazz, Soul, Reggae, Bossa Nova,
Vaporwave und die Ambient-Räume der Nacht.

Jeder Sender bekam eine eigene Farbe, damit die Liste unter jedem Thema lesbar
bleibt.

```sh
mangoamp folk-forward
mangoamp --list
```

Die Wiedergabeliste liegt jetzt auf der Festplatte: die letzten 80 Lieder jedes
Senders gehen in `playlist.json`. Das Schließen des Programms löscht nicht mehr,
was lief.

Und Mangoamp bekam eine Website: <https://floatingskies.github.io/mangoamp>.
Sie ist mit **Rust on Rush** gebaut, demselben Framework wie dieser Blog. Die CI
klont Trails & Rush und baut die `rush`-Binärdatei vor dem Website-Build, damit
die Seite die Version des Tages nutzt, kein altes Paket.

Auch der Release-Ablauf änderte sich. Ein Tag veröffentlicht die stabile
Version. Ein Push auf `main` und ein Lauf am Samstag veröffentlichen eine
Vorschau. Es gibt sechs Pakete, mit Prüfsummen, die der Installer kontrolliert.
Die aktuelle Version ist v0.3.1.

## Float Suite: Arbeitsbereich-Profile und MangoLoops

Float Suite bekam **Arbeitsbereich-Profile**. Du wählst das Programm, das du
schon kennst, und die Oberfläche ändert sich:

| App | Profile |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

Das Profil ändert Panels, Tastenkürzel und Dichte. Es ändert nicht das Dokument.
Diese Woche folgen die Profile auch dem Thema und haben ein echtes Layout,
statt nur Knöpfe zu verstecken.

**MangoLoops** ist die neue App und die fünfte der Suite: ein Beat-Studio mit
Step-Sequencer, Piano Roll, Playlist und Mixer. Es exportiert WAV und behält das
Projekt auf deinem Gerät. Die Inspiration ist FL Studio, bis zum dunklen Bild.

Ich reparierte auch Thesis: Fußnoten im Export, Ausrichtung der Seitenumbrüche,
falsch maskierte Anführungszeichen und der Cursor, der nach einem Zitat hängen
blieb.

Alles bleibt ohne Konto, ohne Cloud und ohne Server. Der Preis ist, dass das
Backup deins ist. Der Gewinn ist, dass niemand mir vertrauen muss, um einen Text
zu behalten.

## Der Rest des Dezembers

In **Trails & Rush** sind die beiden Ports wieder gleich: Routen pro Sprache,
Übersetzungsdateien, Feeds, Seitenzahlen, Tag-Seiten, inkrementeller Build und
Live-Neuladen. Jeder Eintrag kann jetzt eine Datei pro Sprache haben, und der
Build nutzt das Original, wenn eine Übersetzung fehlt.

Dadurch kann dieser Blog in sechs Sprachen existieren, mit 17 Beiträgen in
jeder. Ich schrieb auch die vier TUIs für Arch und Hyprland — packages,
services, keybinds und snapshots — und verbesserte die Sperrregeln in Quiet.

Bei Float Suite sind noch Abhängigkeits-PRs von Dependabot offen. Ich habe sie
noch nicht zusammengeführt, und ich tue nicht so, als hätte ich es.

## Was ich daraus mitnehme

Ein kleines Projekt beweist sich, wenn eine andere Person es ändern kann. Der PR
von narayanls war der ehrlichste Test, den Mangoamp bisher hatte.

Wenn du eines dieser Programme nutzt und etwas vermisst, öffne ein Issue. Nenne
das System und was passiert ist. Wenn du am Code arbeiten kannst, schick den PR.
Das Schlimmste ist, dass ich um eine Änderung bitte — und das ist ein Gespräch,
keine geschlossene Tür.

Danke, narayanls.
