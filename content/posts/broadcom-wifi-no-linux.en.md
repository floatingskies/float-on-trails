---
title: "Broadcom Wi-Fi on Linux: a calm guide to fix it"
date: "2026-12-16"
leitura: 7
tags: [linux, drivers, wi-fi, broadcom, guide]
summary: "Broadcom cards show up in many old laptops and Macs. This guide shows how to find the model, pick between b43, brcmfmac and wl, and what to do when Wi-Fi does not appear."
---

If your laptop Wi-Fi disappeared after you installed Linux, there is a good
chance the card is Broadcom. It is common in older Dell, HP, Lenovo and Acer
laptops, and in Macs too. The good news is that there is almost always a fix.
This guide goes slowly, one step at a time.

## First, find out which card it is

Open the terminal and run:

```bash
lspci -nn | grep -i network
lspci -k | grep -A 3 -i network
```

The code `14e4` belongs to Broadcom. `lspci -k` also shows which module is in
use. If you see `Kernel driver in use: b43` or `brcmfmac`, the driver is already
loaded. If nothing shows up, the system has not found the right driver yet.

It also helps to read the system messages:

```bash
dmesg | grep -i brcm
rfkill list
```

If `rfkill` shows `Soft blocked: yes`, just run `rfkill unblock wifi`.

## The three common paths

### 1. b43

This is the open driver used by most old cards, such as the BCM4311, BCM4312,
BCM4318 and BCM4321 series. It needs firmware. On Ubuntu and Linux Mint:

```bash
sudo apt install firmware-b43-installer
```

On Debian, the package is called `firmware-b43-installer`, or
`firmware-b43legacy-installer` for very old models. During install, the package
extracts firmware from a file by Broadcom itself. That is why it asks for
internet. If Wi-Fi is exactly what is down, plug in a network cable or share
your phone connection over USB.

### 2. brcmfmac

This driver comes with the kernel for newer cards, from the BCM4331 series
onward and many Mac cards. It usually works on its own. If it does not, check
that the `linux-firmware` package is up to date and make sure Secure Boot is
not blocking the module.

### 3. wl (Broadcom STA driver)

The `wl` driver is proprietary and solves some models that b43 does not cover,
such as the BCM4313, the BCM4727 and other hybrid cards. On Ubuntu and derived
systems:

```bash
sudo apt install bcmwl-kernel-source
```

On Linux Mint, the easiest path is to open the **Driver Manager**, which is in
the system menu. It shows the available options and installs the driver with one
click.

One thing to keep in mind: `wl` must be rebuilt on every kernel update. The
system does that by itself through `dkms`, but on very new kernels (like Linux
7.0 in Ubuntu 26.04) the package version may not be updated yet. If Wi-Fi stops
after an update, try `b43` or wait for the new package.

## What if the card is hybrid?

Some Broadcom cards show up as two devices. Wi-Fi uses one driver and Bluetooth
uses another. Run `lsusb` and `lspci -nn` to see both. Bluetooth is usually
solved by the same firmware package, so install the firmware before looking for
another problem.

## Checklist for when nothing works

1. Check that the adapter shows up in `lspci` or `lsusb`.
2. Turn off Secure Boot in the BIOS if it is on.
3. Read `dmesg` right after booting and pay attention to firmware lines.
4. Test from a live USB of another distro. If it works there, copy the driver or
   module it uses.
5. Write down the full card code, such as `BCM43142`, and search the Linux Mint
   or Ubuntu forum. Someone has fixed the same model.

## A note for Mac owners

Old Macs usually use Broadcom with the `b43` driver on Linux. It is worth reading
the guide about [old Macs on Linux](/posts/macs-antigos-no-linux) too, which
brings Wi-Fi, keyboard, fan and other tweaks together in one place.

## To wrap up

Broadcom can be annoying, but it is not a monster. Most of the time it is just
missing firmware or the wrong driver. Make one change at a time, reboot and
test. If you still have no signal, leave the card model and your distro in the
GitHub comments so I can try to help.
