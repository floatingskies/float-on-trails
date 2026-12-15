---
title: "Empaquetar es el trabajo que nadie ve"
date: "2026-11-30"
leitura: 5
tags: [linux, fedora, empaquetado, distribución]
summary: "Floatblue, dotfiles e imágenes atómicas: la parte del proyecto que no sale en una captura, pero decide si se instala en la máquina de otra persona."
---

Hay una etapa del software de la que casi nadie habla: hacer que se instale.
Esa etapa separa "mira lo que hice" de "mira lo que puedes usar". Pasé gran
parte del año en ella.

## Float Labs y Floatblue

[Float Labs](https://github.com/float-labs-devel) es el laboratorio donde vive
este trabajo. El proyecto en producción es **Floatblue**: una imagen de Fedora
Atomic hecha con BlueBuild, con GNOME sobre Bluefin DX, las apps GTK4 del
laboratorio y `yogurt`, la línea de comandos del sistema. Kifloat (KDE Plasma) y
CoreFloat (servidor) están planeados.

Las imágenes atómicas cambian la lógica. No arreglas el sistema en el lugar;
generas otra imagen. Para la máquina de otra persona eso es genial: si una
actualización sale mal, se vuelve atrás. Para quien desarrolla es más difícil:
la prueba no termina en el build, termina en la máquina real. Acepté el trato.

El laboratorio no tiene empresa, patrocinadores ni anuncios. Es un mantenedor y
un informe de hardware de quien aparezca. El sitio es
[float-labs-devel.github.io](https://float-labs-devel.github.io/).

## Dotfiles y Nix

También mantengo configuración de escritorio en Nix: `kde-nix`, `swayhome-nix`
y [omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles), que
instala un escritorio Tokyo Night en Debian GNOME sin `sudo`, para una máquina
que no es mía.

Nix resuelve la reproducibilidad y cobra una curva de aprendizaje. Escribir la
configuración desde cero es fácil; explicar por qué funciona es el trabajo.

## Lo que enseña empaquetar

- **El usuario no lee el log.** Si la instalación falla, el mensaje debe decir
  qué hacer, no dónde está la línea.
- **Una dependencia es un contrato.** Actualizar una librería puede romper la
  máquina de alguien que nunca vas a ver.
- **El hardware viejo es obligatorio.** El emulador no da el error real; una
  máquina de 3 a 4 GB sí.
- **La documentación es parte del paquete.** Sin página de instalación, el
  proyecto no existe para quien llega ahora.

Aprendí más sobre kernels, drivers y actualizaciones atómicas leyendo logs de
build que en cualquier clase. No es bonito. Es útil.

## Una opinión

Una distro no es un fondo de pantalla con nombre. Es una decisión sobre qué se
rompe, para quién y con qué mensaje de error. Quien solo cambia el tema y lo
llama distro está haciendo un tema, lo que también vale, pero es otro trabajo.

El trabajo invisible es el que quiero seguir haciendo. Cuando está bien hecho,
nadie nota. Es exactamente el punto.
