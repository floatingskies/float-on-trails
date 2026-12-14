---
title: "Neue Projekte und woran ich gerade arbeite"
date: "2026-12-14"
leitura: 5
tags: [personal, projects, lua, linux]
summary: "Eine Shell für Niri, ein drittes Framework in Lua, eine stabilere Float Suite und ein größeres Mangoamp."
---

Seit dem letzten Rückblick bin ich nicht stehen geblieben. Ich habe Halbes
fertig gemacht, zwei neue Dinge begonnen und viel Zeit in die Reparatur des
Bestehenden gesteckt.

## Amriel shell

Die [Amriel shell](https://github.com/floatingskies/amriel-shell) sind Dotfiles
für einen Niri-Desktop mit Noctalia. Am meisten Spaß machte das Luau-Plugin:
Es zeichnet Menü, Einstellungen und die Tastenliste in Noctalia selbst, ohne
zusätzliche GTK-App. Es hat hell und dunkel, Palette, Dock in vier Positionen,
Weichzeichner- und Ecken-Presets und das BR-ABNT2-Tastaturlayout.

## Lua on Moonstone

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) hat ein
drittes Mitglied:
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone). Es ist
ein Lua-5.4-Skript ohne Abhängigkeiten. Es liest `config/routes.toml`,
versteht Markdown und Front Matter, rendert Vorlagen mit Vererbung und Blöcken,
löst `base_url` auf und schreibt Sitemap, Feed und `404.html`. Die Befehle sind
`init`, `generate`, `serve` und `build`.

Jedes Framework hat jetzt ein eigenes Repository:
[rust-on-rush](https://github.com/floatingskies/rust-on-rush),
[python-on-trails](https://github.com/floatingskies/python-on-trails) und
[lua-on-moonstone](https://github.com/floatingskies/lua-on-moonstone).

## Float Suite und Mangoamp

Die [Float Suite](https://github.com/floatingskies/float-suite) ist bei 5.4.1
angekommen, mit MangoLoops, Arbeitsbereichsprofilen und Fehlerbehebungen: alte
Texte von „drei Werkzeugen“, eine überzählige CSS-Klammer, alte Versionen auf
den Karten und eine veraltete Lockdatei.

[Mangoamp](https://github.com/floatingskies/mangoamp) wuchs von 14 auf 44
Sender, mit Playlist, sieben Themen und einer Palette aus dem Hintergrundbild.

Alle Repositories sind auf
[GitHub](https://github.com/floatingskies).
