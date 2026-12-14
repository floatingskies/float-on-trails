---
title: "Mangoamp ist gewachsen: Playlist, Titel-Fenster und Live-Lautstärke"
date: "2026-12-14"
leitura: 6
tags: [go, terminal, musik, werkzeuge]
summary: "Die erste Fassung spielte Radio. Die neue merkt sich, was lief, hilft beim Wiederfinden eines Songs und ändert die Lautstärke, ohne den Stream neu zu starten."
---

[Mangoamp](https://github.com/floatingskies/mangoamp) entstand vor zwei Wochen als
kleiner Radio-Player für das Terminal. Ich schrieb einen Beitrag, als es nur
spielte, stoppte und den Titel zeigte.

Seitdem hat es sich stark verändert. Dieser Beitrag handelt davon, was sich
änderte und warum.

## Lautstärke und Pause ohne Neustart des Streams

Das erste Problem war das nervigste: Jede Lautstärketaste beendete `mpv` und
startete es neu. Der Stream kam verspätet zurück, mitten in einem Solo.

Jetzt gehen Lautstärke und Pause über einen Steuersocket von `mpv`, also bleibt
das Audio dasselbe. Ich schalte stumm, drehe auf, pausiere und setze fort, ohne
die Musik zu schneiden.

Das gilt nur mit `mpv`. Mit `ffplay` oder `mplayer` ist die Lautstärke noch eine
Näherung. Das Programm sagt, welchen Player es nutzt.

## Playlist im Winamp-Stil

Live-Radio kann keinen Titel überspringen. Man kann von einem Sender, der auf Sendung
ist, nicht den nächsten Song verlangen.

Was geht, ist erinnern. Mangoamp notiert den Titel, den der Sender ansagt, und die
Playlist füllt sich beim Zuhören. Jede Zeile hat die Uhrzeit und den Sender.

- `tab` bewegt die Tasten zwischen Senderliste und Playlist.
- `j` und `k` bewegen im Fenster mit Fokus.
- `x` vergrößert oder verkleinert die Playlist.
- `f` markiert einen Sender (✦) oder einen Song (★).
- `1` bis `9` wählen einen Sender sofort.

Die Idee ist einfach: Lief ein guter Song, findest du den Namen später wieder.

## Das TRACK-Fenster

Neben der Playlist steht jetzt ein kleines Fenster mit dem Song unter dem Cursor:
Künstler, Titel, der Sender, der ihn spielte, und die Startzeit.

Der angesagte Titel wird am ersten Bindestrich geteilt, aus "Philanthrope — Bloom"
werden also Künstler und Titel. Jede Playlist-Zeile merkt sich ihren Sender, damit
das Fenster nach einem Senderwechsel richtig bleibt.

Auf einem schmalen Terminal tritt das Fenster beiseite und die Statuszeile behält
die Details. In einem niedrigen Fenster bleiben Künstler und Sender, weil der
Titel schon in der Playlist-Zeile steht.

## Eigene Sender

Mangoamp bringt 14 Sender mit. Jetzt kannst du deine in
`$XDG_CONFIG_HOME/mangoamp/stations.json` ergänzen.

Ein Sender mit demselben `slug` wie ein eingebauter ersetzt ihn. Die anderen
werden angehängt. Nur `name` und ein http(s)-`stream` sind Pflicht.

Hat die Datei einen Fehler, zeigt Mangoamp einen Hinweis und bleibt bei der
eingebauten Liste. Eine kaputte Konfiguration reißt das Programm nicht um.

## `--doctor` und der Installer

Vorher wusstest du bei Stille nicht, ob es `mpv`, der Stream oder das Terminal
war.

`mangoamp --doctor` zeigt, was das Programm gefunden hat: Player, Konfiguration
und Sender. Der Installer nennt auch den Paketbefehl jeder Distribution. Arch,
Debian, Fedora, openSUSE, Alpine, Void und macOS.

## Eine Oberfläche, die atmet

Die Oberfläche änderte sich mit. Der Programmname hat einen Verlauf, die
Lautstärke wurde ein Balken, und das Spektrum ist gespiegelt, zwischen den Bildern
geglättet und hat eine Standby-Welle, wenn nichts läuft.

Das LIVE-Zeichen atmet. Die Uhr wird langsam, wenn das Audio steht, sodass ein
untätiges Mangoamp kaum CPU braucht.

Auch das Layout passt sich an: nebeneinander im breiten Terminal, ein Band oben im
mittleren und eine kompakte Liste, wenn der Platz knapp ist.

## Was ich lernte

**Der Zustand des Bildschirms darf nicht vom Audio abhängen.** Den Audioprozess von
der Oberfläche zu trennen ließ die Playlist entstehen, ohne den Bildschirm
einzufrieren, wenn `mpv` ausfällt.

**Weniger ist mehr, bis die Playlist kommt.** Favoriten, Verlauf und Download
schnitt ich schon weg. Die Playlist blieb, weil sie ein echtes Problem des
Live-Radios löst.

**Ein kleines Werkzeug muss ehrlich über die Grenze sein.** Mangoamp kann keinen
Titel überspringen. Es erinnert. Das steht auf dem Bildschirm, nicht nur in der
README.

## Installation

```sh
curl -fsSL https://raw.githubusercontent.com/floatingskies/mangoamp/main/install.sh | sh
mangoamp --doctor
```

Das Programm ist statisch und der Installer prüft die Prüfsumme. Es braucht einen
Player: `mpv`, `ffplay` oder `mplayer`.

Der Code ist auf
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp).
