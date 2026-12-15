---
title: "Tematizar Linux es diseño, no adorno"
date: "2026-12-09"
leitura: 5
tags: [linux, diseño, omarchy, gtk]
summary: "Un tema no es un fondo de pantalla. Es tipografía, contraste, espaciado y respeto al hardware. Una defensa de quien pasa horas ajustando una barra."
---

Hay una frase que aparece en toda conversación sobre ricing: "¿por qué pierdes
tiempo con eso?". La respuesta corta es que me gusta. La larga es que tematizar
es diseño de interfaz aplicado a un sistema que uso ocho horas al día.

## Un tema es un contrato visual

Un buen tema no cambia solo el color del botón. Decide:

- **Contraste.** Texto sobre fondo, botón sobre panel, estado de foco sobre todo.
- **Jerarquía.** Qué es título, qué es cuerpo, qué es metainformación.
- **Ritmo.** Espacio entre ítems, altura de línea, radio de esquina.
- **Consistencia.** El mismo acento en GTK, terminal, navegador y gestor de
  ventanas.

Cuando falta una de esas piezas, el sistema queda "lindo en la captura" y cansador
al usarlo. Es la diferencia entre una paleta y un tema.

## El caso de Omarchy

Omarchy trae una forma de distribuir tema: una carpeta con colores, fuente, fondo
y los archivos de cada aplicación. Publiqué varias variantes: Adventure Time,
Quatre, Omakase, Floatiki Aero, Jellypine Night, MangoPi, Aqua Ink y una versión
extendida de Tokyo Night.

El trabajo interesante no es elegir el color. Es hacer que la misma identidad
sobreviva en lugares con reglas distintas:

- La terminal acepta 16 colores y un acento.
- GTK acepta una hoja de estilo entera.
- La barra acepta color por estado, con transparencia.
- El fondo define la temperatura de toda la pantalla.

Cada pieza tiene un límite técnico. El tema es el acuerdo entre ellas.

## Cinnamon, Plasma, GTK

También mantengo temas fuera de Omarchy: los cuatro temas para Cinnamon 6.8 de
Linux Mint 27 (OS X Leopard, OS X Yosemite, Unity 7 y Windows Vista), un tema
retro para BigLinux, un Aero para Plasma y un conjunto de iconos Material. Cada
uno existe porque el escritorio que usaba tenía una falta real: tema roto,
contraste malo, icono faltante.

Un tema no es solo gusto. Es mantenimiento: cuando la biblioteca cambia el nombre
de un selector, el tema se rompe. Quien publica tiene que seguir el ritmo.

## NixOS cambió mi forma de configurar

Mi setup de Sway y mi setup de KDE están versionados en Nix. Eso resuelve un
problema viejo: configuración repartida en veinte archivos, la mitad escritos por
una app que pisa lo que escribiste.

Con Nix, la config es declarativa y reproducible. El tema también. Si rompo algo,
vuelvo un commit. Si cambio de máquina, aplico el mismo archivo. El costo es la
curva de aprendizaje; la ventaja es dejar de arreglar lo mismo en cada
reinstalación.

## Diseño de sistema viejo

Mi interés por la máquina vieja no es nostalgia. Es restricción. Cuando el
hardware es limitado, cada decisión de interfaz pesa: la animación cuesta, la
transparencia cuesta, la fuente pesada cuesta.

Diseñar con restricción enseña qué es esencial. Un tema que corre fluido en una
notebook de 2012 probablemente corre fluido en cualquier lado. De ahí el lema:
**old, but not obsolete**. No se trata de usar cosas viejas por deporte. Se trata de
hacer cosas buenas que no exijan máquina nueva.

## Si quieres empezar

1. Elige una paleta con contraste medido, no a ojo.
2. Define una fuente para interfaz y una para código.
3. Aplícala en una app sola. Mira si aparece el estado de foco.
4. Recién entonces reparte al resto del sistema.
5. Versiona. Un tema sin historia es un tema que desaparece.

Y sí, el fondo importa. Es el fondo de todo lo que lees.
