---
title: "Packaging is the work nobody sees"
date: "2026-11-30"
leitura: 6
tags: [linux, debian, packaging, distribution]
summary: "Arcana Linux, Floatfin and dotfiles: the part of the project that never appears in a screenshot, but decides if it installs on someone else's machine."
---

There is a step in every software project that nobody talks about: making it
install. It is the step that separates "look what I made" from "look what you
can use".

I spent a big part of the year on it.

## Arcana Linux

Arcana is a desktop for old 64-bit PCs: Debian sid with PikaOS packages rebuilt
for `x86-64-v2`.

That detail is the whole project. PikaOS compiles for `x86-64-v3`, which needs
AVX2, FMA and BMI. An Intel Sandy Bridge does not have them. The program starts
and dies with `SIGILL`, the most confusing error for someone who just wanted to
open a browser.

So Arcana rebuilds every package for v2, checks the CPU before installing and
stops before touching the disk. It uses Calamares, GRUB on UEFI and BIOS, and
has its own identity: name, logo, color, wallpaper. The PikaOS package stays
there, with its license.

After the first login, `arcana-welcome` updates, installs software, sets up
Flathub and shows help. Once. That is it.

And before every push:

```bash
v2/ci/preflight.sh
```

The script checks branding, recipe, wallpaper and a bunch of things I forget. A
check script is not bureaucracy. It is memory.

## Floatfin

Floatfin is the other end: a Fedora atomic image, Budgie and MacBook editions,
fox branding and a CLI called `float`. The idea is the same as Arcana with
another base: a system that does not break when it updates, with an identity
that is not just a swapped theme.

An atomic image changes the logic. You do not fix the system in place; you build
another image. That is great for someone else's machine and annoying for
whoever develops. I accepted the deal.

## Dotfiles and NixOS

I also keep desktop configuration in Nix: `kde-nix`, `swayhome-nix` and
`omadeb-dotfiles`, which installs a Tokyo Night desktop on Debian GNOME without
`sudo`.

Nix solves reproducibility and charges a learning curve. Writing the config from
scratch is easy. Explaining why it works is the job.

## What packaging teaches

- **Users do not read logs.** If the install fails, the message must say what to
  do, not where the line is.
- **A dependency is a contract.** Updating a library can break the machine of
  someone you will never meet.
- **Testing on old hardware is mandatory.** An emulator does not give a real
  `SIGILL`.
- **Documentation is part of the package.** Without an install page, the project
  does not exist for whoever arrived now.

I learned more about glibc, ABI and CPU reading build logs than in any class. It
is not pretty. It is useful.

## One opinion

A distro is not a wallpaper with a name. It is a decision about what breaks, for
whom, and with which error message. Whoever just swaps the theme and calls it a
distro is making a theme — which is also valid, but it is another job.

The invisible work is what I want to keep doing. When it is well done, nobody
notices. That is exactly the point.

Repositories:
[Arcana](https://github.com/floatingskies/arcana-linux),
[Floatfin](https://github.com/floatingskies/floatfin),
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles).
