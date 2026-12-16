---
title: "Macs viejos en Linux: cómo darle vida nueva a un MacBook o iMac"
date: "2026-12-16"
leitura: 8
tags: [linux, mac, drivers, hardware, guía]
summary: "MacBooks, iMacs y Mac minis viejos todavía tienen mucho para dar. Mira cómo elegir la distro, iniciar desde el pendrive y resolver Wi-Fi Broadcom, ventiladores, teclado y sonido sin sufrir."
---

Mucha gente guarda un Mac viejo en el cajón porque macOS dejó de recibir
actualizaciones. La buena noticia es que el hardware suele ser excelente y Linux
corre muy bien en él. Con calma y algunos ajustes, vuelve a ser una computadora
útil.

Esta guía se centra en los Macs Intel, más o menos de 2006 a 2015. Los Macs con
procesador PowerPC son otro camino, hoy menos común.

## Antes de empezar

- Haz copia de seguridad de lo que hay en el Mac.
- Anota el modelo desde el menú de la manzana, en "Acerca de este Mac".
- Ten un pendrive de 8 GB o más.
- Prefiere distros livianas: Linux Mint Xfce o Cinnamon, Ubuntu, Debian o Fedora
  suelen funcionar bien.

## Elección de distro e ISO

Los Macs de 2008 en adelante usan EFI de 64 bits y aceptan las distros actuales
sin problema. Los modelos de 2006 y 2007, con Core Duo o los primeros Core 2
Duo, tienen EFI de 32 bits. En esos casos, el pendrive puede no aparecer en el
menú de arranque. Las opciones son usar una distro que todavía soporte 32 bits o
instalar un cargador de arranque extra.

Para los Macs de 2008 a 2015, Linux Mint o Ubuntu en 64 bits son una elección
segura. Si la máquina tiene 4 GB de RAM o menos, Linux Mint Xfce la mantiene más
liviana.

## Cómo iniciar desde el pendrive

1. Crea el pendrive con el programa que prefieras, como Balena Etcher.
2. Apaga el Mac y enciéndelo manteniendo la tecla **Option** (o Alt).
3. Elige el icono que representa el pendrive, normalmente llamado "EFI Boot".
4. Si el pendrive no aparece, reinicia e intenta de nuevo. En algunos modelos hay
   que usar un pendrive USB 2.0.

Si quieres conservar macOS junto a Linux, **rEFInd** crea un menú lindo de
elección al arrancar. También ayuda a encontrar el sistema Linux en Macs más
viejos. Instala rEFInd desde el propio macOS, o desde Linux con el paquete del
repositorio.

## Wi-Fi y Bluetooth: el caso Broadcom

Esta es la parte que más dudas genera. La mayoría de los Macs viejos usa placa
Broadcom. En general, el driver abierto `b43` funciona bien con el paquete de
firmware. En Ubuntu y Linux Mint:

```bash
sudo apt install firmware-b43-installer
```

Algunos modelos más nuevos pueden pedir el paquete `bcmwl-kernel-source` o el
driver `brcmfmac`, que ya viene en el kernel. Si el Wi-Fi no aparece, lee la guía
completa sobre [Wi-Fi Broadcom en Linux](/posts/broadcom-wifi-no-linux). Ahí está
el paso a paso con `lspci`, `dmesg` y la lista de comprobación.

## Teclado, teclas de función y retroiluminación

El teclado y el trackpad de los Macs suelen funcionar sin instalar nada, porque
usan módulos que ya existen en el kernel. Las teclas de brillo, volumen y medios
pueden necesitar un ajuste en la configuración de energía de tu distro.

Para el teclado retroiluminado de algunos MacBooks existe el paquete
`mbp-nvidia-bl` o ajustes en el módulo `apple_bl`. No todos los modelos tienen
soporte completo. Busca el nombre exacto de tu Mac en el foro de Linux Mint.

## Ventiladores y temperatura

Si el MacBook se calienta y el ventilador queda demasiado quieto, instala
`mbpfan`:

```bash
sudo apt install mbpfan
```

Lee los sensores y controla el ventilador. Después de instalarlo, reinicia y
mira si la temperatura se mantiene estable con un uso normal.

## Sonido y micrófono

El sonido normalmente funciona con el módulo `snd_hda_intel`. En algunos modelos
hay que indicar el modelo de la placa de sonido al kernel, usando algo como
`snd_hda_intel.model=imac27`. Si el sonido sale solo por los parlantes y no por
los auriculares, busca el modelo de tu Mac en el foro. Siempre hay alguien con la
misma máquina.

## Cámara FaceTime HD

Algunos MacBooks e iMacs usan una cámara Broadcom que necesita un driver extra.
El proyecto `facetimehd` en GitHub tiene instrucciones para compilar el módulo.
Es un paso más técnico, así que déjalo para después de que todo lo demás
funcione.

## Tarjeta de video

Los Macs con tarjeta Intel usan el driver `i915`, que funciona bien en la mayoría
de los casos. Los Macs con tarjetas AMD o NVIDIA más viejas usan los drivers
libres `radeon`, `amdgpu` o `nouveau`. En los iMacs, el brillo de la pantalla
puede necesitar un ajuste extra, pero la mayoría de las distros ya trae
herramientas para eso.

## Un orden sugerido

1. Inicia desde el pendrive y prueba Wi-Fi, sonido y teclado en modo live.
2. Si el modo live funciona bien, instala el sistema en dual boot o borrando
   macOS.
3. Instala los paquetes de firmware y Wi-Fi.
4. Ajusta ventilador, brillo y cámara, uno por vez.
5. Reinicia y prueba después de cada cambio.

## ¿Vale la pena?

Sí. Un MacBook viejo con Linux Mint suele quedar rápido y silencioso, y encima
recibe actualizaciones de seguridad durante varios años. Es una forma linda de
aprovechar un hardware bonito que todavía funciona bien. Si tienes dudas o
quieres contar cómo te fue con tu modelo, escríbeme en GitHub.
