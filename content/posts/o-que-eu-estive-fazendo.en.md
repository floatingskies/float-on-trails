---
title: "New projects and what I have been up to"
date: "2026-12-14"
leitura: 6
tags: [personal, projects, lua, linux]
summary: "A shell for Niri, a third framework in Lua, a steadier Float Suite and a bigger Mangoamp. A picture of what changed since the last review."
---

Since the last review post I have not stopped. I finished things that were half
done, started two new ones and spent a lot of time fixing what already existed.
Instead of waiting for the end of the month, I will tell you now.

## Amriel shell

The [Amriel shell](https://github.com/floatingskies/amriel-shell) is the new
project that changed my routine the most. It is dotfiles for a Niri desktop
with Noctalia, built from three references I like: a dark mauve setup, a light
lavender one and a Niri bar layout.

The part I enjoyed most was the Luau plugin. It draws the menu, the settings
panel and the keybind list inside Noctalia itself, with no extra GTK app. It
has a dark and light switch, palette, bar height, a dock in four positions,
blur and corner presets, night light and a BR-ABNT2 keyboard layout with `us`
as the second layout.

The detail I use the most: the keybind panel reads `niri/config.kdl` and turns
every bind into plain words. When I forget what a key does, I do not need to
open the file.

## Lua on Moonstone

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) got a third
member: [Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone).
The idea is the same as the other two: a site is a folder with conventions, not
a stack of configuration. The same design now exists in Rust, Python and Lua.

Moonstone is a Lua script that runs on Lua 5.4 and has no package
dependencies. It reads `config/routes.toml`, controllers and models, parses
front matter and Markdown, renders Jinja-style templates with inheritance and
blocks, resolves `base_url`, writes `404.html`, a sitemap, `robots.txt` and an
Atom feed, and has the same `init`, `generate`, `serve` and `build` commands.

I wrote the template engine, the TOML reader and the Markdown renderer inside
the repository because the point here is to depend on nothing but Lua. The test
suite covers links with and without a subpath, a full build, drafts,
pagination, tags and both generators.

## Separate repositories

Each framework now has its own repository on GitHub:

- [rust-on-rush](https://github.com/floatingskies/rust-on-rush)
- [python-on-trails](https://github.com/floatingskies/python-on-trails)
- [lua-on-moonstone](https://github.com/floatingskies/lua-on-moonstone)

[trails-and-rush](https://github.com/floatingskies/trails-and-rush) stays as
the umbrella with the documentation and the code for all three. Separating
made each project easier to install and cite, and the guide got a page for Lua.

## Float Suite

[Float Suite](https://github.com/floatingskies/float-suite) reached version
5.4.1 and I went through it with a fine comb. MangoLoops is now a full member:
a beat studio with a step sequencer, piano roll, playlist and mixer, that
exports WAV and keeps the project on the device.

Workspace profiles are no longer just a colour: Paint, Inkling, Thesis and
Notebase got shared tokens, a command registry and remapped shortcuts. The
profile dialog lists every key that changes.

During the review I found small but annoying things: the copy said "three
tools" in one place and "four" in another, now it is five; the portal CSS had
an extra brace; the cards showed old versions; and the lockfile was stuck at
5.3.3. I also fixed the HUD menu, which ran commands without going through the
registry, and added closing the mobile menu with `Esc`.

## Mangoamp

[Mangoamp](https://github.com/floatingskies/mangoamp) grew a lot since the
first post. It went from 14 to 44 stations, with thirty SomaFM channels adding
rock, folk, metal and ambient. The track history became a real playlist, with a
cursor, filter, favourites and a *TRACK* window that explains artist, title and
station.

There are seven themes, including one that takes the palette from the wallpaper
with k-means in CIE Lab. Volume and pause talk to `mpv` over a socket, so a
volume change does not restart the stream.

## What comes next

The short plan is to finish translating the new guide pages, publish Amriel
with screenshots of the three references and answer the open Float Suite
issues. The long plan is the same as always: keep building tools that do not
ask for an account and that last longer than the server that created them.

If you want to follow along, the repositories are all on
[GitHub](https://github.com/floatingskies).
