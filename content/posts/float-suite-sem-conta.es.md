---
title: "Float Suite y el software que no pide cuenta"
date: "2026-12-04"
leitura: 7
tags: [web, privacidad, herramientas, javascript]
summary: "Una caja de herramientas que corre en el navegador y no manda nada a un servidor. Sobre local-first, perfil de workspace y lo que aprendí usando ayuda de IA sin tercerizar la arquitectura."
---

[Float Suite](https://arikcnovais.github.io/float-suite/) empezó como ejercicio:
quería probar HTML, CSS y JavaScript puros. Sin framework, sin build, sin
dependencia. Se volvió un programa grande, con issues de gente que no conozco
pidiendo mejoras.

Hoy es una caja de herramientas para gente creativa y académica: texto, imagen,
anotación, cálculo. Lo que escribes queda en el navegador. Sin login, sin nube,
sin anuncio, sin rastreador.

## La decisión que define el proyecto

Toda herramienta de conversión en la web quiere una cuenta. Mandar un archivo de
imagen a un servidor desconocido, esperar, bajar y además ver anuncio — para una
tarea que el propio navegador hace. No quería eso en mi uso diario, así que no lo
puse en mi programa.

Qué cuesta:

- Sin cuenta, no existe "tus archivos en la nube". Existe una pestaña abierta.
- El backup es responsabilidad de la persona. La app avisa, no lo resuelve.
- Sin servidor, no existe analytics. No sé cuántas personas lo usan. Aprendí a
  vivir con eso.

Qué gana:

- Funciona offline después de la primera carga.
- Abre en máquina vieja.
- Nadie tiene que confiar en mí para guardar un documento.

## Perfiles de workspace

La parte que más me enorgullece es la que casi nadie ve: cada app tiene un botón
de **Workspace profile**, también en `Ctrl+Shift+P`. Eliges el programa que ya
conoces y la interfaz cambia.

| App | Perfiles |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |

El perfil cambia tokens de layout, paneles visibles y atajos. No cambia el
documento. Esa es la diferencia entre personalización y desorden: la persona
cambia la herramienta para su costumbre, no el contenido.

## Arquitectura, resumida

La base 5.x está documentada en `docs/architecture-5x.md`. Lo que importa:

- **Tokens compartidos** — color, espacio y tipografía en un solo lugar.
- **Registro de comandos y bus de acción** — todo botón llama a la misma capa,
  así atajo, menú y paleta hacen lo mismo.
- **Preferencias de workspace** — el perfil es dato, no código.
- **Ganchos de layout** — el preset adapta la pantalla sin duplicar HTML.

Nada de eso es invención mía. Es el mínimo para que un programa grande no se
vuelva espagueti. La diferencia es que lo escribo en un archivo antes de escribir
el código.

## Uso de IA, con honestidad

Usé ayuda de modelo de lenguaje en partes de Float Suite. El README lo dice y lo
repito aquí. La herramienta ayuda a escribir CSS repetitivo y a recordar detalles
de API. No decide arquitectura, no prueba en el navegador de la persona y no sabe
por qué el perfil de Photopea necesita un panel menos.

El riesgo real no es usar IA. Es no entender qué quedó en el archivo. Si no logro
explicar una función, sale o se reescribe.

## Lo que está abierto

- Mejorar la importación de archivos grandes sin trabar la pestaña.
- Terminar el modo de impresión.
- Responder los issues pendientes. Hay gente esperando.

El código está en
[floatingskies/float-suite](https://github.com/floatingskies/float-suite). Es
HTML, CSS y JavaScript. Sin `npm install`. Abre el archivo y funciona.
