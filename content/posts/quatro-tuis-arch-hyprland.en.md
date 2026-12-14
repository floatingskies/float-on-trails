---
title: "Four TUIs for Arch and Hyprland: packages, services, keybinds and snapshots"
date: "2026-12-14"
leitura: 7
tags: [go, terminal, linux, arch, tools]
summary: "Four small Go programs for tasks I already did in the terminal: check a package, look at a service, remember a keybind and handle a snapshot."
---

I spent today writing four programs. They all do the same thing in different
areas: they take a task I already did in the terminal, with a command I had to
remember, and turn it into a list you can walk through.

They are **packages**, **services**, **keybinds** and **snapshots**. This post
is about the four.

## What the four share

Before the differences, the design is the same:

- **Go with Bubble Tea, Lip Gloss and Bubbles.** One binary, opens in
  milliseconds.
- **Only 16 ANSI colors.** The program has no theme of its own: it inherits the
  terminal's. Tokyo Night, Catppuccin, Gruvbox, Nord, Pywal, whatever is in use.
- **The same key grammar.** `j`/`k` and arrows to move, `g`/`G` for top and
  bottom, `/` to filter, `R` to reload, `Esc` to clear, `q` to quit.
- **A confirmation dialog** on every action that changes the system, with `y`/`n`.
- **System actions through `pkexec` or `sudo`.** The terminal is released for the
  password and taken back right after.
- **A ready Hyprland rule** and a Waybar module in the README.

Learn one and you learned the four.

## packages

`packages` lists what is installed with `pacman` and shows the full metadata of
the selected package.

- `a` shows all, `e` shows explicit ones (`-Qe`), `o` the orphans (`-Qdt`) and
  `m` the foreign ones, meaning the AUR (`-Qm`).
- `d` removes the selected package.
- `c` removes orphans and clears the cache with `paccache`.
- `u` checks for updates, using `checkupdates` from pacman-contrib.

It was the task I did by hand most: `pacman -Qdt` to find an orphan,
`paccache -r` to clean, `pacman -Qi` to remember where a package came from.

## services

`services` lists `systemd` system and user units and shows the journal of the
selected unit inside the program.

Units that failed appear at the top, in red. User units have `@` before the name.

- `s`, `x` and `r` do start, stop and restart.
- `e` turns start at boot on or off.
- `J`/`K` scroll the journal.

The use case is simple: something stopped working, and I want the log without
opening another terminal and typing `journalctl -u` again.

## keybinds

`keybinds` reads the active Hyprland binds with `hyprctl binds -j`, crosses them
with the comments in `~/.config/hypr/hyprland.conf` and shows a searchable
table.

`Enter` runs the selected bind with `hyprctl dispatch`.

It is for what everyone on Hyprland knows: remembering which combination opens
what, without opening the config file and searching.

There is an honest limit: Hyprland 0.5x reports some binds as callbacks with an
index argument. They appear in the table, but `Enter` shows a warning instead of
dispatching. I prefer a warning to pretending it worked.

## snapshots

`snapshots` is for Btrfs. It detects `snapper` or `timeshift`, lists the
snapshots and lets you create, delete and read the rollback instructions.

- `n` creates a snapshot and asks for the description.
- `d` deletes the selected one.
- `i` shows the safe rollback instructions.

If neither `snapper` nor `timeshift` exists, the screen explains what to
install, instead of showing an empty list.

## Why a TUI and not a window

Because the task already lives in the terminal. A graphical app to read a unit
log would be another window to manage, another theme to match, another update.

The TUI inherits the terminal theme and opens with one Hyprland key:

```ini
bind = SUPER SHIFT, P, exec, foot -a packages -e packages
```

And Waybar gets a module that opens the program with one click.

The cost is a keyboard learning curve. The gain is a program that opens in
milliseconds and asks for nothing beyond a terminal.

## How to install

The four repositories are still private, so the command uses the authenticated
GitHub CLI:

```sh
gh api repos/floatingskies/packages/contents/install.sh \
  -H "Accept: application/vnd.github.raw" | sh
```

The script downloads, builds with Go 1.24.2 or newer and installs in
`~/.local/bin`. You can also build:

```sh
make build
make install PREFIX=$HOME/.local
```

Dependencies: `pacman` for packages, `systemctl` and `journalctl` for services,
`hyprctl` for keybinds, and `snapper` or `timeshift` for snapshots.

When the repositories become public, the direct `curl` of `install.sh` works
too.

## What the fourth one taught me

**Copying the structure is the easy part.** The four came from the same
skeleton: list, detail, filter, action, confirmation. The real work was
understanding each area's command and when to ask for a password.

**The terminal theme is the design.** With 16 colors and no font of its own,
the program looks the same in any setup. That is worth more than an exclusive
look.

**A small tool finishes.** The four were done on the same day, with README,
shortcuts and integration. That is the advantage of a small scope.

**The limit goes on the screen, not in the README.** keybinds warns when it
cannot run a bind. snapshots explains when a dependency is missing. The person
is not left in the dark.
