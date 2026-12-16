---
title: "Drivers en Linux: una guía práctica y tranquila"
date: "2026-12-11"
leitura: 7
tags: [linux, drivers, guía, nvidia, wi-fi]
summary: "Tarjeta gráfica, Wi-Fi, impresora y Bluetooth: el guion que uso para descubrir cuál es el hardware, qué driver está cargado y qué hacer cuando nada funciona."
---

Si hay una palabra que asusta a quien empieza en Linux, es "driver". La buena
noticia es que, la mayoría de las veces, el driver ya está en el kernel y
funciona solo. La mala es que, cuando no funciona, da trabajo. Este es el guion
que sigo para resolverlo.

## 1. Descubre cuál es el hardware

El primer paso es descubrir qué hay dentro de la máquina. `inxi` es la navaja
suiza:

```bash
inxi -Fz
```

Para ver solo video, red y sonido:

```bash
inxi -G
inxi -N
inxi -A
```

Y para el dispositivo específico:

```bash
lspci -nn | grep -i vga
lspci -k
```

`lspci -k` muestra el dispositivo, el driver en uso y el módulo del kernel
(`Kernel driver in use`). Es la primera información que vas a querer en
cualquier foro.

## 2. Mira qué driver está cargado

```bash
lsmod | grep -i nvidia
lsmod | grep -i wifi
dmesg | grep -i firmware
```

Si aparece `firmware` faltante en `dmesg`, casi siempre es un paquete de
firmware del fabricante que no vino instalado. En Debian y Ubuntu, busca
`firmware-iwlwifi`, `firmware-realtek` o `firmware-misc-nonfree`.

## 3. Tarjeta gráfica

**NVIDIA** suele dar más trabajo, porque el driver propietario tiene que
coincidir con la versión del kernel.

```bash
ubuntu-drivers devices
sudo ubuntu-drivers autoinstall
```

En Linux Mint existe el **Gestor de Drivers**, una interfaz gráfica para lo
mismo. Si usas un sistema con actualizaciones de kernel frecuentes, instala el
driver desde el repositorio de la distro en vez de bajar el `.run` del sitio de
NVIDIA. Así `dkms` recompila el módulo en cada kernel nuevo.

**AMD** e **Intel** usan drivers abiertos en el kernel (`amdgpu`, `i915`,
`xe`). Si la placa es reciente y el rendimiento es malo, casi siempre es kernel
viejo, no driver faltante.

## 4. Wi-Fi y Bluetooth

Mira si el adaptador aparece y si hay bloqueo por hardware:

```bash
rfkill list
nmcli device status
```

`Soft blocked: yes` se resuelve con `rfkill unblock wifi`. Si el adaptador ni
aparece, el problema es firmware o módulo. Las placas Broadcom son un caso
aparte: muchas necesitan el driver `broadcom-wl` o `firmware-b43-installer`.

## 5. Impresoras

El camino más tranquilo hoy es CUPS con el soporte driverless del propio
fabricante:

```bash
sudo apt install cups cups-client printer-driver-all
```

Entra a `http://localhost:631` y agrega la impresora. Si la impresora habla
driverless/IPP, CUPS la encuentra sola en la red. Para multifuncionales, instala
el paquete del fabricante (HPLIP para HP).

## 6. Cuando nada lo resuelve

1. Lee el `dmesg` de nuevo después de conectar el aparato.
2. Actualiza el sistema y reinicia con el kernel más nuevo.
3. Revisa si **Secure Boot** está bloqueando el módulo (común con NVIDIA).
4. Prueba en un live USB de otra distro para ver si el hardware funciona.
5. Busca el ID del dispositivo (`lspci -nn`) en bugs y foros.

## Un consejo que ayuda mucho

Conviene anotar lo que cambiaste. Los drivers son la parte del sistema que más se rompe
en las actualizaciones, y saber volver es la mitad del trabajo. Si usas un
sistema inmutable como mi Floatblue, el rollback es todavía más simple.

Si te quedó duda en algún paso, escríbeme en GitHub. Si tu Wi-Fi es Broadcom,
tengo una guía solo para eso: [Wi-Fi Broadcom en Linux](/posts/broadcom-wifi-no-linux).
Y para Macs viejos, está la [guía de Macs viejos en Linux](/posts/macs-antigos-no-linux).
Si quieres entender Ubuntu 26.04, que tiene soporte nuevo para CUDA y ROCm, ya
escribí sobre él aquí en el blog.
