---
title: "Mangoamp, Float Suite and the first PR from someone else"
date: "2026-12-14"
leitura: 6
tags: [go, web, terminal, tools]
summary: "The terminal radio got themes, 44 stations and a website. Float Suite got workspace profiles and MangoLoops. And the first pull request from another person arrived."
---

December was a month of tying loose ends. I finished features that were half
done, published the Mangoamp website and translated the whole blog. But the
part that stayed with me was not written by me: it was the first pull request
from another person on one of my projects.

## The PR that was not mine

[narayanls](https://github.com/narayanls) opened
[PR #1](https://github.com/floatingskies/mangoamp/pull/1) on Mangoamp. It was
not a comma fix. It was a complete theme system.

What she delivered:

- **Seven ready themes:** `mango`, `wallpaper`, `terminal`, `catppuccin`,
  `gruvbox`, `nord` and `tokyo-night`. Each one with a light half and a dark
  half.
- **Your own themes in JSON**, in `~/.config/mangoamp/themes/`. A theme extends
  another one and changes only the colours it names.
- **The `wallpaper` theme**, which takes the palette from the desktop
  background with k-means in CIE Lab and repaints itself when the image
  changes.
- **Wallpaper detection** on Omarchy, swww, hyprpaper, pywal, wallust, GNOME,
  Cinnamon, Budgie, KDE, XFCE, feh, nitrogen, macOS and Windows.
- **Validation:** a wrong colour and an unknown role are refused with a clear
  message. A broken file is skipped, and the other themes still load.

And also: no new dependency, `go.mod` untouched, README updated, and `--doctor`
showing the active theme. I read it, ran it and merged it the same day.

## What I learned from reviewing someone else's PR

**A good PR explains itself.** The PR text said what changed, why, and where
the limit was. The review became a test, not archaeology.

**Documentation is part of the code.** Because the theme format was written in
the README, I did not have to ask anything about the JSON.

**The design held.** Mangoamp already kept the screen state apart from the
audio. The theme came in as one more layer, without touching the player. If a
big feature lands without breaking the rest, the design was right.

**A visible error beats a silent one.** A theme with an invalid colour is
skipped and reported. The program does not end up half pretty and quiet.

Her name is in the contributor list, and the default theme is still the same.
That was the best part of the month: seeing that another person could use the
program and change it without talking to me.

## Mangoamp: 44 stations and a website

The radio grew. **30 SomaFM stations** came in, so the list went from 14 to
**44 channels**. There is rock, folk, metal, jazz, soul, reggae, bossa nova,
vaporwave and the late-night ambient rooms.

Each station got its own colour, so the list stays readable under any theme.

```sh
mangoamp folk-forward
mangoamp --list
```

The playlist now lives on disk: the last 80 songs of each station go to
`playlist.json`. Closing the program no longer erases what played.

And Mangoamp got a website: <https://floatingskies.github.io/mangoamp>. It is
built with **Rust on Rush**, the same framework as this blog. CI clones
Trails & Rush and builds the `rush` binary before the site build, so the site
uses the version of the day, not an old package.

The release flow changed too. A tag publishes the stable version. A push to
`main` and a Saturday run publish a preview. There are six packages, with
checksums the installer verifies. The current version is v0.3.1.

## Float Suite: workspace profiles and MangoLoops

Float Suite got **workspace profiles**. You pick the program you already know,
and the interface changes:

| App | Profiles |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

The profile changes panels, shortcuts and density. It does not change the
document. This week the profiles also started to follow the theme and to have a
real layout, instead of only hiding buttons.

**MangoLoops** is the new app, and the fifth in the suite: a beat studio with a
step sequencer, piano roll, playlist and mixer. It exports WAV and keeps the
project on your device. The inspiration is FL Studio, down to the dark screen.

I also fixed Thesis: footnotes in the export, page-break alignment, quotes that
escaped the wrong way, and the cursor that got stuck after leaving a quote.

Everything is still without an account, without a cloud and without a server.
The cost is that the backup is yours. The gain is that nobody has to trust me
to keep a text.

## The rest of December

In **Trails & Rush**, the two ports match again: routes per language,
translation files, feeds, pagination, tag pages, incremental builds and live
reload. Each entry can now have one file per language, and the build uses the
original when a translation is missing.

That is what let this blog exist in six languages, with 17 posts in each one.
I also wrote the four Arch and Hyprland TUIs — packages, services, keybinds and
snapshots — and improved the blocking rules in Quiet.

I still have dependency PRs open on Float Suite, from Dependabot. I have not
merged them yet, and I will not pretend I have.

## What I take from this

A small project proves itself when another person can change it. The PR from
narayanls was the most honest test Mangoamp has had so far.

If you use one of these programs and miss something, open an issue. Say the
system and what happened. If you can work on the code, send the PR. The worst
that can happen is that I ask for a change — and that is a conversation, not a
closed door.

Thank you, narayanls.
