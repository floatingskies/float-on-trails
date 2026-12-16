---
title: "Linux Mint 27: coming home"
date: "2026-12-15"
leitura: 9
tags: [linux, mint, themes, wayland, personal]
summary: "I spent a year and a half fighting with Mint 22. Mint 27, still in beta, gave me back a computer I like to use: traditional, modern, with Wayland and four new themes."
---

I left CachyOS. The system is now **Linux Mint 27 "Adrien"**, still in beta.
This time the change was not curiosity: I spent a year and a half with Mint 22
giving me headaches, and Cinnamon 6.8 finally fixed what I was missing.

## A year and a half on Mint 22

It was not one problem. It was many small ones, the kind that shows up every
week. An update that broke something, a desktop that stuttered, details I fixed
and that came back two days later. I liked Mint, but I was tired of patching
it.

That is what led me to try other things. CachyOS was fast and modern, and Niri
taught me a lot about how I want to use my computer. But I wanted a desktop I
did not have to build every day. I wanted to come home and find everything in
its place.

## What Mint 27 is

Linux Mint 27 has been in beta since late November, on top of Ubuntu 26.04
LTS and kernel 7.0. The focus is Cinnamon 6.8, with Xfce and MATE editions
too. It is a long support release, until 2031, and the stable version is
planned for around Christmas.

Beta is beta. The Mint team itself asks people to test it on a spare machine
or a virtual machine, and I know the risk. But what already works is good
enough that I want to stay.

## A traditional desktop, modern and with Wayland

Mint was always the home of the traditional desktop: bottom panel, app menu,
window list, icons on the desktop. No reinventing how you use the computer.

In Cinnamon 6.8 the **Wayland session is no longer experimental**. 3D
acceleration, fractional scaling on HiDPI screens, keyboard layouts, input
methods (IBus and Fcitx5) and one-to-one touch gestures that follow your
finger. There is a new lock screen and screensaver, and a different wallpaper
per monitor. X11 is still the default session, and that is an honest choice:
stay on X11 if you need stability, pick Wayland at login if you want the
future.

That is the mix I wanted: a desktop I understand from end to end, a look made
for people, and Wayland without drama. And most of all, a computer that feels
new again. It is fast, it handles what I do, and it lets me change it the way I
like. Customizing is fun again, not a repair job.

## Smells like home

Part of this is memory.

I started using a computer at the age of three, on Windows 7. It was the system
of my whole childhood. The taskbar, the Aero buttons, the wallpaper I kept
changing, the Start menu I opened just to look at. I used Windows 7 for many
years, until the day I had to say goodbye. It got old and the world moved on,
but the memories stayed.

Along the way there was Ubuntu too. 14.04 and 16.04 with Unity were my first
real contact with Linux, and I keep good memories of them: the bar on the left,
the icons, the feeling of standing in front of something different.

Mint 27 reminds me of both without copying either. It is familiar the way
Windows 7 was familiar, good looking without shouting, and it has the same
desktop logic I learned to use as a child. It is not empty nostalgia: it is a
place where I know where things are.

I was born on 26 June 2008. In 2026 I am 18, and I am at a new beginning. A lot
has changed, and change needs firm ground. Mint 27 is part of that. The good
memories of Windows 7 and of Ubuntu with Unity did not stay in the past: they
are the way I want to use my computer now, while I build the next stage of my
life.

## Four themes, four systems

I used the move to finish a project that was on hold: **four themes for
Cinnamon 6.8**, each based on a different operating system. They are real
themes, not wallpapers. They change the window, panel, buttons, menus, GTK
3.24, GTK 4 (light and dark) and libadwaita 1.5, 1.7 and 1.9.

| Theme | Base | What it brings |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | Fine pinstripes, blue gel buttons, gumdrops and glass windows |
| **OS X Yosemite** | OS X 10.10 | Flat and light, translucent bars and the #2975E9 blue |
| **Unity 7** | Ubuntu | Dark panel, left launcher and Ubuntu orange |
| **Windows Vista** | Windows Vista | Aero glass, deep teal border and glossy buttons |

Installing is simple: download the zip from the release and extract it into
`~/.themes`, or clone the repository straight there. Then pick it in Settings
→ Themes. Since Cinnamon 6.8 is the one in Mint 27, all four open correctly
on the new version.

The code for all four is on GitHub:

- [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)
- [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)
- [Unity 7](https://github.com/floatingskies/Unity-7)
- [Windows Vista](https://github.com/floatingskies/Windows-Vista)

The blog changed too: this page now uses a look inspired by the Linux Mint
blog and Clement Lefebvre's blog, with a green bar, light paper and serif
titles. It is the same theme idea, brought to the web.

## What I built in the meantime

Changing systems did not stop the projects.

[Amriel shell](https://github.com/floatingskies/amriel-shell) is a Niri desktop
with Noctalia in dotfiles, with a Luau plugin that draws the menu, the settings
and the shortcuts inside the bar itself.

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) got a third
member: [Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone).
The same idea of a site as a folder with conventions now exists in Rust, Python
and Lua. This blog is built with Python on Trails.

[Float Suite](https://github.com/floatingskies/float-suite) reached 5.4.1 with
MangoLoops, a beat studio with a sequencer, piano roll, playlist and mixer. All
without accounts, cloud or server.

I also wrote the four Arch and Hyprland TUIs (packages, services, keybinds and
snapshots), improved the Quiet rules and published a family of Omarchy themes.

## Mangoamp: the terminal radio grew

[Mangoamp](https://github.com/floatingskies/mangoamp) started as a small radio
player for the terminal. The current version (v0.3.1) is much bigger.

- **44 stations**, with the 30 from SomaFM joining as rock, folk, metal, jazz,
  bossa nova, vaporwave and ambient.
- **A real playlist**, Winamp style: Mangoamp writes down the announced title,
  keeps the station and the time, and the list stays on disk in `playlist.json`.
- **Volume and pause without restarting the stream**, because the keys now talk
  to `mpv` through a control socket.
- **Seven themes**, including one that takes the palette from the wallpaper
  with k-means in CIE Lab. It came in PR #1 from
  [narayanls](https://github.com/narayanls), the first pull request from
  someone else on one of my projects.
- **TRACK window**, custom stations in JSON, `--doctor` and an installer that
  checks the checksum.

The code is at
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). If you use
it and miss something, open an issue.

## Float Labs

**Float Labs** is my organisation on GitHub,
[float-labs-devel](https://github.com/float-labs-devel). It is an independent
lab for building apps and tools, with no company, no sponsors and no ads.

The project shipping today is **Floatblue**: a Fedora Atomic image built with
BlueBuild, with GNOME on Bluefin DX, the lab's GTK4 apps (notes, calendar,
clocks, calculator, news, appearance, control centre and web apps) and `yogurt`,
the system command line. Kifloat (KDE Plasma) and CoreFloat (server) are
planned. The lab also hosts Float Suite and other open work.

The site is [float-labs-devel.github.io](https://float-labs-devel.github.io/).
Everything is open on GitHub, and I answer in the issues.

## Where I stand

Mint 27 stays. The desktop is predictable, Wayland works, the themes are mine
and the computer feels new again. When the stable version lands at the end of
the year, I will update without changing anything that is already here.

Four systems, four themes, one desktop. And a new life to keep building.
