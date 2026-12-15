---
title: "Amriel shell 1.6: the bar your way"
date: "2026-12-15"
leitura: 5
tags: [linux, design, projects]
summary: "A widget shelf with drag and drop, a two-page menu, a health check and new widgets. The Amriel shell reached 1.6.1."
---

The [Amriel shell](https://github.com/floatingskies/amriel-shell) started as a
style exercise: three references, a Niri desktop with Noctalia and a Luau
plugin that draws everything inside the shell itself. In the last weeks it
became the thing I use every day, and version 1.6.1 has changes worth telling.

## The widget shelf

The bar now has three zones: **Start**, **Center** and **End**. Each zone
keeps its widgets, and the shelf (`Mod+Alt+Space`) shows one zone at a time in
tabs, with a count for each one.

The best part is drag and drop. Grab the grip on a row and drop it between two
other rows to pick its place, or drop it on one of the three zone buttons to
move the widget at once. For keyboard and click users the arrows are still
there, and a button swaps the widget to the next zone.

The **Add a widget** button opens the list of widgets that are not on the bar
yet. Click a row to put that widget in the active zone. **Reset widgets**
brings back the Amriel default layout, but it asks for a second click: a
mistake cannot wipe your bar. Every change saves at once to `bar.main.start`,
`bar.main.center` and `bar.main.end`, and shows on the bar with no restart.

## A menu in two pages

The `Mod+Space` menu had become a wall of buttons. Now it has two small pages:
**Quick actions** with the daily items (widgets, settings, keys, apps, capture
and session) and **Controls** with the switches, the window actions and the
health check. The full app list is one click away, under "Browse all apps".

## New widgets

The shelf also got company:

- **Focus timer**: a 25/5 Pomodoro with a progress bar. The time survives a
  plugin reload and a shell restart, and it tells you when a round ended while
  the shell was closed.
- **Updates**: counts pending package updates, like the Omarchy module. Click
  to update, right click to check again.
- **Net speed**: download and upload speed with a small graph.
- **Daily spark**: a friendly line that changes each day.
- **Media**: reads the current track from MPRIS (`playerctl` or `gdbus`), from
  MPD (`mpc`) and, when nothing answers, from the Noctalia controls. It shows
  "No media" instead of hiding from the bar.

## Amriel Doctor

`amriel-doctor` is a health check for the shell. It tests the Niri and Noctalia
configs, the plugin files and its enabled state, the overview backdrop layer,
the media tools and the daily commands. It prints `ok`, `warn` or `fail` for
each item and exits non-zero on a hard problem. You can open it from the menu,
from the settings panel or with `/am doctor` in the launcher.

## Install and safety

The one-line installer works again: it pointed to the `main` branch, but the
repository uses `master`. There is also an Arch and CachyOS package, with
`makepkg -si` and `amriel-install`.

`amriel-blur` and `amriel-corners` change blur and corners, and now write to a
temporary file first. They run `niri validate` on the new file: if the check
fails, the old config stays and the reason shows on screen. A broken preset can
no longer leave Niri without a valid config.

## What I like most

The keybind panel. It reads `niri/config.kdl` and turns every bind into plain
words, with the keys in chips. Going from `Mod+Shift+V` to "Float or tile the
window" saves one look at the file per day.

The Amriel shell is still a small project: dotfiles, one plugin and a few
scripts. That is on purpose. If you want to try it, the repository is at
[github.com/floatingskies/amriel-shell](https://github.com/floatingskies/amriel-shell)
and the installer takes care of the rest.
