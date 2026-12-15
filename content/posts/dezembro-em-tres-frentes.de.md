---
title: "Was ich gerade mache: Dezember 2026"
date: "2026-12-13"
leitura: 5
tags: [persönlich, projekte, bilanz]
summary: "Frameworks, Themes, Terminal-Radio und Werkzeuge ohne Konto. Ein Porträt davon, wie ich arbeite, wenn niemand etwas verlangt."
---

Jemand hat mich diese Woche gefragt, was ich den ganzen Tag mache. Die kurze
Antwort ist "Computersachen". Die lange Antwort ist dieser Beitrag.

Ich baue in Serie. Es ist keine Hast, es ist meine Denkweise: Ein Gedanke zieht den
nächsten, und jedes kleine Projekt löst ein Stück des nächsten. Dezember war ein
Monat des Abschließens: Ich habe fertig gemacht, was monatelang offen war, und
weniger angefangen, als ich wollte.

## Die Frameworks

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) ist das Projekt,
das am meisten Zeit genommen hat. Die Idee ist einfach und stur: Eine Seite ist ein
Ordner mit Konventionen, kein Stapel Konfiguration. Dasselbe Design gibt es
zweimal, in Python und in Rust, weil ich beweisen wollte, dass die Idee nicht von
der Sprache abhängt. Dann kam
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone), das dritte
Mitglied.

Diesen Monat bekam der Guide sechs Sprachen, Sitemap, `robots.txt` und Entwürfe.
Ich habe auch den Entwicklungsserver geändert: Er sendet jetzt Sicherheits-Header
und tut nicht so, als wäre er ein Produktionsserver. Ein kleines Detail, aber es
trennt "läuft auf meinem Rechner" von "dem traue ich".

Der Teil, den niemand sieht: Ich schreibe die Dokumentation, bevor ich die Arbeit
als fertig betrachte. Wenn ich eine Entscheidung nicht in drei Absätzen erklären
kann, ist die Entscheidung noch falsch.

## Die Themes

Ich habe eine Familie von Themes für Omarchy veröffentlicht: Aqua Ink, Jellypine
Night, MangoPi, Quatre, Breath of the Wild, Tokyo Night++, Adventure Time und
Omakase. Jedes entsteht aus einer Palette und einer Regel: eine Akzentfarbe, genug
Kontrast, und alles aus `colors.toml` erzeugt.

Theme ist Design, aber auch Verteilung. Ein schönes Theme, das nur im Screenshot
existiert, stirbt in einer Woche. Deshalb hat jedes Repository Befehle für
Installation, Vorschau und Update. Die vier Themes für Cinnamon 6.8 unter Linux
Mint 27 sind auch erschienen.

## Das Radio

[Mangoamp](https://github.com/floatingskies/mangoamp) ist das neueste Projekt: ein
Radio-Player für das Terminal, in Go. Er bleibt den ganzen Tag offen, während ich
schreibe. Er hat einen ON-AIR-Bildschirm, ein tanzendes Spektrum und eine
Laufschrift mit dem aktuellen Titel. Er begann mit 14 Sendern und hat heute 44,
eine Playlist, sieben Themes und Lautstärke per Socket. Ich baute ihn, weil ich
Musik wollte, ohne Browser, ohne Login und ohne eine 300-MB-Electron-App für einen
128-kbps-Stream.

## Die Werkzeuge und das Labor

[Float Suite](https://floatingskies.github.io/float-suite/) wuchs über meinen Plan
hinaus. Es wurde ein Web-Werkzeugkasten für kreative und akademische Arbeit: Text,
Bild, Notizen, Rechnen und Beats. Kein Konto, keine Cloud, kein Tracker. Was du
tippst, bleibt im Browser.

Und die Paketierungsarbeit lebt bei [Float Labs](https://github.com/float-labs-devel),
meiner Organisation auf GitHub. Das Projekt im Einsatz ist Floatblue, ein
Fedora-Atomic-Image mit GNOME, GTK4-Apps und dem `yogurt`-CLI. Es ist der
langweilige und nötige Teil: das System installieren lassen und auf einem fremden
Rechner am Laufen halten.

## Was weggelassen wurde

Eine ehrliche Liste, was ich nicht gemacht habe:

- Den Pagination-Beitrag, den ich mir versprochen habe, habe ich nicht geschrieben.
- Den Karten-Editor von Surfn habe ich nicht fertig gemacht.
- Das Backup-Skript, das im Oktober brach, habe ich nicht repariert.
- Ich habe nicht alle Float-Suite-Issues beantwortet. Ich werde es tun.

Ich bin im letzten Jahr der integrierten Oberstufe mit IT am IFRO, in Präsenz,
und ich schließe gerade ab: Ich bin direkt durchgekommen. Danach will ich in ADS
weitergehen, Systemanalyse und Entwicklung. Der Präsenzunterricht verkürzt meine
Zeit für Issues und Build-Tests am frühen Morgen, und ich weiß, dass diese Zeit
vorüber ist. Deshalb dokumentiere ich: Das nächste Ich, ohne Zeit, wird es
brauchen.

## Der Faden, der alles verbindet

Die Liste zeigt ein klares Muster: Ich baue Werkzeuge, die keine Erlaubnis
verlangen. Kein Konto, kein Abo, keine Telemetrie, kein Server dazwischen. Die
Software läuft auf dem Rechner der Person und die Daten bleiben dort.

Es ist kein Kreuzzug gegen Firmen. Es ist eine Kostenentscheidung. Jeder Login ist
eine Tür, die schließen kann; jeder Server ist ein Konto, das enden kann. Ein
Ordner mit statischen Dateien und ein kleines Binary halten länger als das
Geschäftsmodell, das sie geschaffen hat.

Wer folgen will, die Repositories sind auf
[GitHub](https://github.com/floatingskies). Der nächste Beitrag sollte über
Mangoamp sein; es verdient einen eigenen Text.
