---
title: "Juegos que caben en el navegador"
date: "2026-11-29"
leitura: 5
tags: [juegos, javascript, web]
summary: "Rubydung, Surfn, Float Sandbox: por qué sigo haciendo juegos en HTML, CSS y JavaScript cuando un motor moderno es gratis."
---

Mi primer contacto con la programación fue hacer juegos. Después fue trabajo,
después proyecto de fin de semana — y sigue siendo lo que más me gusta construir.
La diferencia es el objetivo: hoy hago juegos que abren en el navegador.

## Por qué el navegador

Porque la barrera es cero. No hay instalador, no hay launcher, no hay "tu placa
de video no es compatible". Mandas un enlace y la persona juega. En una máquina
vieja, en el celular, en la computadora de la escuela.

Y porque el navegador es una plataforma honesta: si el juego corre a 60 cuadros
en hardware modesto, está bien hecho.

## Lo que ya publiqué

**Rubydung** es una recreación del prototipo de Notch en HTML, CSS y JavaScript:
caja de arena de bloques, con cámara, generación y construcción. Fue un ejercicio
de matrices de vóxeles y de optimización de dibujo.

**Surfn** es un juego de surf con Buizels, hecho para el público brasileño. Tiene
escala, tono y chiste local. Es el tipo de cosa que no existiría en un catálogo
global.

**Float Sandbox** es mi versión de Garry's Mod en el navegador: objetos, física
simple y libertad para armar cosas sin objetivo. La gracia es que no hay meta.

**Oceanidatic** vino antes de Surfn y usa el mismo motor, Paperwing: un juego de
islas al estilo skyblock.

**Riptide** es una batalla naval con cara de 2007: interfaz densa, tablas, fuente
pequeña, la estética de juego en Flash que marcó la época.

Y están los experimentos sin nombre: un RPG, un juego de terror inspirado en
FNAF, un "un poco de todo" llamado Dreamers of Hope. No todo proyecto necesita
madurar.

## Lo que aprendo con esto

**La restricción es diseño.** Sin motor, tú decides qué existe. Eso obliga a
pensar el núcleo: movimiento, colisión, estado, dibujo. Muchos motores esconden
esos conceptos hasta que se vuelven un error.

**El game feel es ajuste, no código.** Velocidad, aceleración, fricción, tiempo
de animación. Ningún framework lo resuelve; juegas y cambias el número.

**El tamaño importa.** Un juego que carga en dos segundos es un juego que la
gente juega. Un asset pesado es decisión de diseño, no detalle técnico.

**Publicar es parte del proyecto.** Tener el enlace funcionando cambia la
relación con el código. Deja de ser un borrador.

## Lo que no hago

No prometo motor, editor ni multijugador. Lo que existe es una carpeta de
archivos estáticos que abre en el navegador. Si el proyecto crece, crece; si no,
queda como está, jugable.

Eso es suficiente. Siempre lo fue.
