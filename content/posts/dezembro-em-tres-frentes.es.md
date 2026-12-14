---
title: "Lo que estoy haciendo: diciembre de 2026"
date: "2026-12-13"
leitura: 6
tags: [personal, proyectos, balance]
summary: "Frameworks, temas, radio en la terminal y herramientas sin cuenta. Un retrato de cómo trabajo cuando nadie pide nada."
---

Alguien me preguntó esta semana qué hago todo el día. La respuesta corta es
"cosas de computadora". La respuesta larga es este post.

Construyo en serie. No es prisa, es cómo pienso: una idea tira de la otra, y cada
proyecto pequeño resuelve un pedazo del siguiente. Diciembre fue un mes de cierre:
terminé cosas que llevaban meses abiertas y empecé menos de lo que quería.

## Los dos frameworks

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) es el proyecto
que más tiempo tomó. La idea es simple y terca: un sitio es una carpeta con
convenciones, no una pila de configuración. El mismo diseño existe dos veces, en
Python y en Rust, porque quería probar que la idea no dependía del lenguaje.

Este mes la guía ganó seis idiomas, sitemap, `robots.txt` y borradores. También
cambié el servidor de desarrollo: ahora manda cabeceras de seguridad y no intenta
parecer un servidor de producción. Detalle pequeño, pero es el tipo de detalle
que separa "funciona en mi máquina" de "confío en esto".

La parte que nadie ve: escribo la documentación antes de considerar el trabajo
terminado. Si no logro explicar una decisión en tres párrafos, la decisión sigue
mal.

## Los temas

Publiqué una familia de temas para Omarchy. Aqua Ink, Jellypine Night, MangoPi,
Quatre, Breath of the Wild, Tokyo Night++, Adventure Time, Omakase. Cada uno nace
de una paleta y una regla: un color de acento, contraste suficiente, y todo
generado desde un `colors.toml`.

Un tema es diseño, pero también es distribución. Un tema bonito que solo existe
en una captura muere en una semana. Por eso cada repositorio tiene comando de
instalación, vista previa y actualización.

## La radio

[Mangoamp](https://github.com/floatingskies/mangoamp) es el proyecto más nuevo: un
reproductor de radio para la terminal, en Go, con 14 emisoras en vivo. Queda
abierto todo el día mientras escribo. Tiene una pantalla "ON AIR", un espectro
que baila y un letrero con la pista actual.

Lo hice porque quería música sin abrir navegador, sin login y sin una app
electrónica de 300 MB para reproducir un stream de 128 kbps.

## Las herramientas

[Float Suite](https://arikcnovais.github.io/float-suite/) creció más de lo que
planeaba. Se volvió una caja de herramientas web para gente creativa y académica:
texto, imagen, anotación, cuentas. Sin cuenta, sin nube, sin rastreador. Lo que
escribes queda en el navegador.

Y [Arcana Linux](https://floatingskies.github.io/arcana-linux/) sigue firme:
paquetes de PikaOS reconstruidos para `x86-64-v2`, para que la máquina vieja no
muera con `SIGILL`. Ese es el proyecto que más me enseñó sobre la parte aburrida
y necesaria: empaquetar.

## Lo que quedó fuera

Lista honesta de lo que no hice:

- No escribí el post sobre paginación que me prometí.
- No terminé el editor de mapas de Surfn.
- No arreglé el script de backup que se rompió en octubre.
- No respondí todos los issues de Float Suite. Voy a responder.

Estoy cursando la secundaria integrada con T.I. en el IFRO, presencial, y ya me
estoy graduando: pasé directo. Después quiero seguir en ADS, Análisis y
Desarrollo de Sistemas. La rutina de clase presencial acorta mi tiempo para leer
issues y probar builds de madrugada, y sé que ese tiempo es temporal. Por eso
documento: el próximo yo, sin tiempo, va a necesitarlo.

## El hilo que une todo

Mirando la lista, el patrón es claro: construyo herramientas que no piden
permiso. Sin cuenta, sin suscripción, sin telemetría, sin servidor en el medio.
El software corre en la máquina de la persona y el dato queda ahí.

No es una cruzada contra empresas. Es una elección de costo. Cada login es una
puerta que puede cerrarse. Cada servidor es una cuenta que puede terminar. Una
carpeta de archivos estáticos y un binario pequeño duran más que el modelo de
negocio que los creó.

Si quieres seguir, los repositorios están todos en
[GitHub](https://github.com/floatingskies). El próximo post debería ser sobre
Mangoamp; merece un texto propio.
