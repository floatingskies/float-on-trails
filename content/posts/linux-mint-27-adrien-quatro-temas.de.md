---
title: "Linux Mint 27: zurück nach Hause"
date: "2026-12-15"
leitura: 9
tags: [linux, mint, themes, wayland, persönlich]
summary: "Ich habe anderthalb Jahre mit Mint 22 gekämpft. Mint 27, noch in der Beta, hat mir einen Rechner zurückgegeben, den ich gern benutze: traditionell, modern, mit Wayland und vier neuen Themes."
---

Ich habe CachyOS verlassen. Das System ist jetzt **Linux Mint 27 "Adrien"**,
noch in der Beta. Diesmal war der Wechsel keine Neugier: Ich habe anderthalb
Jahre mit Mint 22 verbracht, das mir Kopfschmerzen gemacht hat, und Cinnamon
6.8 hat endlich behoben, was mir fehlte.

## Anderthalb Jahre mit Mint 22

Es war nicht ein Problem. Es waren viele kleine, von der Sorte, die jede Woche
auftaucht. Ein Update, das etwas kaputt macht, ein Desktop, der stockt,
Details, die ich repariere und die zwei Tage später zurück sind. Ich mochte
Mint, aber ich war es leid, es ständig zu flicken.

Deshalb habe ich anderes ausprobiert. CachyOS war schnell und modern, und Niri
hat mir viel darüber beigebracht, wie ich meinen Rechner benutzen will. Aber
ich wollte einen Desktop, den ich nicht jeden Tag neu bauen muss. Ich wollte
nach Hause kommen und alles an seinem Platz finden.

## Was Mint 27 ist

Linux Mint 27 ist seit Ende November in der Beta, auf Ubuntu 26.04 LTS und
Kernel 7.0. Im Fokus steht Cinnamon 6.8, mit Xfce- und MATE-Ausgaben daneben.
Es ist eine Version mit langer Unterstützung, bis 2031, und die stabile Fassung
ist für die Zeit um Weihnachten geplant.

Beta ist Beta. Das Mint-Team selbst bittet darum, sie auf einem Extra-Rechner
oder in einer virtuellen Maschine zu testen, und ich kenne das Risiko. Aber was
schon funktioniert, ist gut genug, dass ich bleiben will.

## Traditioneller Desktop, modern und mit Wayland

Mint war immer der Ort des traditionellen Desktops: Leiste unten,
Anwendungsmenü, Fensterliste, Symbole auf dem Desktop. Nichts daran, wie man
den Rechner benutzt, wird neu erfunden.

In Cinnamon 6.8 ist die **Wayland-Sitzung nicht mehr experimentell**. 3D-
Beschleunigung, fraktionierte Skalierung auf HiDPI-Bildschirmen,
Tastaturlayouts, Eingabemethoden (IBus und Fcitx5) und Eins-zu-eins-
Touch-Gesten, die dem Finger folgen. Es gibt einen neuen Sperrbildschirm und
Bildschirmschoner, und ein anderes Hintergrundbild pro Monitor. X11 ist
weiterhin die Standard-Sitzung, und das ist eine ehrliche Wahl: Wer Stabilität
braucht, bleibt bei X11, wer die Zukunft will, wählt Wayland beim Login.

Das ist die Mischung, die ich gesucht habe: ein Desktop, den ich ganz
verstehe, ein Aussehen für Menschen und Wayland ohne Drama. Und vor allem ein
Rechner, der sich wieder neu anfühlt. Er ist schnell, schafft, was ich mache,
und lässt sich so verändern, wie ich es mag. Anpassen macht wieder Spaß und ist
keine Reparaturarbeit mehr.

## Es riecht nach Zuhause

Ein Teil davon ist Erinnerung.

Ich habe mit drei Jahren am Computer angefangen, mit Windows 7. Es war das
System meiner ganzen Kindheit. Die Taskleiste, die Aero-Knöpfe, das
Hintergrundbild, das ich ständig wechselte, das Startmenü, das ich nur zum
Hinschauen öffnete. Ich habe Windows 7 viele Jahre benutzt, bis zu dem Tag, an
dem ich Abschied nehmen musste. Es wurde alt und die Welt ging weiter, aber die
Erinnerungen blieben.

Unterwegs gab es auch Ubuntu. 14.04 und 16.04 mit Unity waren meine ersten
echten Kontakte mit Linux, und ich habe gute Erinnerungen daran: die Leiste
links, die Symbole, das Gefühl, vor etwas anderem zu stehen.

Mint 27 erinnert an beide, ohne einen zu kopieren. Es ist vertraut, wie Windows
7 vertraut war, schön ohne laut zu sein, und es hat dieselbe Desktop-Logik, die
ich als Kind gelernt habe. Das ist keine leere Nostalgie: Es ist ein Ort, an
dem ich weiß, wo die Dinge sind.

Ich wurde am 26. Juni 2008 geboren. 2026 bin ich 18, und ich stehe an einem
neuen Anfang. Vieles hat sich geändert, und Veränderung braucht festen Boden.
Mint 27 ist ein Teil davon. Die guten Erinnerungen an Windows 7 und an Ubuntu
mit Unity sind nicht in der Vergangenheit geblieben: Sie sind die Art, wie ich
den Rechner jetzt benutzen will, während ich die nächste Etappe meines Lebens
baue.

## Vier Themes, vier Systeme

Den Wechsel habe ich genutzt, um ein Projekt fertig zu machen, das auf Eis
lag: **vier Themes für Cinnamon 6.8**, jedes auf einem anderen Betriebssystem
aufgebaut. Es sind echte Themes, keine Hintergrundbilder. Sie ändern Fenster,
Leiste, Knöpfe, Menüs, GTK 3.24, GTK 4 (hell und dunkel) und libadwaita 1.5,
1.7 und 1.9.

| Theme | Basis | Was es bringt |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | Feine Streifen, blaue Gel-Knöpfe, Gumdrops und Glasfenster |
| **OS X Yosemite** | OS X 10.10 | Flach und leicht, durchsichtige Leisten und das Blau #2975E9 |
| **Unity 7** | Ubuntu | Dunkle Leiste, Starter links und das Orange von Ubuntu |
| **Windows Vista** | Windows Vista | Aero Glass, petrolfarbener Rand und glänzende Knöpfe |

Die Installation ist einfach: das Zip aus dem Release herunterladen und nach
`~/.themes` entpacken oder das Repository direkt dorthin klonen. Danach in den
Einstellungen unter Themes auswählen. Da Cinnamon 6.8 das von Mint 27 ist,
öffnen alle vier in der neuen Version sauber.

Der Code aller vier liegt auf GitHub:

- [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)
- [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)
- [Unity 7](https://github.com/floatingskies/Unity-7)
- [Windows Vista](https://github.com/floatingskies/Windows-Vista)

Auch der Blog hat neue Kleidung: Diese Seite nutzt jetzt ein Aussehen nach
Vorbild von Aqua, mit Streifen, Gel-Knöpfen und blauer Leiste. Es ist die
gleiche Idee wie beim Leopard-Theme, nur für das Web.

## Was ich in der Zeit gebaut habe

Der Systemwechsel hat die Projekte nicht gestoppt.

[Amriel shell](https://github.com/floatingskies/amriel-shell) ist ein
Niri-Desktop mit Noctalia in Dotfiles, mit einem Luau-Plugin, das Menü,
Einstellungen und Tastenkürzel direkt in der Leiste zeichnet.

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) hat ein
drittes Mitglied bekommen:
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone). Dieselbe
Idee von einer Seite als Ordner mit Konventionen gibt es jetzt in Rust, Python
und Lua. Dieser Blog ist mit Python on Trails gebaut.

[Float Suite](https://github.com/floatingskies/float-suite) erreichte 5.4.1 mit
MangoLoops, einem Beat-Studio mit Sequenzer, Piano-Roll, Playlist und Mixer.
Alles ohne Konto, ohne Cloud und ohne Server.

Außerdem habe ich die vier Arch- und Hyprland-TUIs geschrieben (packages,
services, keybinds und snapshots), die Regeln von Quiet verbessert und eine
Reihe von Omarchy-Themes veröffentlicht.

## Mangoamp: das Terminal-Radio ist gewachsen

[Mangoamp](https://github.com/floatingskies/mangoamp) entstand als kleiner
Radio-Player für das Terminal. Die aktuelle Version (v0.3.1) ist viel größer.

- **44 Sender**, mit den 30 von SomaFM als Rock, Folk, Metal, Jazz, Bossa Nova,
  Vaporwave und Ambient.
- **Eine echte Playlist**, im Winamp-Stil: Mangoamp notiert den angesagten
  Titel, behält Sender und Uhrzeit, und die Liste bleibt auf der Platte in
  `playlist.json`.
- **Lautstärke und Pause ohne Neustart des Streams**, denn die Tasten sprechen
  jetzt über einen Steuer-Socket mit `mpv`.
- **Sieben Themes**, darunter eines, das die Palette per k-means in CIE Lab aus
  dem Hintergrundbild holt. Es kam in PR #1 von
  [narayanls](https://github.com/narayanls), dem ersten Pull Request einer
  anderen Person für eines meiner Projekte.
- **TRACK-Fenster**, eigene Sender in JSON, `--doctor` und ein Installer, der
  die Prüfsumme kontrolliert.

Der Code liegt auf
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Wenn du es
benutzt und etwas fehlt, öffne ein Issue.

## Float Labs

**Float Labs** ist meine Organisation auf GitHub,
[float-labs-devel](https://github.com/float-labs-devel). Ein unabhängiges
Labor für Apps und Werkzeuge, ohne Firma, ohne Sponsoren und ohne Werbung.

Das Projekt im Einsatz ist **Floatblue**: ein Fedora-Atomic-Image, gebaut mit
BlueBuild, mit GNOME auf Bluefin DX, den GTK4-Apps des Labors (Notizen,
Kalender, Uhr, Rechner, Nachrichten, Erscheinungsbild, Kontrollzentrum und
Web-Apps) und `yogurt`, der Kommandozeile des Systems. Kifloat (KDE Plasma) und
CoreFloat (Server) sind geplant. Das Labor umfasst auch Float Suite und andere
offene Arbeiten.

Die Seite ist [float-labs-devel.github.io](https://float-labs-devel.github.io/).
Alles liegt offen auf GitHub, und ich antworte in den Issues.

## Wie es für mich weitergeht

Mint 27 bleibt. Der Desktop ist vorhersehbar, Wayland läuft, die Themes sind
meine und der Rechner fühlt sich wieder neu an. Wenn die stabile Fassung Ende
des Jahres kommt, aktualisiere ich, ohne etwas von dem zu ändern, was schon
hier ist.

Vier Systeme, vier Themes, ein Desktop. Und ein neues Leben, das weitergebaut
werden will.
