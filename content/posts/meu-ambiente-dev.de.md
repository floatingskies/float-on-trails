---
title: "Meine Entwicklungsumgebung: Omarchy, Go und zwei Frameworks"
date: "2026-12-13"
leitura: 7
tags: [linux, omarchy, go, python, rust, umgebung]
summary: "Was auf meinem Rechner läuft: Omarchy, Go für ein kleines Programm, Python für schnelles Ändern, Rust für einen Build, dem ich traue. Und die Themes, die ich wirklich nutze."
---

Jeder, der programmiert, hat eine Umgebung. Meine ist weniger originell, als sie
wirkt, und entschiedener, als sie wirkt. Dieser Beitrag ist ihr Bild.

## Das System: Omarchy

Ich arbeite auf Omarchy, der Arch-Basis mit Hyprland. Nicht wegen der Neuheit:
wegen der Geschwindigkeit, eine Sache zu ändern, ohne die Welt neu zu starten. Ich
nutze den Desktop den ganzen Tag, also muss er vorhersehbar und leicht sein.

Das heißt nicht, dass ich auf einem Desktop bleibe. Ich teste Distributionen, weil
ich gern experimentiere. Und weil ich, zugegeben, eine masochistische Seite habe:
einen Nachmittag in einer Installation zu verbringen, die bricht, lehrt mehr als
ein Nachmittag Handbuch. Mein
[distro-journal](https://github.com/floatingskies/distro-journal) gibt es dafür:
festhalten, was in jeder funktionierte, um den Fehler nicht zu wiederholen.

Die drei Themes, die ich bisher am meisten nutzte:

| Theme | Warum |
| --- | --- |
| **Breath of the Wild** | Hyrule-Nacht, Pergamenttext, Sheikah-Cyan. Weniger anstrengend für die Augen im Morgengrauen. |
| **Adventure Time** | Indigoblau aus Ooo, warmes Creme, Jake-Gelb. Das fröhlichste der Liste. |
| **Floatiki Aero** | Milchglas, Teal-Hintergrund, Aqua-Akzent. Frutiger-Aero-Nostalgie in Hyprland. |

Alle drei kommen aus einer `colors.toml` und erzeugen Terminal, Neovim, VS Code,
btop und die Shell. Ich wechsle das Theme, wenn der Tag die Stimmung wechselt,
nicht wenn der Screenshot schön aussieht.

## Die Sprachen, und wofür jede dient

Ich nutze drei Sprachen im Alltag, jede mit klarer Rolle.

| Sprache | Nutzung | Warum |
| --- | --- | --- |
| **Go** | Kleines Programm, immer an | Kompiliert schnell, läuft ohne Laufzeit, öffnet in Millisekunden. Mangoamp ist das. |
| **Python** | Ändern und sofort sehen | Python on Trails liest das Projekt bei jeder Anfrage. Template geändert, neu geladen. |
| **Rust** | Ein Build, dem ich traue | Rush kompiliert zu einem Programm. `cargo test` und `clippy` vor dem Veröffentlichen. |

### Go

Go kam durch die Mangoamp-Tür. Ich wollte einen Radio-Player, der den ganzen Tag
offen bleibt, ohne Speicher zu fressen. Ich lernte die Sprache aus dem falschen
Grund mögen: Sie hat keine Magie, und das ist eine Qualität. Ausdrückliche
Fehlerbehandlung, keine versteckte Ausnahme, kein Framework-Zauber.

### Python on Trails

Python ist, wo ich am schnellsten schreibe. `trails serve` auf Port 4000, Datei
speichern, F5 drücken. Wenn ich Text schreibe oder Layout teste, will ich nicht
auf eine Kompilierung warten.

Der Blog, den du liest, ist damit gebaut.

### Rust on Rush

Rust ist für das, was dauern soll. Dasselbe Framework gibt es in Rust, mit
derselben Konvention, und der Leitfaden der Seite wird in der CI damit gebaut. Der
Zyklus ist:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

Wenn die ersten drei durchgehen, traue ich dem, was der letzte erzeugt.

## Der Rest der Umgebung

Desktop-Konfiguration in Nix: `kde-nix` für KDE und `swayhome-nix` für NixOS mit
Sway. `omadeb-dotfiles` installiert einen Tokyo-Night-Desktop auf Debian GNOME
ohne `sudo`, für einen Rechner, der nicht meiner ist.

Sonst: Terminal, `git` und ein Editor. Ich habe keinen Stapel von zehn Werkzeugen.
Weniger bewegliche Teile, weniger bricht am Freitag.

## Musik zum Ruhigwerden

Ich arbeite mit Musik. Das ist keine Lebensstilvorliebe. Es ist ein Bedürfnis: Ich
bin autistisch, und ständiger Klang hilft, den Kopf zu beruhigen und den Fokus auf
einer Sache zu halten. Stille ist für mich innerer Lärm.

Deshalb gibt es Mangoamp. Lofi, ambient, synthwave, chiptune. Keine Werbung, kein
Login, kein Algorithmus, der für mich entscheidet. Eine Senderliste und ein
Play-Knopf. Die richtige Musik ändert nicht, was ich tue; sie lässt mich es tun.

## Wie ein Tag aussieht

1. Terminal und Mangoamp öffnen.
2. Einen Sender wählen.
3. Das Issue lesen, das Projekt öffnen.
4. `serve`, ändern, testen.
5. `cargo test` vor dem Commit.
6. Die Dokumentation für das gerade Getane schreiben.

Keine Besprechung. Es gibt Unterbrechung durch mich selbst, weil eine Idee die
nächste zieht. Die Umgebung ist absichtlich langweilig: Sie existiert, damit ich
nicht über sie nachdenke.

Wer etwas kopieren will: Die Repositories sind auf
[GitHub](https://github.com/floatingskies). Das Theme wechsle ich. Den Ablauf
nicht.
