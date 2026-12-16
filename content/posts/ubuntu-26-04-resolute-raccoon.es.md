---
title: "Ubuntu 26.04 LTS Resolute Raccoon: lo que cambia de verdad"
date: "2026-12-15"
leitura: 7
tags: [linux, ubuntu, lanzamiento, lts]
summary: "Publicado el 23 de abril de 2026, Resolute Raccoon es el undécimo LTS de Ubuntu. Kernel 7.0, GNOME 50, Wayland sin vuelta atrás y Rust en lugar de sudo y los coreutils."
---

**Ubuntu 26.04 LTS**, con el nombre clave **Resolute Raccoon**, salió el 23 de
abril de 2026 y ya llega a fin de año con su primer punto, el 26.04.1,
publicado en agosto. Es el undécimo LTS de Ubuntu y, para mí, la release más
"de transición" desde el 20.04, solo que esta vez la transición es hacia un
sistema realmente más seguro y más moderno.

## Lo esencial

- **Kernel Linux 7.0** de fábrica, tanto en el stack GA como en el HWE.
- **GNOME 50** con Wayland como única sesión de trabajo.
- **Rust como base**: sudo y los coreutils principales fueron reemplazados por
  sus versiones en Rust.
- **Cifrado de disco con TPM** como opción del instalador.
- **Soporte LTS hasta abril de 2031**, ampliable a 15 años con Ubuntu Pro.

## Escritorio

GNOME 50 deja el escritorio más fluido: animaciones más rápidas, escala
fraccionada y tasa de refresco variable (VRR) fuera de lo experimental, además
de mejor soporte para táctil y gestos. Wayland dejó de ser una elección; X.org
quedó atrás para siempre.

Las apps por defecto también cambiaron de nombre y de cara. Entraron **Papers**
(lector de documentos), **Loupe** (visor de imágenes), **Ptyxis** (terminal) y
**Resources** (monitor del sistema). GIMP dio un salto grande: pasó del 2.10 al
**3.2**, y ahí es donde brilla
[PhotoGIMP](/posts/photogimp-gimp-com-cara-de-photoshop).

Otras actualizaciones que vale la pena nombrar:

- Firefox 150
- LibreOffice 25.8
- Thunderbird 140 "Eclipse"
- NVIDIA CUDA y AMD ROCm nativos en los repositorios de Ubuntu, algo genial para
  quien usa la máquina para IA o render.

## Para quien usa placa NVIDIA

Esta es la parte que más me interesa como alguien que lidia con drivers todo el
día. El 26.04 trata los drivers propietarios de NVIDIA como ciudadanos de
primera en Wayland: soporte para los drivers de producción más recientes,
escala por monitor y VRR. Igual conviene revisar qué driver está instalado con
`ubuntu-drivers devices` antes de actualizar, porque el salto del kernel 6.8 al
7.0 necesita un módulo compatible.

## ¿Vale actualizar?

Para máquinas de trabajo y servidores que ya corren 24.04: sí, con la
planificación normal. El camino de actualización abrió en septiembre de 2026 y
en diciembre ya está bien probado. El 26.04.2 está marcado para febrero de 2027,
así que quien quiera máxima madurez puede esperar unos meses más.

Para quien usa Linux Mint, el 26.04 es la base del Mint 27: todo lo que conté
aquí aparece envuelto en Cinnamon y en los temas que publiqué.

## Lo que pienso

Resolute Raccoon no es la release más ruidosa de Ubuntu, y eso es bueno. Cambia
los cimientos (kernel, Wayland, Rust, TPM) con el cuidado de un LTS. Si
tienes una máquina de 2020 en adelante, es uno de los mejores momentos para
pasar a Ubuntu. Si la máquina es más vieja, revisa el driver de video y prueba
desde el USB en vivo; después me cuentas qué se rompió.
