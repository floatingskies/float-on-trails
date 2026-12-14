---
title: "Omarchy themes: the discipline of the palette"
date: "2026-12-08"
leitura: 6
tags: [linux, design, omarchy, themes]
summary: "Eight published themes and one rule that holds for all of them: the accent color decides the rest. About palette, contrast, wallpapers and distribution."
---

Publishing a theme is easy. Publishing eight that keep working after a system
update is another conversation. This post is about the part that does not appear
in the screenshot.

## What exists today

- **Quatre** — Tokyo Night lit by Quatre's lime green.
- **Jellypine Night** — Tokyo Night, Rosé Pine and Jellybeans in the same palette.
- **MangoPi** — light, Material Design 2, with mango.
- **Aqua Ink** — light, with Aqua light and comic ink.
- **Breath of the Wild** — Hyrule night and Sheikah cyan.
- **Adventure Time** — dark, on the palette Gogh already catalogued.
- **Tokyo Night ++** — the base, with contrast fixes.
- **Omakase** — the macOS Sequoia colors on the Golden Tails wallpaper.

Each one has a `preview.png`, a documented palette and an install command. All
of them are generated from one `colors.toml`, not from ten files edited by hand.

## The rule of the single color

The difference between a beautiful theme and a usable theme is the discipline of
the accent color. A theme has ten colors, but only one decides focus: the link,
the cursor, the active tab, the button. The others exist to give context.

If two colors compete for the eye, the interface is loud. If none competes, it is
dead. The right point is a color that appears little and always in the right
place.

Then come the boring rules:

- **Contrast.** Text over background has to pass in reading, not in "I can see it
  on my good monitor".
- **Neutrals with temperature.** Pure gray on top of blue looks dirty. The Quatre
  background and the Jellypine background are not the same black.
- **Consistency between apps.** The theme is not just the terminal. It is Neovim,
  VS Code, btop, the shell, the boot splash. Everything comes from `colors.toml`
  or the theme breaks in the third week.

## Wallpapers are not decoration

I treat the wallpaper as part of the theme. In Breath of the Wild there are
eight, one for each game mood. In Aqua Ink there are four animated ones. In
Adventure Time it is a pair that swaps between day and night.

At the same time: a pretty wallpaper with bad contrast ruins the theme. If the
terminal text disappears over the image, the theme is wrong.

## About characters and license

Several themes mention a character: Quatre, Link, Jake and Finn. I use color and
reference, not third-party art. The wallpaper is made for the theme, with a clear
license, and the character name appears as inspiration, not as official product.
That is not a boring legal detail: it is what lets the theme stay published.

## Distribution is the theme

The command that solves everything:

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
```

And, on update:

```bash
omarchy theme update
```

Without that path, the theme is a folder someone copies from a video and never
updates. With it, the theme enters the person's life. The rest follows.

## What I still want

- A single index with all themes and a full-size preview.
- Automatic contrast checking in CI.
- A light theme that truly works in GTK apps, not only in the terminal.

Meanwhile, the repositories are on
[GitHub](https://github.com/floatingskies).
