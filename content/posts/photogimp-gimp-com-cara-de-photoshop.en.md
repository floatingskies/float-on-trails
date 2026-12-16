---
title: "PhotoGIMP: GIMP with a Photoshop face"
date: "2026-12-16"
leitura: 5
tags: [linux, apps, gimp, design]
summary: "PhotoGIMP is not a new editor: it is a patch that reorganizes GIMP 3 for people coming from Photoshop. Worth it? It depends on what you want from your workflow."
---

People who leave Photoshop and open GIMP for the first time usually have the
same reaction: the tools are in another place, the shortcuts are different and
the canvas space feels smaller than it should. **PhotoGIMP** exists to fix
exactly that friction.

## What it is

PhotoGIMP is a community patch for **GIMP 3+**, maintained by the Diolinux
people. The important word is *patch*: it is not a separate program and does
not replace GIMP. You install normal GIMP and apply PhotoGIMP on top of your
profile settings.

What changes after applying it:

- The toolbox becomes a single column, like in Photoshop.
- Keyboard shortcuts follow Adobe's official documentation for Windows.
- The canvas gets more space, with slimmer panels and bars.
- The menu and layout get closer to what a Photoshop user expects.
- Its own splash screen, icon and name, with a `.desktop` entry in the menu.

## How to install on Linux

The simplest path is to download the latest version from the
[PhotoGIMP repository](https://github.com/Diolinux/PhotoGIMP) and copy the
files into the GIMP profile, at `~/.config/GIMP/3.0/`.

1. Open GIMP once and close it, so it creates the config folder.
2. Back up `~/.config/GIMP/3.0/` before touching anything.
3. Extract the PhotoGIMP contents into that folder.
4. Open GIMP again. The layout is already in Photoshop style.

If you use GIMP 3.2, the version that arrived in Ubuntu 26.04 LTS and Linux
Mint 27, check the patch release notes, because every major GIMP release
changes some detail of theme or paths.

## Is it worth it?

For someone leaving Photoshop for good: yes. PhotoGIMP removes the first
friction and lets you work while you learn GIMP's real differences, which are
the filters, the blend modes and working with text.

For someone who has used GIMP for years: maybe not. The default layout is good
and many people prefer the original shortcuts. The best move is to test with a
separate profile, or simply keep your old `~/.config/GIMP` folder to go back.

What I like about PhotoGIMP is the intention: it does not try to hide that GIMP
is another program. It just builds the bridge so the next step does not hurt.
And on a system where nobody needs a subscription to edit an image, a bridge
like that is worth gold.

If you want to compare it with another open and newer proposal, I also wrote
about [ArtCraft](/posts/artcraft-apps-em-rust), the family of Rust apps that
tries to rebuild Photoshop and Office from scratch.
