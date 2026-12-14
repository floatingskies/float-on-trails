---
title: "Tematizar Linux es diseño, no adorno"
date: "2026-12-09"
leitura: 6
tags: [linux, diseño, omarchy, gtk]
summary: "Un tema no es un fondo de pantalla. Es tipografía, contraste, espaciado y respeto al hardware. Una defensa de quien pasa horas ajustando una barra."
---

Hay una frase que aparece en toda conversación sobre ricing: "¿por qué pierdes
tiempo con eso?". La respuesta corta es que me gusta. La respuesta larga es que
tematizar es diseño de interfaz aplicado a un sistema que uso ocho horas al día.

## Un tema es un contrato visual

Un tema bueno no cambia solo el color del botón. Decide:

- **Contraste.** Texto sobre fondo. Botón sobre panel. Estado de foco sobre todo.
- **Jerarquía.** Qué es título, qué es cuerpo, qué es meta-información.
- **Ritmo.** Espaciado entre ítems, altura de línea, radio de esquina.
- **Consistencia.** El mismo accent en GTK, en la terminal, en el navegador y en
  el gestor de ventanas.

Cuando falta una de esas piezas, el sistema queda "bonito en la captura" y
cansador en el uso. Es la diferencia entre una paleta y un tema.

## El caso de Omarchy

Omarchy trae una manera de distribuir tema: una carpeta con colores, fuente,
wallpaper y los archivos de cada aplicación. Publiqué cinco variaciones —
Adventure Time, Quatre, Omakase, Floatiki Aero y una versión extendida de Tokyo
Night.

El trabajo interesante no es elegir el color. Es hacer que la misma identidad
sobreviva en lugares con reglas diferentes:

- La terminal acepta 16 colores y un accent.
- GTK acepta una hoja de estilo entera.
- La barra acepta color por estado, con transparencia.
- El wallpaper define la temperatura de la pantalla entera.

Cada pieza tiene límite técnico. El tema es el acuerdo entre ellas.

## Cinnamon, Plasma, GTK

También mantengo temas fuera de Omarchy: Sprite GTK para Cinnamon, un tema retro
para BigLinux, un Aero para Plasma vía imagen atómica, y un conjunto de íconos
Material. Cada uno existe porque el escritorio que estaba usando tenía una
laguna real — tema roto, contraste malo, ícono faltante.

Tema no es solo gusto. Es mantenimiento: cuando la biblioteca cambia el nombre de
un selector, el tema se rompe. Quien publica tiene que acompañar.

## NixOS cambió mi manera de configurar

Mi setup de Sway y mi setup de KDE están versionados en Nix. Eso resuelve un
problema viejo: configuración esparcida en veinte archivos, la mitad generada por
una app que sobrescribe lo que escribiste.

Con Nix, la config es declarativa y reproducible. El tema también. Si rompo algo,
vuelvo un commit. Si cambio de máquina, aplico el mismo archivo.

El costo es la curva de aprendizaje. La ventaja es dejar de arreglar lo mismo en
cada reinstalación.

## Diseño de sistema viejo

Mi interés en máquina vieja no es nostalgia. Es restricción. Cuando el hardware
es limitado, cada decisión de interfaz pesa: animación cuesta, transparencia
cuesta, fuente pesada cuesta.

Diseñar con restricción enseña lo que es esencial. Un tema que corre liso en una
notebook de 2012 probablemente corre liso en cualquier lugar.

Por eso el lema: **old, but not obsolete**. No se trata de usar cosa vieja por
deporte. Se trata de hacer cosa buena que no exige máquina nueva.

## Si quieres empezar

1. Elige una paleta con contraste medido, no a ojo.
2. Define una fuente para interfaz y una para código.
3. Aplícala en una sola aplicación. Mira si el estado de foco aparece.
4. Solo entonces espárcela al resto del sistema.
5. Versiona. Un tema sin historial es un tema que desaparece.

Y sí, el wallpaper importa. Es el fondo de todo lo que lees.
