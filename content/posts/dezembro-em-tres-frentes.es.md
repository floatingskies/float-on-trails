---
title: "Lo que ando haciendo: diciembre de 2026"
date: "2026-12-13"
leitura: 5
tags: [personal, proyectos, balance]
summary: "Frameworks, temas, radio en la terminal y herramientas sin cuenta. Un retrato de cómo trabajo cuando nadie pide nada."
---

Alguien me preguntó esta semana qué hago todo el día. La respuesta corta es
"cosas de computadora". La respuesta larga es este post.

Construyo en serie. No es prisa, es cómo pienso: una idea tira de la otra, y cada
proyecto pequeño resuelve un pedazo del siguiente. Diciembre fue un mes de cierre:
terminé cosas abiertas desde hacía meses y empecé menos de lo que quería.

## Los frameworks

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) es el proyecto
que más tiempo tomó. La idea es simple y terco: un sitio es una carpeta con
convenciones, no una pila de configuración. El mismo diseño existe dos veces, en
Python y en Rust, porque quería probar que la idea no dependía del lenguaje.
Después llegó [Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone),
el tercer integrante.

Este mes la guía ganó seis idiomas, sitemap, `robots.txt` y borradores. También
cambié el servidor de desarrollo: ahora manda cabeceras de seguridad y no intenta
parecer un servidor de producción. Detalle chico, pero es el tipo que separa
"funciona en mi máquina" de "confío en esto".

La parte que nadie ve: escribo la documentación antes de considerar el trabajo
terminado. Si no puedo explicar una decisión en tres párrafos, la decisión todavía
está mal.

## Los temas

Publiqué una familia de temas para Omarchy: Aqua Ink, Jellypine Night, MangoPi,
Quatre, Breath of the Wild, Tokyo Night++, Adventure Time y Omakase. Cada uno
nace de una paleta y una regla: un color de acento, contraste suficiente, y todo
generado desde un `colors.toml`.

Tema es diseño, pero también distribución. Un tema lindo que solo existe en una
captura muere en una semana. Por eso cada repositorio tiene comando de
instalación, vista previa y actualización. También salieron los cuatro temas para
Cinnamon 6.8 de Linux Mint 27.

## La radio

[Mangoamp](https://github.com/floatingskies/mangoamp) es el proyecto más nuevo:
un reproductor de radio para la terminal, en Go. Se queda abierto todo el día
mientras escribo. Tiene pantalla ON AIR, un espectro que baila y un rótulo con la
pista actual. Empezó con 14 emisoras y hoy tiene 44, lista de reproducción, siete
temas y volumen por socket. Lo hice porque quería música sin abrir el navegador,
sin login y sin una app electrónica de 300 MB para tocar un stream de 128 kbps.

## Las herramientas y el laboratorio

[Float Suite](https://floatingskies.github.io/float-suite/) creció más de lo que
planeaba. Se volvió una caja de herramientas web para gente creativa y académica:
texto, imagen, notas, cálculo y ritmos. Sin cuenta, sin nube, sin rastreadores. Lo
que escribes se queda en el navegador.

Y el trabajo de empaquetar vive en [Float Labs](https://github.com/float-labs-devel),
mi organización en GitHub. El proyecto en producción es Floatblue, imagen atómica
de Fedora con GNOME, apps GTK4 y el CLI `yogurt`. Es la parte aburrida y necesaria:
hacer que el sistema se instale y siga funcionando en la máquina de otra persona.

## Lo que quedó afuera

Lista honesta de lo que no hice:

- No escribí el post sobre paginación que me prometí.
- No terminé el editor de mapas de Surfn.
- No arreglé el script de copia de seguridad que se rompió en octubre.
- No respondí todos los issues de Float Suite. Lo voy a hacer.

Estoy cursando el último año del secundario integrado con informática en el IFRO,
presencial, y ya me estoy graduando: pasé directo. Después quiero seguir en ADS,
Análisis y Desarrollo de Sistemas. La rutina de clases presenciales acorta mi
tiempo para leer issues y probar builds de madrugada, y sé que ese tiempo es
temporal. Por eso documento: el próximo yo, sin tiempo, lo va a necesitar.

## El hilo que une todo

Mirando la lista, el patrón es claro: construyo herramientas que no piden permiso.
Sin cuenta, sin suscripción, sin telemetría, sin servidor en el medio. El software
corre en la máquina de la persona y el dato se queda ahí.

No es una cruzada contra las empresas. Es una elección de costo. Cada login es una
puerta que puede cerrarse; cada servidor es una cuenta que puede terminar. Una
carpeta de archivos estáticos y un binario pequeño duran más que el modelo de
negocio que los creó.

Si quieres seguir, los repositorios están en
[GitHub](https://github.com/floatingskies). El próximo post debería ser sobre
Mangoamp; merece un texto propio.
