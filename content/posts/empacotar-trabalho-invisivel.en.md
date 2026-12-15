---
title: "Packaging is the work nobody sees"
date: "2026-11-30"
leitura: 5
tags: [linux, fedora, packaging, distribution]
summary: "Floatblue, dotfiles and atomic images: the part of a project that never shows up in a screenshot, but decides whether it installs on someone else's machine."
---

There is a step in software that almost nobody talks about: making it install.
That step separates "look what I made" from "look what you can use". I spent
most of this year on it.

## Float Labs and Floatblue

[Float Labs](https://github.com/float-labs-devel) is the lab where this work
lives. The project shipping today is **Floatblue**: a Fedora Atomic image built
with BlueBuild, with GNOME on Bluefin DX, the lab's GTK4 apps and `yogurt`, the
system command line. Kifloat (KDE Plasma) and CoreFloat (server) are planned.

Atomic images change the logic. You do not fix the system in place; you build
another image. For someone else's machine that is great: if an update goes
wrong, you just roll back. For the developer it is harder: testing does not end
at the build, it ends on the real machine. I accepted the deal.

The lab has no company, no sponsor and no ads. It is one maintainer and a
hardware report from whoever shows up. The site is
[float-labs-devel.github.io](https://float-labs-devel.github.io/).

## Dotfiles and Nix

I also keep desktop configuration in Nix: `kde-nix`, `swayhome-nix` and
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles), which sets
up a Tokyo Night desktop on Debian GNOME without `sudo`, for a machine that is
not mine.

Nix solves reproducibility and charges a learning curve. Writing the config
from scratch is easy; explaining why it works is the work.

## What packaging teaches

- **Users do not read logs.** If an install fails, the message must say what to
  do, not where the line is.
- **A dependency is a contract.** Updating a library can break the machine of
  someone you will never meet.
- **Old hardware is required.** An emulator does not give the real error; a 3
  to 4 GB laptop does.
- **Documentation is part of the package.** Without an install page, the project
  does not exist for whoever arrived now.

I learned more about kernels, drivers and atomic updates by reading build logs
than in any class. It is not pretty. It is useful.

## An opinion

A distro is not a wallpaper with a name. It is a decision about what breaks,
for whom, and with which error message. Changing only the theme and calling it
a distro is making a theme — which is also valid, but it is another job.

Invisible work is what I want to keep doing. When it is done well, nobody
notices. That is exactly the point.
