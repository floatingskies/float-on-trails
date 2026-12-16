---
title: "Ubuntu 26.10 Stonking Stingray: a preview of the next LTS"
date: "2026-12-16"
leitura: 6
tags: [linux, ubuntu, release]
summary: "Out on 15 October 2026 with GNOME 51, opt-in speech-to-text, post-quantum package signing and Rust across the coreutils. Worth testing, but not for people who want peace."
---

**Ubuntu 26.10**, codenamed **Stonking Stingray**, was released on 15 October
2026. Like every interim release, it is not for production nor for people who
want to sleep well: it is the lab where Canonical tests what will become Ubuntu
28.04 LTS later on. Even so, it has too much good stuff to ignore.

## Desktop: GNOME 51

GNOME 51 is the center of the experience. The improvements you notice most day
to day:

- A more responsive desktop, with smoother animations under load.
- Monitors remember brightness across reboots and HDR changes.
- Monitor arrangement with improved center-aligned snapping.
- Automatic screen rotation and orientation lock on devices with an
  accelerometer.
- Touchpad disabled automatically when a mouse is connected.
- Network settings with DNS search domains and improved fingerprint enrollment.
- Files showing a count when dragging multiple files and grouped notifications.

## What Canonical put underneath

26.10 is the first Ubuntu where the migration to **Rust coreutils** is complete.
`sudo` had already debuted in 26.04; now the whole set closes the loop. Package
signing moved to **post-quantum** algorithms, a preparation for the day quantum
computers become a real threat to the cryptography we use today.

**Myna** also arrived, Ubuntu's speech-to-text agent, with real-time recognition
and visual feedback while you speak. It is opt-in and built with privacy in
mind, and the feature is off by default.

Support for **TPM-backed disk encryption** expanded to more devices, and
enterprise identity integration became simpler.

## Should you install it?

If you want to see Ubuntu's future, yes, on a test machine or a virtual one.
If you use the computer for work, stay on 26.04 LTS: 26.10 has six months of
life after release and will need another upgrade in April.

I like to install interim releases on a USB stick and in a virtual machine. It
is the cheapest way to learn what is coming without paying the price in
stability. And, as always: read the release notes and back up first.
