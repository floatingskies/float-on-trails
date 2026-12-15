---
title: "Theming Linux is design, not decoration"
date: "2026-12-09"
leitura: 5
tags: [linux, design, omarchy, gtk]
summary: "A theme is not a wallpaper. It is typography, contrast, spacing and respect for the hardware. A defence from someone who spends hours tuning a bar."
---

There is a line that shows up in every ricing conversation: "why do you waste
time on that?". The short answer is that I like it. The long answer is that
theming is interface design applied to a system I use eight hours a day.

## A theme is a visual contract

A good theme does not just change the button colour. It decides:

- **Contrast.** Text on background, button on panel, focus state on everything.
- **Hierarchy.** What is a title, what is body, what is meta information.
- **Rhythm.** Spacing between items, line height, corner radius.
- **Consistency.** The same accent in GTK, terminal, browser and window manager.

When one of those pieces is missing, the system looks "good in a screenshot" and
is tiring to use. That is the difference between a palette and a theme.

## The Omarchy case

Omarchy has a way to ship a theme: a folder with colours, font, wallpaper and the
files for each application. I published several variations — Adventure Time,
Quatre, Omakase, Floatiki Aero, Jellypine Night, MangoPi, Aqua Ink and an
extended Tokyo Night.

The interesting work is not picking the colour. It is making the same identity
survive in places with different rules:

- The terminal takes 16 colours and one accent.
- GTK takes a whole stylesheet.
- The bar takes colour per state, with transparency.
- The wallpaper sets the temperature of the whole screen.

Each piece has a technical limit. The theme is the agreement between them.

## Cinnamon, Plasma, GTK

I also keep themes outside Omarchy: the four themes for Cinnamon 6.8 on Linux
Mint 27 (OS X Leopard, OS X Yosemite, Unity 7 and Windows Vista), a retro theme
for BigLinux, an Aero theme for Plasma and a Material icon set. Each exists
because the desktop I was using had a real gap — a broken theme, bad contrast, a
missing icon.

A theme is not only taste. It is maintenance: when a library renames a selector,
the theme breaks. Whoever publishes has to keep up.

## NixOS changed how I configure

My Sway setup and my KDE setup are versioned in Nix. That solves an old problem:
configuration spread over twenty files, half of them written by an app that
overwrites what you wrote.

With Nix, the config is declarative and reproducible. So is the theme. If I break
something, I go back one commit. If I change machines, I apply the same file. The
cost is the learning curve; the gain is to stop fixing the same thing on every
reinstall.

## Old system design

My interest in old machines is not nostalgia. It is restriction. When hardware is
limited, every interface decision has weight: animation costs, transparency costs,
a heavy font costs.

Designing with restriction teaches what is essential. A theme that runs smooth on
a 2012 laptop probably runs smooth anywhere. Hence the motto: **old, but not
obsolete**. It is not about using old things for sport. It is about making good
things that do not demand a new machine.

## If you want to start

1. Pick a palette with measured contrast, not by eye.
2. Define one font for interface and one for code.
3. Apply it to one app. See if the focus state shows up.
4. Only then spread it to the rest of the system.
5. Version it. A theme without history is a theme that disappears.

And yes, the wallpaper matters. It is the background of everything you read.
