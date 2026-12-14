---
title: "My dev environment: Omarchy, Go and two frameworks"
date: "2026-12-13"
leitura: 7
tags: [linux, omarchy, go, python, rust, environment]
summary: "What runs on my machine: Omarchy, Go for a small binary, Python to edit fast, Rust to trust the build. And the themes I actually use."
---

Everyone who programs has an environment. Mine is less original than it looks
and more decided than it looks. This post is its picture.

## The system: Omarchy

I work on Omarchy, the Arch base with Hyprland. Not for the novelty: for the
speed of changing one thing without restarting the world. I use the desktop all
day, so it has to be predictable and light.

That does not mean I stay on the same desktop. I test distros because I like to
experiment. And because, I admit, I have a masochistic side: spending the
afternoon in an install that breaks teaches more than an afternoon reading a
manual. My [distro-journal](https://github.com/floatingskies/distro-journal)
exists for that: cataloguing what worked in each one, so I do not repeat the
mistake.

The three themes I have used most so far:

| Theme | Why |
| --- | --- |
| **Breath of the Wild** | Hyrule night, parchment text, Sheikah cyan. Easier on the eyes at dawn. |
| **Adventure Time** | Indigo blue from Ooo, warm cream, Jake yellow. The happiest on the list. |
| **Floatiki Aero** | Frosted glass, teal background and aqua accent. Frutiger Aero nostalgia made in Hyprland. |

All three come from one `colors.toml` and generate terminal, Neovim, VS Code,
btop and the shell. I change theme when the day changes mood, not when the
screenshot looks nice.

## The languages, and what each one is for

I use three languages daily, and each has a clear role.

| Language | Use | Why |
| --- | --- | --- |
| **Go** | Small binary, always on | Compiles fast, runs without a runtime, opens in milliseconds. Mangoamp is that. |
| **Python** | Edit and see it now | Python on Trails reads the project on every request. Template changed, page reloaded. |
| **Rust** | A build I trust | Rush compiles to one binary. `cargo test` and `clippy` before publishing. |

### Go

Go came in through the Mangoamp door. I wanted a radio player that stays open all
day without eating memory. I learned to like the language for the wrong reason:
it has no magic, and that is a quality. Explicit error handling, no hidden
exceptions, no framework trick.

### Python on Trails

Python is where I write fastest. `trails serve` on port 4000, save the file,
press F5. When I am writing text or testing layout, I do not want to wait for a
compile.

The blog you are reading is made with it.

### Rust on Rush

Rust is for what needs to last. The same framework exists in Rust, with the same
convention, and the site guide is built with it in CI. The cycle is:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

If the first three pass, I trust what the last one produces.

## The rest of the environment

Desktop configuration in Nix: `kde-nix` for KDE and `swayhome-nix` for NixOS
with Sway. `omadeb-dotfiles` installs a Tokyo Night desktop on Debian GNOME
without `sudo`, for a machine that is not mine.

Beyond that: a terminal, `git` and an editor. I do not have a stack of ten
tools. The fewer moving parts, the fewer things break on Friday.

## Music to settle down

I work listening to music. It is not a lifestyle preference. It is a need: I am
autistic, and constant sound helps quiet the head and keep focus on one thing.
Silence, for me, is internal noise.

That is why Mangoamp exists. Lofi, ambient, synthwave, chiptune. No ads, no
login, no algorithm deciding for me. A station list and a play button. The right
music does not change what I do; it lets me do it.

## What a day looks like

1. Open the terminal and Mangoamp.
2. Pick a station.
3. Read the issue, open the project.
4. `serve`, edit, test.
5. `cargo test` before committing.
6. Write the documentation for what was just done.

No meetings. There is interruption from myself, because one idea pulls the next.
The environment is boring on purpose: it exists so I do not think about it.

If you want to copy something, the repositories are on
[GitHub](https://github.com/floatingskies). The theme I change. The flow, not.
