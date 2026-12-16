---
title: "Old, but not obsolete"
date: "2026-08-12"
leitura: 5
tags: [filosofía, hardware, software ligero]
summary: "Una máquina vieja no es basura. Un sitio ligero no es atraso. Una defensa del software que respeta el hardware que la gente ya tiene."
---

"Old, but not obsolete." La frase está en la parte superior de mi perfil y
resume la mayor parte de lo que construyo. No es nostalgia. Es una posición
sobre el costo.

## El software envejece antes que el hardware

Una notebook de diez años abre un editor de texto, navega, reproduce música y
compila cosas pequeñas. Hace casi todo lo que la mayoría necesita. Lo que se
traba no es el procesador: es la capa de software que asumió que todos tienen
16 GB de RAM y una GPU dedicada.

Cada dependencia nueva, cada framework de 300 KB para un botón, cada animación
que corre aunque nadie mire: todo suma. Y el costo no es solo velocidad. Es
acceso: quien no puede comprar una máquina nueva queda afuera.

## Ligero es una decisión de diseño

No alcanza con "optimizar al final". El peso viene de las decisiones iniciales:

- Un sitio estático no necesita servidor de aplicaciones.
- Una página de texto no necesita biblioteca de componentes.
- Un formulario no necesita tres peticiones antes de aparecer.
- Una imagen no necesita 4 MB para mostrar un producto.

Decidido al principio, el resultado es ligero por construcción. Decidido al
final, se vuelve una carrera de optimización que no arregla la raíz.

## La accesibilidad es la misma pelea

Software ligero y software accesible son primos. Los dos parten de respetar el
entorno de quien usa: pantalla chica, conexión mala, lector de pantalla, teclado,
hardware viejo.

Un sitio que exige JavaScript para mostrar texto deja gente afuera. Un sitio que
se rompe con zoom de 200% deja gente afuera. Un sitio que solo funciona en el
Chrome más nuevo deja gente afuera.

HTML semántico, contraste y foco visible no son pulido. Son la base.

## Mi prueba de escritorio

Antes de publicar algo, pregunto:

1. ¿Abre sin JavaScript? El contenido principal, sí.
2. ¿Funciona con teclado? ¿Se llega a todo?
3. ¿Carga en conexión lenta? ¿Cuántos KB?
4. ¿Corre en una máquina de 2012? Si no, ¿qué pesa?
5. ¿Funciona sin cuenta? Si no, ¿por qué?

No es una lista de auditoría. Es un filtro de decisión.

## Retro como estética, no como excusa

Me gustan las interfaces de 2007, la fuente del sistema y la ventana con borde
duro. Pero la estética retro no es licencia para mal UX. Un sitio con cara vieja
puede ser más rápido, más claro y más accesible que el promedio.

Lo contrario también vale: una interfaz moderna llena de efectos puede ser
hostil. La época no define la calidad. La decisión la define.

## Qué cambia en mi trabajo

Cambia lo que acepto cargar, lo que elijo construir y lo que publico.

Si el proyecto necesita una máquina nueva para correr, no está listo. Si necesita
una cuenta para abrir, está en deuda. Si necesita fibra para cargar, vale la pena repensarlo.

Old, but not obsolete. La máquina no es el problema.
