---
title: "Linux drivers: a practical and calm guide"
date: "2026-12-11"
leitura: 7
tags: [linux, drivers, guide, nvidia, wi-fi]
summary: "Graphics card, Wi-Fi, printer and Bluetooth: the script I use to find out what the hardware is, which driver is loaded and what to do when nothing works."
---

If one word scares people starting on Linux, it is "driver". The good news is
that most of the time the driver is already in the kernel and works on its
own. The bad news is that when it does not work, it takes effort. This is the
script I follow to solve it.

## 1. Find out what the hardware is

Before anything else, you need to know what is inside. `inxi` is the Swiss
army knife:

```bash
inxi -Fz
```

To see only video, network and sound:

```bash
inxi -G
inxi -N
inxi -A
```

And for the specific device:

```bash
lspci -nn | grep -i vga
lspci -k
```

`lspci -k` shows the device, the driver in use and the kernel module
(`Kernel driver in use`). It is the first piece of info you will want in any
forum.

## 2. See which driver is loaded

```bash
lsmod | grep -i nvidia
lsmod | grep -i wifi
dmesg | grep -i firmware
```

If `firmware` is missing in `dmesg`, it is almost always a vendor firmware
package that was not installed. On Debian and Ubuntu, look for
`firmware-iwlwifi`, `firmware-realtek` or `firmware-misc-nonfree`.

## 3. Graphics card

**NVIDIA** usually takes more work, because the proprietary driver must match the
kernel version.

```bash
ubuntu-drivers devices
sudo ubuntu-drivers autoinstall
```

On Linux Mint there is the **Driver Manager**, a graphical interface for the
same thing. If you use a system with frequent kernel updates, install the
driver from the distro repository instead of downloading the `.run` file from
NVIDIA's site. That way `dkms` rebuilds the module on every new kernel.

**AMD** and **Intel** use open drivers in the kernel (`amdgpu`, `i915`, `xe`).
If the card is recent and performance is bad, it is usually an old kernel, not
a missing driver.

## 4. Wi-Fi and Bluetooth

Check whether the adapter shows up and whether it is blocked:

```bash
rfkill list
nmcli device status
```

`Soft blocked: yes` is fixed with `rfkill unblock wifi`. If the adapter does
not show up at all, the problem is firmware or module. Broadcom cards are a
case of their own: many need the `broadcom-wl` driver or
`firmware-b43-installer`.

## 5. Printers

The smoothest path today is CUPS with the manufacturer's own driverless
support:

```bash
sudo apt install cups cups-client printer-driver-all
```

Go to `http://localhost:631` and add the printer. If the printer speaks
driverless/IPP, CUPS finds it on the network by itself. For all-in-ones,
install the vendor package (HPLIP for HP).

## 6. When nothing solves it

1. Read `dmesg` again after plugging the device in.
2. Update the system and reboot with the newest kernel.
3. Check whether **Secure Boot** is blocking the module (common with NVIDIA).
4. Test on a live USB of another distro to see if the hardware works.
5. Search the device ID (`lspci -nn`) in bug trackers and forums.

## A tip that helps a lot

It helps to write down what you changed. Drivers are the part of the system that breaks
most on update, and knowing how to go back is half the work. If you use an
immutable system like my Floatblue, rollback is even simpler.

If a step is still unclear, ping me on GitHub. If your Wi-Fi is Broadcom, I have
a guide just for that: [Broadcom Wi-Fi on Linux](/posts/broadcom-wifi-no-linux).
And for old Macs, there is the [old Macs on Linux guide](/posts/macs-antigos-no-linux).
If you want to understand Ubuntu 26.04, which has new support for CUDA and ROCm,
I already wrote about it here on the blog.
