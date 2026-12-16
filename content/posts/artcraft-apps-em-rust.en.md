---
title: "ArtCraft: Adobe and Office rewritten in Rust"
date: "2026-12-16"
leitura: 6
tags: [linux, apps, rust, open source, design]
summary: "PhotoCraft, VectorCraft, FilmCraft and more: the ArtCraft family rebuilt the best-known creative apps from scratch. It is alpha, it is promising, and it deserves a calm test."
---

A question comes back every time someone tries to use Linux for creative work:
what if I need to open a PSD, edit a video or work on a spreadsheet? GIMP and
LibreOffice cover a lot, but the layout and the flows are different.
**ArtCraft** appeared in 2026 with a bold proposal: rewrite those tools from
scratch, in Rust and open source.

## What the ArtCraft family is

The project is led by Brandon Thomas and gathers desktop apps for Linux, macOS
and Windows, all in Rust. The list grew fast. The main ones:

- **PhotoCraft**: layered image editing, inspired by Photoshop.
- **VectorCraft**: vector illustration, in place of Illustrator.
- **FilmCraft**: non-linear video editing, in the style of Premiere.
- **LightCraft**: photo library and RAW development, like Lightroom.
- **PdfCraft**: reading and working with PDF, along the lines of Acrobat.
- Plus versions for text, spreadsheets, presentations, motion and layout.

PhotoCraft was the first to explode: it passed 76,000 stars on GitHub in a few
weeks. According to the project, it is a clean-room reimplementation with
layers, masks, layer styles, smart objects, a brush engine and support for
opening and saving `.psd`. On Linux, GPU acceleration uses Vulkan.

## What it is and what it is not yet

Here I have to be honest: **everything is alpha**. The authors themselves mark
the apps as in development. None of them replaces Photoshop or Word today for
work that cannot fail. It is the kind of project you test, report bugs on and
follow, without throwing away your old workflow in the first week.

The other detail that sparked discussion is that the apps were written with the
help of AI agents. That raises fair questions about quality and maintenance.
The practical answer is the usual one: do not trust the announcement, open the
app, try to do your real work and see what happens.

## Why it matters for Linux

Even in alpha, ArtCraft matters for two reasons.

First, because it is native on Linux and uses real modern technology: Rust,
Vulkan and cross-platform packaging. It is not a 300 MB Electron wrapper.

Second, because it shows that the "open alternative" path does not have to be
only reimplementing what exists in GTK, slowly. You can attack the format
compatibility and shortcut problem directly, which is what keeps people on
paid software.

Until it matures, [PhotoGIMP](/posts/photogimp-gimp-com-cara-de-photoshop)
stays the safest way to use GIMP with a Photoshop mindset. But I will keep an
eye on ArtCraft: if quality follows the pace of its releases, it can change the
game in the Linux creative office.
