---
title: "Old, but not obsolete"
date: "2026-08-12"
leitura: 5
tags: [filosofía, hardware, software ligero]
summary: "Una máquina vieja no es basura. Un sitio ligero no es atraso. Una defensa del software que respeta el hardware que la gente ya tiene."
---

"Old, but not obsolete." Esa frase está en la parte superior de mi perfil y
resume la mayor parte de lo que construyo. No es nostalgia. Es una posición sobre
el costo.

## El software envejece antes que el hardware

Una notebook de diez años abre editor de texto, navega, reproduce música y compila
cosas pequeñas. Hace casi todo lo que la mayoría de la gente necesita. Lo que
traba no es el procesador: es la capa de software que asumió que todos tienen
16 GB de RAM y una GPU dedicada.

Cada dependencia nueva, cada framework de 300 KB para un botón, cada animación que
corre aun cuando nadie mira — todo eso suma. Y el costo no es solo velocidad. Es
acceso: quien no puede comprar máquina nueva queda afuera.

## Ligero es una decisión de diseño

No basta "optimizar al final". El peso viene de las elecciones iniciales:

- Un sitio estático no necesita servidor de aplicación.
- Una página de texto no necesita biblioteca de componentes.
- Un formulario no necesita tres requests antes de aparecer.
- Una imagen no necesita 4 MB para mostrar un producto.

Si decides eso al principio, el resultado es ligero por construcción. Si decides
al final, se vuelve un esfuerzo de optimización que no resuelve la raíz.

## Accesibilidad es la misma pelea

El software ligero y el software accesible son primos. Los dos parten de respetar
el ambiente de quien usa: pantalla pequeña, conexión mala, lector de pantalla,
teclado, hardware viejo.

Un sitio que exige JavaScript para mostrar texto excluye gente. Un sitio que se
rompe con zoom de 200% excluye gente. Un sitio que solo funciona en el Chrome más
nuevo excluye gente.

HTML semántico, contraste y foco visible no son detalle de pulido. Son la base.

## Mi prueba de escritorio

Antes de publicar algo, me pregunto:

1. ¿Abre sin JavaScript? El contenido principal, sí.
2. ¿Funciona con teclado? ¿Puedo llegar a todo?
3. ¿Carga en conexión lenta? ¿Cuántos KB?
4. ¿Corre en una máquina de 2012? Si no, ¿qué está pesando?
5. ¿Funciona sin cuenta? Si no, ¿por qué?

No es una lista de auditoría. Es un filtro de decisión.

## Retro como estética, no como disculpa

Me gusta la interfaz de 2007, la fuente de sistema, la ventana con borde duro.
Pero la estética retro no es licencia para mala UX. Un sitio con cara de viejo
puede ser más rápido, más claro y más accesible que la media.

Lo contrario también vale: una interfaz moderna llena de efectos puede ser hostil.
La época no define la calidad. La decisión define.

## Lo que esto cambia en mi trabajo

Cambia lo que acepto llevar junto. Cambia lo que elijo construir. Cambia lo que
publico.

Si el proyecto necesita una máquina nueva para correr, no está listo. Si necesita
una cuenta para abrir, está debiendo. Si necesita fibra para cargar, está mal.

Old, but not obsolete. La máquina no es el problema.
