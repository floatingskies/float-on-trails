---
title: "Juegos que caben en el navegador"
date: "2026-11-29"
leitura: 5
tags: [juegos, javascript, web]
summary: "Rubydung, Surfn, Float Sandbox: por qué sigo haciendo juegos en HTML, CSS y JavaScript cuando el motor moderno es gratis."
---

Mi primer contacto con la programación fue haciendo juegos. Después se volvió
trabajo, después proyecto de fin de semana — y sigue siendo lo que más me gusta
construir.

La diferencia es el objetivo. Hoy hago juegos que abren en el navegador.

## Por qué el navegador

Porque la barrera es cero. No hay instalador, no hay launcher, no hay "tu tarjeta
gráfica no es compatible". Mandas un link y la persona juega. En máquina vieja, en
celular, en la computadora de la escuela.

También porque el navegador es una plataforma honesta: si el juego corre a 60
cuadros en hardware modesto, está bien hecho.

## Lo que ya publiqué

**Rubydung** es una recreación del prototipo de Notch en HTML, CSS y JavaScript.
Es una caja de arena de bloques, con cámara, generación y construcción. Fue
ejercicio de matriz de voxel y de optimización de dibujo.

**Surfn** es un juego de surf con Buizels, hecho para el público brasileño. Tiene
escala, tono y chiste local. Es el tipo de cosa que no existiría en un catálogo
global.

**Float Sandbox** es mi versión de Garry's Mod en el navegador: objetos, física
simple y libertad para armar cosas sin objetivo. La gracia es la ausencia de meta.

**Oceanidatic** vino antes del Surfn y usa el mismo motor que llamé Paperwing. Es
un juego de islas al estilo skyblock.

**Riptide** es una batalla naval con cara de 2007: interfaz densa, tablas, fuente
pequeña, la estética de juego en Flash que marcó la época.

Y están los experimentos sin nombre: un RPG, un juego de terror inspirado en FNAF,
un "un poco de todo" llamado Dreamers of Hope. No todo proyecto necesita madurar.

## Lo que aprendo con esto

**La restricción es diseño.** Sin motor, tú decides qué existe. Eso fuerza a
pensar en el núcleo: movimiento, colisión, estado, dibujo. Muchos motores esconden
esos conceptos hasta que se vuelven bug.

**El game feel es ajuste, no código.** Velocidad, aceleración, fricción, tiempo de
animación. Ningún framework lo resuelve. Juegas y cambias el número.

**El tamaño importa.** Un juego que carga en dos segundos es un juego que la gente
juega. Un asset pesado es decisión de diseño, no detalle técnico.

**Publicar es parte del proyecto.** Tener el link funcionando cambia la relación
con el código. Deja de ser borrador.

## Lo que no hago

No prometo motor. No prometo editor. No prometo multijugador.

Lo que existe es una carpeta de archivos estáticos que abre en el navegador. Si un
día el proyecto crece, crece. Si no, queda como está — jugable.

Eso es suficiente. Siempre lo fue.
