---
title: "Wi-Fi Broadcom en Linux: una guía tranquila para resolverlo"
date: "2026-12-16"
leitura: 7
tags: [linux, drivers, wi-fi, broadcom, guía]
summary: "Las placas Broadcom aparecen en muchas notebooks viejas y en Macs. Esta guía muestra cómo descubrir el modelo, elegir entre b43, brcmfmac y wl, y qué hacer cuando el Wi-Fi no aparece."
---

Si el Wi-Fi de tu notebook desapareció después de instalar Linux, hay buenas
posibilidades de que la placa sea Broadcom. Es común en notebooks viejas de
Dell, HP, Lenovo y Acer, además de los Macs. La buena noticia es que casi
siempre hay solución. Esta guía va con calma, un paso por vez.

## Primero, mira cuál es la placa

Abre la terminal y ejecuta:

```bash
lspci -nn | grep -i network
lspci -k | grep -A 3 -i network
```

El código `14e4` es de Broadcom. `lspci -k` también muestra qué módulo está en
uso. Si aparece `Kernel driver in use: b43` o `brcmfmac`, el driver ya está
cargado. Si no aparece nada, el sistema todavía no encontró el driver correcto.

También conviene mirar los mensajes del sistema:

```bash
dmesg | grep -i brcm
rfkill list
```

Si `rfkill` muestra `Soft blocked: yes`, solo ejecuta `rfkill unblock wifi`.

## Los tres caminos más comunes

### 1. b43

Es el driver abierto más usado en placas viejas, como las series BCM4311,
BCM4312, BCM4318 y BCM4321. Necesita firmware. En Ubuntu y Linux Mint:

```bash
sudo apt install firmware-b43-installer
```

En Debian, el paquete se llama `firmware-b43-installer`, o
`firmware-b43legacy-installer` para modelos muy viejos. Durante la instalación,
el paquete extrae el firmware de un archivo de la propia Broadcom. Por eso pide
internet. Si el Wi-Fi es justo lo que no funciona, conecta un cable de red o
comparte la conexión del celular por USB.

### 2. brcmfmac

Es el driver que ya viene en el kernel para placas más nuevas, como las series
BCM4331 en adelante y muchas placas de Mac. Normalmente funciona solo. Si no
funciona, revisa que el paquete `linux-firmware` esté actualizado y comprueba
que Secure Boot no esté bloqueando el módulo.

### 3. wl (driver STA de Broadcom)

El driver `wl` es propietario y resuelve algunos modelos que b43 no cubre, como
la BCM4313, la BCM4727 y otras placas híbridas. En Ubuntu y derivados:

```bash
sudo apt install bcmwl-kernel-source
```

En Linux Mint, el camino más simple es abrir el **Gestor de Drivers**, que ya
aparece en el menú del sistema. Muestra las opciones disponibles e instala el
driver con un clic.

Un punto a tener en cuenta: `wl` necesita recompilarse con cada actualización
del kernel. El sistema lo hace solo mediante `dkms`, pero en kernels muy nuevos
(como Linux 7.0 de Ubuntu 26.04) puede que la versión del paquete todavía no se
haya actualizado. Si el Wi-Fi se corta después de una actualización, prueba `b43`
o espera el paquete nuevo.

## ¿Y si la placa es híbrida?

Algunas placas Broadcom aparecen como dos dispositivos. El Wi-Fi usa un driver y
el Bluetooth usa otro. Ejecuta `lsusb` y `lspci -nn` para ver los dos. El
Bluetooth suele resolverse con el mismo paquete de firmware, así que instala el
firmware antes de buscar otro problema.

## Lista de comprobación para cuando nada funciona

1. Revisa que el adaptador aparezca en `lspci` o en `lsusb`.
2. Desactiva Secure Boot en la BIOS si está activado.
3. Mira el `dmesg` justo después de iniciar, con atención a las líneas de
   firmware.
4. Prueba en un live USB de otra distro. Si funciona ahí, copia el driver o el
   módulo que usa.
5. Anota el código completo de la placa, como `BCM43142`, y busca en el foro de
   Linux Mint o de Ubuntu. Alguien ya resolvió el mismo modelo.

## Una nota para quien tiene Mac

Los Macs viejos suelen usar Broadcom con el driver `b43` en Linux. Vale la pena
leer también la guía sobre [Macs viejos en Linux](/posts/macs-antigos-no-linux),
que reúne Wi-Fi, teclado, ventilador y otros ajustes en un solo lugar.

## Para cerrar

Broadcom da trabajo, pero no es un monstruo. La mayoría de las veces es solo
firmware faltante o el driver equivocado. Haz un cambio por vez, reinicia y
prueba. Si sigues sin señal, deja el modelo de la placa y la distro en los
comentarios de GitHub para que yo intente ayudar.
