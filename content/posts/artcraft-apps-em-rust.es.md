---
title: "ArtCraft: Adobe y Office reescritos en Rust"
date: "2026-12-16"
leitura: 6
tags: [linux, apps, rust, código abierto, design]
summary: "PhotoCraft, VectorCraft, FilmCraft y más: la familia ArtCraft reconstruyó desde cero las apps creativas más conocidas del mercado. Es alpha, es prometedora y merece una prueba con calma."
---

Hay una pregunta que vuelve cada vez que alguien intenta usar Linux para
trabajo creativo: ¿y si necesito abrir un PSD, editar un video o tocar una
planilla? GIMP y LibreOffice resuelven buena parte, pero el diseño y los flujos
son otros. **ArtCraft** apareció en 2026 con una propuesta audaz: reescribir
esas herramientas desde cero, en Rust y código abierto.

## Qué es la familia ArtCraft

El proyecto lo lidera Brandon Thomas y reúne aplicaciones de escritorio para
Linux, macOS y Windows, todas en Rust. La lista creció rápido. Las principales:

- **PhotoCraft**: edición de imagen por capas, inspirado en Photoshop.
- **VectorCraft**: ilustración vectorial, en lugar del Illustrator.
- **FilmCraft**: edición de video no lineal, al estilo Premiere.
- **LightCraft**: biblioteca de fotos y revelado de RAW, como Lightroom.
- **PdfCraft**: lectura y trabajo con PDF, en la línea de Acrobat.
- Y versiones para texto, planilla, presentación, motion y maquetación.

PhotoCraft fue el primero en explotar: pasó las 76 mil estrellas en GitHub en
pocas semanas. Según el proyecto, es una reimplementación limpia, con capas,
máscaras, estilos de capa, objetos inteligentes, motor de pinceles y soporte
para abrir y guardar `.psd`. En Linux, la aceleración por GPU usa Vulkan.

## Qué es y qué todavía no es

Aquí hay que ser honesto: **todo es alpha**. Los propios autores marcan las
apps como en desarrollo. Ninguna reemplaza hoy a Photoshop o a Word para un
trabajo que no puede fallar. Es ese tipo de proyecto que uno prueba, reporta
bugs y sigue, sin tirar el flujo viejo en la primera semana.

El otro detalle que generó discusión es que las apps se escribieron con ayuda
de agentes de IA. Eso plantea preguntas legítimas sobre calidad y
mantenimiento. La respuesta práctica es la de siempre: no creas el anuncio,
abre la app, intenta hacer tu trabajo de verdad y mira qué pasa.

## Por qué importa para Linux

Incluso en alpha, ArtCraft importa por dos motivos.

Primero, porque es nativo en Linux y usa tecnología moderna de verdad: Rust,
Vulkan, empaquetado cruzado. No es un wrapper de Electron de 300 MB.

Segundo, porque muestra que el camino de "alternativa abierta" no tiene que ser
solo reimplementar lo que ya existe en GTK despacio. Se puede atacar directo el
problema de compatibilidad de formato y de atajos, que es lo que retiene a la
gente en el software pago.

Mientras eso no madura, [PhotoGIMP](/posts/photogimp-gimp-com-cara-de-photoshop)
sigue siendo la forma más segura de usar GIMP con la cabeza de Photoshop. Pero
voy a seguir de cerca a ArtCraft: si la calidad acompaña el ritmo de las
releases, puede cambiar el juego en la oficina creativa de Linux.
