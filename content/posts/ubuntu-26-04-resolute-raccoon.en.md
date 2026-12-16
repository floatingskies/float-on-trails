---
title: "Ubuntu 26.04 LTS Resolute Raccoon: what really changes"
date: "2026-12-15"
leitura: 7
tags: [linux, ubuntu, release, lts]
summary: "Released on 23 April 2026, Resolute Raccoon is the eleventh Ubuntu LTS. Kernel 7.0, GNOME 50, Wayland for good and Rust in place of sudo and coreutils."
---

**Ubuntu 26.04 LTS**, codenamed **Resolute Raccoon**, arrived on 23 April 2026
and reaches the end of the year with its first point release, 26.04.1, out in
August. It is Ubuntu's eleventh LTS and, to me, the most "transition" release
since 20.04, except this time the transition is toward a system that is truly
more secure and more modern.

## The essentials

- **Linux 7.0 kernel** out of the box, on both the GA and HWE stacks.
- **GNOME 50** with Wayland as the only working session.
- **Rust as the base**: sudo and the main coreutils were replaced by their
  Rust versions.
- **TPM-backed disk encryption** as an installer option.
- **LTS support until April 2031**, extensible to 15 years with Ubuntu Pro.

## Desktop

GNOME 50 makes the desktop smoother: faster animations, fractional scaling and
variable refresh rate (VRR) out of experimental, plus better touch and gesture
support. Wayland is no longer a choice; X.org is gone for good.

The default apps also changed name and look. The new lineup includes
**Papers** (document viewer), **Loupe** (image viewer), **Ptyxis** (terminal)
and **Resources** (system monitor). GIMP took a big jump: from 2.10 to
**3.2**, and that is where [PhotoGIMP](/posts/photogimp-gimp-com-cara-de-photoshop)
shines.

Other updates worth naming:

- Firefox 150
- LibreOffice 25.8
- Thunderbird 140 "Eclipse"
- NVIDIA CUDA and AMD ROCm natively in Ubuntu repositories, great for people
  using the machine for AI or rendering.

## For NVIDIA card users

This is the part that interests me most as someone who deals with drivers every
day. 26.04 treats NVIDIA proprietary drivers as first-class citizens on Wayland:
support for the latest production drivers, per-monitor scaling and VRR. It is
still worth checking which driver is installed with `ubuntu-drivers devices`
before upgrading, because the jump from kernel 6.8 to 7.0 needs a compatible
module.

## Should you upgrade?

For work machines and servers already on 24.04: yes, with normal planning. The
upgrade path opened in September 2026 and by December it is well tested.
26.04.2 is scheduled for February 2027, so anyone who wants maximum maturity
can wait a few more months.

For Linux Mint users, 26.04 is the base of Mint 27: everything I described here
shows up wrapped in Cinnamon and in the themes I published.

## What I think

Resolute Raccoon is not the loudest Ubuntu release, and that is good. It swaps
the foundation (kernel, Wayland, Rust, TPM) with LTS care. If you have a
machine from around 2020 onward, this is one of the best moments to move to
Ubuntu. If the machine is older, check the graphics driver and test from a live
USB first; then tell me what broke.
