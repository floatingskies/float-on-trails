---
title: "Float Suite y el software que no pide cuenta"
date: "2026-12-04"
leitura: 6
tags: [web, privacidad, herramientas, javascript]
summary: "Una caja de herramientas que corre en el navegador y no manda nada a un servidor. Sobre local-first, perfiles de espacio de trabajo y lo que aprendí usando ayuda de IA sin tercerizar la arquitectura."
---

[Float Suite](https://floatingskies.github.io/float-suite/) empezó como
ejercicio: quería probar HTML, CSS y JavaScript puros, sin framework, sin build
y sin dependencias. Se volvió un programa grande, con issues de gente que no
conozco pidiendo mejoras.

Hoy es una caja de herramientas para gente creativa y académica: texto, imagen,
notas, cálculo y ritmos. Lo que escribes se queda en el navegador. Sin login,
sin nube, sin anuncios, sin rastreadores.

## La decisión que define el proyecto

Toda herramienta de conversión en la web quiere una cuenta. Mandar un archivo a
un servidor desconocido, esperar, bajar y encima ver un anuncio, todo eso para una tarea
que el propio navegador hace. No quería eso en mi uso diario, así que no lo puse
en mi programa.

Lo que cuesta:

- Sin cuenta, no existe "tus archivos en la nube". Existe una pestaña abierta.
- La copia de seguridad es responsabilidad de quien usa. La app avisa, no lo
  resuelve.
- Sin servidor, no hay analítica. No sé cuánta gente lo usa.

Lo que gana:

- Funciona sin conexión después de la primera carga.
- Abre en máquinas viejas.
- Nadie tiene que confiar en mí para guardar un documento.

## Perfiles de espacio de trabajo

Lo que más me enorgullece es lo que casi nadie ve: cada app tiene un botón de
**Workspace profile**, también en `Ctrl+Shift+P`. Eliges el programa que ya
conoces y la interfaz cambia.

| App | Perfiles |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

El perfil cambia tokens de diseño, paneles visibles y atajos. No cambia el
documento. Es la diferencia entre personalización y desorden: la persona adapta
la herramienta a su costumbre, no el contenido.

## Arquitectura, resumida

La base 5.x está documentada en `docs/architecture-5x.md`. Lo que importa:

- **Tokens compartidos**: color, espacio y tipografía en un solo lugar.
- **Registro de comandos y bus de acción**: todo botón llama a la misma capa,
  así atajo, menú y paleta hacen lo mismo.
- **Preferencias de espacio de trabajo**: el perfil es dato, no código.
- **Ganchos de diseño**: el preset adapta la pantalla sin duplicar HTML.

Nada de esto es invención mía. Es lo mínimo para que un programa grande no
termine en espagueti. La diferencia es que lo escribo en un archivo antes de
escribir el código.

## Uso de IA, con honestidad

Usé ayuda de modelos de lenguaje en partes de Float Suite. El README lo dice y lo
repito aquí. La herramienta ayuda a escribir CSS repetitivo y a recordar
detalles de API. No decide arquitectura, no prueba en el navegador de la persona
y no sabe por qué el perfil de Photopea necesita un panel menos.

El riesgo real no es usar IA. Es no entender lo que quedó en el archivo. Si no
puedo explicar una función, sale o se reescribe.

## Lo que está abierto

- Mejorar la importación de archivos grandes sin congelar la pestaña.
- Terminar el modo de impresión.
- Responder los issues pendientes. Hay gente esperando.

El código está en
[floatingskies/float-suite](https://github.com/floatingskies/float-suite). Es
HTML, CSS y JavaScript. Sin `npm install`. Abre el archivo y funciona.
