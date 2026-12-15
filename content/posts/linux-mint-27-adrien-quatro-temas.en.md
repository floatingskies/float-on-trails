---
title: "Linux Mint 27: traditional desktop, Wayland and four themes"
date: "2026-12-15"
leitura: 6
tags: [linux, mint, themes, wayland]
summary: "I left CachyOS for Linux Mint 27 \"Adrien\", still in beta. Cinnamon 6.8 with real Wayland, a traditional desktop I do not have to patch every week, and four new themes based on other systems."
---

I left CachyOS. The system is now **Linux Mint 27 "Adrien"**, still in beta.
It was not a change for fashion: I wanted a desktop I would not have to patch
every week, and Cinnamon 6.8 finally fixed what I was missing.

## What Mint 27 is

Linux Mint 27 has been in beta since late November, on top of Ubuntu 26.04
LTS and kernel 7.0. The focus is Cinnamon 6.8, with Xfce and MATE editions
too. It is a long support release, until 2031, and the stable version is
planned for around Christmas.

Beta is beta. The Mint team itself asks people to test it on a spare machine
or a virtual machine, and I know the risk. But what already works is good
enough that I want to stay.

## Traditional desktop, modern and with Wayland

Mint was always the home of the traditional desktop: bottom panel, app menu,
window list, icons on the desktop. No reinventing how you use the computer.
The difference is that now this lives with current technology.

In Cinnamon 6.8 the **Wayland session is no longer experimental**. 3D
acceleration, fractional scaling on HiDPI screens, keyboard layouts, input
methods (IBus and Fcitx5) and one-to-one touch gestures that follow your
finger. There is a new lock screen and screensaver, and a different wallpaper
per monitor. X11 is still the default session, and that is an honest choice:
stay on X11 if you need stability, pick Wayland at login if you want the
future.

That is the mix I wanted: a desktop I understand from end to end, a look made
for people, and Wayland without drama.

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

## An example of them

I made a page with a live example of the four: click the tabs and see the
panel, the window and the buttons of each one built with CSS only, no images
and no JavaScript.

- Example: [floatingskies.github.io/float-on-trails/temas](https://floatingskies.github.io/float-on-trails/temas)
- Code: [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard),
  [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite),
  [Unity 7](https://github.com/floatingskies/Unity-7),
  [Windows Vista](https://github.com/floatingskies/Windows-Vista)

The blog changed too: this page now uses a look inspired by Aqua, with
pinstripes, gel buttons and a blue bar. It is the same idea as the Leopard
theme, brought to the web.

## Where I stand

Mint 27 stays. The desktop is predictable, Wayland works and the themes are
mine. When the stable version lands at the end of the year, I will update
without changing anything that is already here.

Four systems, four themes, one desktop.
