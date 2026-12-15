---
title: "My dev environment: Mint 27, Go and two frameworks"
date: "2026-12-13"
leitura: 6
tags: [linux, mint, go, python, rust, environment]
summary: "What runs on my machine: Linux Mint 27, Go for a small binary, Python to edit fast, Rust to trust the build. And the themes I really use."
---

Everyone who programs has an environment. Mine is less original than it looks and
more decided than it looks. This post is its portrait.

## The system: Linux Mint 27

I work on **Linux Mint 27 "Adrien"**, with Cinnamon 6.8. Not for novelty: for
predictability. I use the desktop all day, and it has to be light and do what I
expect without me fixing it every week. Wayland is no longer experimental in
this release, and the desktop is the one I have known since childhood.

That does not mean I stay in one place. I test distros because I like to try
things, and spending an afternoon on an install that breaks teaches more than
reading a manual. My [distro-journal](https://github.com/floatingskies/distro-journal)
exists for that: logging what worked on each one so I do not repeat the mistake.

My most used themes, all for Omarchy and GTK:

| Theme | Why |
| --- | --- |
| **Breath of the Wild** | Hyrule night, parchment text, Sheikah cyan. Easier on the eyes at dawn. |
| **Adventure Time** | Ooo indigo, warm cream, Jake yellow. The happiest of the list. |
| **Floatiki Aero** | Frosted glass, teal background and aqua accent. Frutiger Aero nostalgia in Hyprland. |

All three come from one `colors.toml` and drive terminal, Neovim, VS Code, btop
and shell. I change theme when the day changes mood, not when the screenshot
looks good.

## The languages, and what each is for

| Language | Use | Why |
| --- | --- | --- |
| **Go** | Small binary that stays on | Fast compile, no runtime, opens in milliseconds. That is Mangoamp. |
| **Python** | Edit and see it now | Python on Trails reads the project on every request. Changed template, reloaded. |
| **Rust** | A build I trust | Rush compiles to one binary. `cargo test` and `clippy` before publishing. |

### Go

Go came in through Mangoamp. I wanted a radio player that stayed open all day
without eating memory. I learned to like the language for the wrong reason: it
has no charm at all, and that is a quality. Explicit errors, no hidden
exceptions, no framework magic.

### Python on Trails

Python is where I write fastest. `trails serve` on port 4000, save the file,
press F5. When I am writing text or testing layout, I do not want to wait for a
compile. The blog you are reading is built with it.

### Rust on Rush

Rust is for what needs to last. The same framework exists in Rust, with the same
convention, and the guide is built with it in CI. The loop:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

If the first three pass, I trust what the last one produces.

## The rest of the environment

Desktop configuration in Nix: `kde-nix` for KDE and `swayhome-nix` for NixOS with
Sway. [omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles) sets up
a Tokyo Night desktop on Debian GNOME without `sudo`, for a machine that is not
mine.

Beyond that: terminal, `git` and an editor. I do not keep a stack of ten tools.
The fewer moving parts, the fewer things break on Friday.

## Music to settle down

I work listening to music. It is not a lifestyle preference; it is a need. I am
autistic, and constant sound helps settle my head and keep focus on one thing.
Silence, for me, is inner noise.

That is why Mangoamp exists. Lofi, ambient, synthwave, chiptune. No ads, no
login, no algorithm deciding for me. A station list and a play button. The right
music does not change what I do; it lets me do it.

## What a day looks like

1. Open the terminal and Mangoamp.
2. Pick a station.
3. Read the issue, open the project.
4. `serve`, edit, test.
5. `cargo test` before committing.
6. Write the documentation for what I just did.

No meetings. There are interruptions from myself, because one idea pulls the
next. The environment is boring on purpose: it exists so I do not think about it.

If you want to copy something, the repositories are on
[GitHub](https://github.com/floatingskies). The theme I change. The flow, I do not.
