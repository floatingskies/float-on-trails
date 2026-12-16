---
title: "Omarchy themes: the discipline of the palette"
date: "2026-12-08"
leitura: 5
tags: [linux, design, omarchy, themes]
summary: "Eight published themes and one rule for all of them: the accent colour decides the rest. On palette, contrast, wallpapers and distribution."
---

Publishing a theme is easy. Publishing eight that keep working after a system
update is another story. This post is about the part that never shows up in the
screenshot.

## What exists today

- **Quatre**: Tokyo Night lit by Quatre's lime green.
- **Jellypine Night**: Tokyo Night, Rosé Pine and Jellybeans in one palette.
- **MangoPi**: light, Material Design 2, with mango.
- **Aqua Ink**: light, with Aqua light and comic-book ink.
- **Breath of the Wild**: Hyrule night and Sheikah cyan.
- **Adventure Time**: dark, over the palette Gogh already catalogued.
- **Tokyo Night ++**: the base, with contrast tweaks.
- **Omakase**: macOS Sequoia colours over the Golden Tails wallpaper.

Each one has `preview.png`, a documented palette and an install command. All are
generated from one `colors.toml`, not from ten hand-edited files.

## The single-colour rule

The difference between a pretty theme and a usable one is the discipline of the
accent colour. A theme has ten colours, but only one decides focus: the link,
the cursor, the active tab, the button. The rest give context.

If two colours compete for the eye, the interface is noisy. If none competes, it
is dead. The right point is a colour that appears rarely and always in the right
place.

Then come the boring rules:

- **Contrast.** Text on background has to pass for reading, not for "I can see it
  on my good monitor".
- **Neutrals with temperature.** Pure grey over blue looks dirty. The background
  of Quatre and Jellypine is not the same black.
- **Consistency across apps.** The theme is not only the terminal: it is Neovim,
  VS Code, btop, shell, boot splash. Everything comes from `colors.toml`, or the
  theme breaks in the third week.

## Wallpapers are not decoration

I treat the wallpaper as part of the theme. Breath of the Wild has eight, one
for each game mood. Aqua Ink has four animated ones. Adventure Time has a pair
that swaps between day and night.

At the same time, a pretty wallpaper with bad contrast ruins the theme. If the
terminal text disappears over the image, the theme needs adjusting.

## On characters and licences

Several themes mention a character: Quatre, Link, Jake and Finn. I use colour and
reference, not third-party art. The wallpaper is made for the theme, with a
clear licence, and the character name appears as inspiration, not as an official
product. It may look like a legal detail, but it is what lets the theme stay
published.

## Distribution is the theme

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
omarchy theme update
```

Without that path, a theme is a folder someone copies from a video and never
updates. With it, the theme enters the person's life. The rest follows.

## What I still want

- One index with all themes and full-size previews.
- Automatic contrast checks in CI.
- A light theme that really works in GTK apps, not only in the terminal.

Until then, the repositories are on
[GitHub](https://github.com/floatingskies).
