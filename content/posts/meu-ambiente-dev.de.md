---
title: "Meine Dev-Umgebung: Mint 27, Go und zwei Frameworks"
date: "2026-12-13"
leitura: 6
tags: [linux, mint, go, python, rust, umgebung]
summary: "Was auf meinem Rechner läuft: Linux Mint 27, Go für ein kleines Binary, Python zum schnellen Bearbeiten, Rust für einen Build, dem ich traue. Und die Themes, die ich wirklich benutze."
---

Jeder, der programmiert, hat eine Umgebung. Meine ist weniger originell, als sie
wirkt, und entschiedener, als sie wirkt. Dieser Beitrag ist ihr Porträt.

## Das System: Linux Mint 27

Ich arbeite auf **Linux Mint 27 "Adrien"** mit Cinnamon 6.8. Nicht wegen der
Neuheit, sondern wegen Vorhersehbarkeit. Ich nutze den Desktop den ganzen Tag, und
er muss leicht sein und tun, was ich erwarte, ohne dass ich ihn jede Woche
repariere. Wayland ist in dieser Version nicht mehr experimentell, und der
Desktop ist der, den ich seit meiner Kindheit kenne.

Das heißt nicht, dass ich an einem Ort bleibe. Ich teste Distros, weil ich gern
ausprobiere, und einen Nachmittag mit einer Installation zu verbringen, die
bricht, lehrt mehr als ein Handbuch. Mein
[distro-journal](https://github.com/floatingskies/distro-journal) ist dafür da:
festhalten, was bei welcher funktionierte, um den Fehler nicht zu wiederholen.

Meine meistgenutzten Themes, alle für Omarchy und GTK:

| Theme | Warum |
| --- | --- |
| **Breath of the Wild** | Hyrule-Nacht, Pergamenttext, Sheikah-Cyan. Schont die Augen am Morgen. |
| **Adventure Time** | Ooo-Indigo, warmes Creme, Jake-Gelb. Das fröhlichste der Liste. |
| **Floatiki Aero** | Milchglas, Teal-Hintergrund, Aqua-Akzent. Frutiger-Aero-Nostalgie in Hyprland. |

Alle drei kommen aus einer `colors.toml` und steuern Terminal, Neovim, VS Code,
btop und Shell. Ich wechsle das Theme, wenn der Tag die Stimmung wechselt, nicht
wenn der Screenshot schön aussieht.

## Die Sprachen und wofür jede da ist

| Sprache | Einsatz | Warum |
| --- | --- | --- |
| **Go** | Kleines Binary, immer an | Schnell kompiliert, keine Runtime, öffnet in Millisekunden. Das ist Mangoamp. |
| **Python** | Bearbeiten und sofort sehen | Python on Trails liest das Projekt bei jeder Anfrage. Template geändert, neu geladen. |
| **Rust** | Ein Build, dem ich traue | Rush kompiliert zu einem Binary. `cargo test` und `clippy` vor dem Release. |

### Go

Go kam durch Mangoamp herein. Ich wollte einen Radio-Player, der den ganzen Tag
offen bleibt, ohne Speicher zu fressen. Ich lernte die Sprache aus dem falschen
Grund mögen: Sie hat keinen Charme, und das ist eine Qualität. Explizite Fehler,
keine versteckten Ausnahmen, keine Framework-Magie.

### Python on Trails

Python ist, wo ich am schnellsten schreibe. `trails serve` auf Port 4000, Datei
speichern, F5. Wenn ich Text schreibe oder Layout teste, will ich nicht auf einen
Build warten. Der Blog, den du liest, ist damit gebaut.

### Rust on Rush

Rust ist für das, was dauern soll. Dasselbe Framework gibt es in Rust, mit
derselben Konvention, und der Guide wird in der CI damit gebaut. Der Ablauf:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

Wenn die ersten drei durchlaufen, traue ich dem, was der letzte erzeugt.

## Der Rest der Umgebung

Desktop-Konfiguration in Nix: `kde-nix` für KDE und `swayhome-nix` für NixOS mit
Sway. [omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles)
installiert einen Tokyo-Night-Desktop auf Debian GNOME ohne `sudo`, für einen
Rechner, der nicht meiner ist.

Sonst: Terminal, `git` und ein Editor. Ich habe keinen Stapel von zehn Werkzeugen.
Je weniger bewegliche Teile, desto weniger bricht am Freitag.

## Musik zur Ruhe

Ich arbeite mit Musik. Es ist keine Lebensstilvorliebe, sondern ein Bedürfnis.
Ich bin autistisch, und ständiger Klang hilft, den Kopf zu beruhigen und den
Fokus auf eine Sache zu halten. Stille ist für mich innerer Lärm.

Deshalb gibt es Mangoamp. Lofi, Ambient, Synthwave, Chiptune. Keine Werbung,
kein Login, kein Algorithmus, der für mich entscheidet. Eine Senderliste und ein
Play-Knopf. Die richtige Musik ändert nicht, was ich tue; sie lässt mich es tun.

## Wie ein Tag aussieht

1. Terminal und Mangoamp öffnen.
2. Einen Sender wählen.
3. Das Issue lesen, das Projekt öffnen.
4. `serve`, bearbeiten, testen.
5. `cargo test` vor dem Commit.
6. Die Dokumentation für das schreiben, was gerade fertig wurde.

Keine Meetings. Unterbrechungen von mir selbst, weil ein Gedanke den nächsten
zieht. Die Umgebung ist absichtlich langweilig: Sie existiert, damit ich nicht
über sie nachdenke.

Wenn du etwas kopieren willst, die Repositories sind auf
[GitHub](https://github.com/floatingskies). Das Theme wechsle ich. Den Ablauf nicht.
