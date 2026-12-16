---
title: "Old Macs on Linux: how to give a MacBook or iMac a new life"
date: "2026-12-16"
leitura: 8
tags: [linux, mac, drivers, hardware, guide]
summary: "Old MacBooks, iMacs and Mac minis still have a lot to offer. Learn how to choose the distro, boot from a USB stick, and handle Broadcom Wi-Fi, fans, keyboard and sound without stress."
---

Many people keep an old Mac in a drawer because macOS stopped getting updates.
The good news is that the hardware is usually excellent, and Linux runs very
well on it. With some patience and a few tweaks, it becomes a useful computer
again.

This guide focuses on Intel Macs, roughly from 2006 to 2015. PowerPC Macs are a
different and less common path today.

## Before you start

- Back up what is on the Mac.
- Write down the model from the Apple menu, under "About This Mac".
- Have a USB stick with 8 GB or more.
- Prefer light distros: Linux Mint Xfce or Cinnamon, Ubuntu, Debian or Fedora
  usually work well.

## Choosing the distro and ISO

Macs from 2008 onward use 64-bit EFI and accept current distros without
trouble. Models from 2006 and 2007, with Core Duo or early Core 2 Duo, have
32-bit EFI. On those, the USB stick may not show up in the boot menu. The options
are to use a distro that still supports 32-bit or to install an extra boot
loader.

For Macs from 2008 to 2015, Linux Mint or Ubuntu in 64-bit is a safe choice. If
the machine has 4 GB of RAM or less, Linux Mint Xfce keeps it lighter.

## How to boot from the USB stick

1. Create the USB stick with the program you prefer, such as Balena Etcher.
2. Turn off the Mac and turn it on while holding **Option** (or Alt).
3. Choose the icon that represents the USB stick, usually called "EFI Boot".
4. If the stick does not appear, restart and try again. Some models need a USB
   2.0 stick.

If you want to keep macOS alongside Linux, **rEFInd** gives you a nice boot menu
at startup. It also helps find the Linux system on older Macs. Install rEFInd
from macOS itself, or from Linux using the package from your distro.

## Wi-Fi and Bluetooth: the Broadcom case

This is the part that raises the most questions. Most old Macs use a Broadcom
card. The open `b43` driver usually works well with the firmware package. On
Ubuntu and Linux Mint:

```bash
sudo apt install firmware-b43-installer
```

Some newer models may need the `bcmwl-kernel-source` package or the `brcmfmac`
driver, which already comes with the kernel. If Wi-Fi does not appear, read the
full guide about [Broadcom Wi-Fi on Linux](/posts/broadcom-wifi-no-linux). It
has the step by step with `lspci`, `dmesg` and the troubleshooting checklist.

## Keyboard, function keys and backlight

The keyboard and trackpad on Macs usually work without installing anything,
because they use modules already in the kernel. The brightness, volume and
media keys may need a small tweak in your distro's power settings.

For the backlit keyboard on some MacBooks, there is the `mbp-nvidia-bl` package
or tweaks to the `apple_bl` module. Not every model is fully supported. Search
for your exact Mac name on the Linux Mint forum.

## Fans and temperature

If the MacBook gets hot and the fan stays too quiet, install `mbpfan`:

```bash
sudo apt install mbpfan
```

It reads the sensors and controls the fan. After installing, reboot and check
that the temperature stays stable with normal use.

## Sound and microphone

Sound usually works with the `snd_hda_intel` module. On some models you need to
tell the kernel the sound card model, using something like
`snd_hda_intel.model=imac27`. If sound only comes from the speakers and not the
headphones, search for your Mac model on the forum. Someone always has the same
machine.

## FaceTime HD camera

Some MacBooks and iMacs use a Broadcom camera that needs an extra driver. The
`facetimehd` project on GitHub has instructions to build the module. It is a
more technical step, so leave it for after everything else works.

## Graphics card

Macs with Intel graphics use the `i915` driver, which works well in most cases.
Macs with older AMD or NVIDIA cards use the free `radeon`, `amdgpu` or `nouveau`
drivers. On iMacs, screen brightness may need an extra adjustment, but most
distros already bring tools for it.

## A suggested order

1. Boot from the USB stick and test Wi-Fi, sound and keyboard in live mode.
2. If live mode works well, install the system in dual boot or replacing macOS.
3. Install the firmware and Wi-Fi packages.
4. Adjust fan, brightness and camera, one at a time.
5. Reboot and test after each change.

## Is it worth it?

Yes. An old MacBook with Linux Mint usually becomes fast and quiet, and it still
gets security updates for several years. It is a pleasant way to enjoy nice
hardware that still works well. If you have questions or want to share how it
went on your model, ping me on GitHub.
