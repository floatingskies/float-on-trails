---
title: "Vier TUIs für Arch und Hyprland: Pakete, Dienste, Tasten und Snapshots"
date: "2026-12-14"
leitura: 7
tags: [go, terminal, linux, arch, werkzeuge]
summary: "Vier kleine Go-Programme für Aufgaben, die ich schon im Terminal machte: ein Paket ansehen, einen Dienst prüfen, eine Tastenkombination finden und einen Snapshot behandeln."
---

Ich verbrachte den heutigen Tag mit vier Programmen. Alle tun dasselbe in
verschiedenen Bereichen: Sie nehmen eine Aufgabe, die ich schon im Terminal
machte, mit einem auswendig gelernten Befehl, und machen daraus eine Liste, die
man abgehen kann.

Es sind **packages**, **services**, **keybinds** und **snapshots**. Dieser
Beitrag handelt von den vier.

## Was die vier teilen

Vor den Unterschieden ist das Design gleich:

- **Go mit Bubble Tea, Lip Gloss und Bubbles.** Ein Programm, öffnet in
  Millisekunden.
- **Nur 16 ANSI-Farben.** Das Programm hat kein eigenes Theme: Es erbt das des
  Terminals. Tokyo Night, Catppuccin, Gruvbox, Nord, Pywal, was gerade läuft.
- **Dieselbe Tastengrammatik.** `j`/`k` und Pfeile zum Gehen, `g`/`G` für oben
  und unten, `/` zum Filtern, `R` zum Neuladen, `Esc` zum Löschen, `q` zum
  Beenden.
- **Ein Bestätigungsdialog** bei jeder Aktion, die das System ändert, mit `y`/`n`.
- **Systemaktionen über `pkexec` oder `sudo`.** Das Terminal wird für das Passwort
  freigegeben und gleich danach zurückgeholt.
- **Eine fertige Hyprland-Regel** und ein Waybar-Modul in der README.

Wer eines lernt, lernt die vier.

## packages

`packages` listet, was mit `pacman` installiert ist, und zeigt die vollen
Metadaten des gewählten Pakets.

- `a` zeigt alle, `e` die expliziten (`-Qe`), `o` die Waisen (`-Qdt`) und `m` die
  fremden, also die aus dem AUR (`-Qm`).
- `d` entfernt das gewählte Paket.
- `c` entfernt Waisen und räumt den Cache mit `paccache`.
- `u` prüft Updates mit `checkupdates` aus pacman-contrib.

Es war die Aufgabe, die ich am meisten von Hand machte: `pacman -Qdt` für eine
Waise, `paccache -r` zum Räumen, `pacman -Qi`, um die Herkunft zu erinnern.

## services

`services` listet System- und Benutzer-Units von `systemd` und zeigt das Journal
der gewählten Unit im Programm.

Fehlgeschlagene Units stehen oben, in Rot. Benutzer-Units haben `@` vor dem Namen.

- `s`, `x` und `r` machen start, stop und restart.
- `e` schaltet den Start beim Booten ein oder aus.
- `J`/`K` rollen das Journal.

Der Fall ist einfach: Etwas funktioniert nicht mehr, und ich will das Log sehen,
ohne ein anderes Terminal zu öffnen und `journalctl -u` erneut zu tippen.

## keybinds

`keybinds` liest die aktiven Hyprland-Bindings mit `hyprctl binds -j`,
gleicht sie mit den Kommentaren in `~/.config/hypr/hyprland.conf` ab und zeigt
eine durchsuchbare Tabelle.

`Enter` führt das gewählte Binding mit `hyprctl dispatch` aus.

Es dient dem, was jeder auf Hyprland kennt: sich merken, welche Kombination was
öffnet, ohne die Konfigurationsdatei zu öffnen und zu suchen.

Es gibt eine ehrliche Grenze: Hyprland 0.5x meldet einige Bindings als Callbacks
mit Indexargument. Sie erscheinen in der Tabelle, aber `Enter` zeigt einen
Hinweis statt auszuführen. Ein Hinweis ist mir lieber als ein gespielter Erfolg.

## snapshots

`snapshots` ist für Btrfs. Es erkennt `snapper` oder `timeshift`, listet die
Snapshots und lässt erstellen, löschen und die Rollback-Anleitung lesen.

- `n` erstellt einen Snapshot und fragt die Beschreibung.
- `d` löscht den gewählten.
- `i` zeigt die sichere Rollback-Anleitung.

Gibt es weder `snapper` noch `timeshift`, erklärt der Bildschirm, was zu
installieren ist, statt eine leere Liste zu zeigen.

## Warum TUI und nicht Fenster

Weil die Aufgabe schon im Terminal lebt. Eine grafische App für ein Unit-Log wäre
ein weiteres Fenster zum Verwalten, ein weiteres Theme zum Abstimmen, ein
weiteres Update.

Die TUI erbt das Terminal-Theme und öffnet mit einer Hyprland-Taste:

```ini
bind = SUPER SHIFT, P, exec, foot -a packages -e packages
```

Und Waybar bekommt ein Modul, das das Programm mit einem Klick öffnet.

Der Preis ist eine Lernkurve auf der Tastatur. Der Gewinn ist ein Programm, das in
Millisekunden öffnet und nichts außer einem Terminal verlangt.

## Installation

Die vier Repositories sind noch privat, also nutzt der Befehl die
authentifizierte GitHub CLI:

```sh
gh api repos/floatingskies/packages/contents/install.sh \
  -H "Accept: application/vnd.github.raw" | sh
```

Das Skript lädt, baut mit Go 1.24.2 oder neuer und installiert in `~/.local/bin`.
Man kann auch selbst bauen:

```sh
make build
make install PREFIX=$HOME/.local
```

Abhängigkeiten: `pacman` für packages, `systemctl` und `journalctl` für services,
`hyprctl` für keybinds, und `snapper` oder `timeshift` für snapshots.

Wenn die Repositories öffentlich werden, funktioniert auch das direkte `curl` von
`install.sh`.

## Was das vierte mich lehrte

**Die Struktur zu kopieren ist der leichte Teil.** Die vier entstanden aus
demselben Gerüst: Liste, Detail, Filter, Aktion, Bestätigung. Die echte Arbeit
war, den Befehl jedes Bereichs zu verstehen und zu wissen, wann ein Passwort
nötig ist.

**Das Terminal-Theme ist das Design.** Mit 16 Farben und ohne eigene Schrift
sieht das Programm in jedem Setup gleich aus. Das ist mehr wert als eine
exklusive Optik.

**Ein kleines Werkzeug wird fertig.** Die vier waren am selben Tag fertig, mit
README, Tasten und Integration. Das ist der Vorteil eines kleinen Umfangs.

**Die Grenze steht auf dem Bildschirm, nicht in der README.** keybinds warnt, wenn
es nicht ausführen kann. snapshots erklärt, wenn eine Abhängigkeit fehlt. Die
Person bleibt nicht im Dunkeln.
