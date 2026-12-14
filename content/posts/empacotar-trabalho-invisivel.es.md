---
title: "Empaquetar es el trabajo que nadie ve"
date: "2026-11-30"
leitura: 6
tags: [linux, debian, empaquetado, distribución]
summary: "Arcana Linux, Floatfin y dotfiles: la parte del proyecto que no aparece en la captura, pero decide si se instala en la máquina de otra persona."
---

Hay una etapa del proyecto de software que nadie comenta: hacer que se instale.
Es la etapa que separa "mira lo que hice" de "mira lo que puedes usar".

Pasé buena parte del año en ella.

## Arcana Linux

Arcana es un escritorio para PC de 64 bits viejo: Debian sid con los paquetes de
PikaOS reconstruidos para `x86-64-v2`.

Ese detalle es el proyecto entero. PikaOS compila para `x86-64-v3`, que exige
AVX2, FMA y BMI. Un Intel Sandy Bridge no los tiene. El programa empieza y muere
con `SIGILL`, el error más confuso para quien solo quería abrir el navegador.

Entonces Arcana reconstruye cada paquete para v2, revisa la CPU antes de instalar
y para antes de tocar el disco. Usa Calamares, GRUB en UEFI y en BIOS, y tiene
identidad propia: nombre, logo, color, wallpaper. El paquete de PikaOS sigue ahí,
con su licencia.

Después del primer login, `arcana-welcome` actualiza, instala software, configura
Flathub y muestra la ayuda. Una vez. Solo eso.

Y antes de cada push:

```bash
v2/ci/preflight.sh
```

El script revisa marca, receta, wallpaper y un montón de cosas que olvido. Un
script de verificación no es burocracia. Es memoria.

## Floatfin

Floatfin es la otra punta: imagen atómica de Fedora, ediciones Budgie y MacBook,
marca del zorro y un CLI llamado `float`. La idea es la misma de Arcana con otra
base: un sistema que no se rompe cuando actualiza, con una identidad que no es
solo un tema cambiado.

La imagen atómica cambia la lógica. No arreglas el sistema en el lugar; generas
otra imagen. Eso es genial para la máquina de otra persona y molesto para quien
desarrolla. Acepté el trato.

## Dotfiles y NixOS

También mantuve configuración de escritorio en Nix: `kde-nix`, `swayhome-nix` y
`omadeb-dotfiles`, que instala un escritorio Tokyo Night en Debian GNOME sin
`sudo`.

Nix resuelve reproducibilidad y cobra en curva de aprendizaje. Escribir la config
desde cero es fácil. Explicar por qué funciona es el trabajo.

## Lo que empaquetar enseña

- **El usuario no lee el log.** Si la instalación falla, el mensaje tiene que
  decir qué hacer, no dónde está la línea.
- **Dependencia es contrato.** Actualizar una biblioteca puede romper la máquina
  de otra persona que nunca vas a ver.
- **Probar en hardware viejo es obligatorio.** El emulador no da un `SIGILL` de
  verdad.
- **La documentación es parte del paquete.** Sin página de instalación, el
  proyecto no existe para quien llegó ahora.

Aprendí más sobre glibc, ABI y CPU leyendo log de build que en cualquier clase.
No es bonito. Es útil.

## Una opinión

Una distro no es un wallpaper con nombre. Es una decisión sobre qué se rompe,
para quién, y con qué mensaje de error. Quien solo cambia el tema y lo llama
distro está haciendo un tema — lo que también es válido, pero es otro trabajo.

El trabajo invisible es lo que quiero seguir haciendo. Cuando está bien hecho,
nadie lo nota. Es exactamente el punto.

Repositorios:
[Arcana](https://github.com/floatingskies/arcana-linux),
[Floatfin](https://github.com/floatingskies/floatfin),
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles).
