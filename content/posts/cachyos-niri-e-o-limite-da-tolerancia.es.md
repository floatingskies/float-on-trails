---
title: "CachyOS, Niri y dónde está el límite de la tolerancia"
date: "2026-12-15"
leitura: 7
tags: [linux, sociedad, opinion]
summary: "Dejé Omarchy por CachyOS con Niri, el Amriel Shell se volvió mi casa, y tuve que decidir qué hago con el dinero y con las opiniones de quien escribe el software que uso."
---

Esto es opinión. La primera parte es sobre mi setup nuevo. La segunda es sobre
DHH, Omarchy y una pregunta que vengo aplazando: hasta dónde se tolera a quien
tiene comentarios infelices.

## El setup nuevo

Dejé Omarchy y pasé a **CachyOS con Niri**. CachyOS es Arch con paquetes
compilados para la máquina y un instalador que no me hace memorizar comandos.
Niri es un compositor de ventanas en columnas que se desplazan en horizontal.
No hay barra de título, no hay minimizar, y ahora ordeno las ventanas con una
tecla en vez del ratón. En la pantalla pequeña de mi portátil, eso cambió el día.

El **Amriel Shell** vino conmigo, y no es el Noctalia de fábrica. Los archivos
del Amriel traen su propia configuración de Noctalia y el plugin
`amriel/amriel`, que dibuja el menú, el estante de widgets, el panel de ajustes
y los widgets de la barra. Noctalia queda solo como base para la barra, las
notificaciones, la pantalla de bloqueo y el fondo. Quien instala Amriel no ve el
diseño de fábrica: ve el mío.

Lo que más me gusta del conjunto: `amriel-doctor` me dice qué está roto antes
de perder una tarde, el panel de atajos lee `niri/config.kdl` y traduce cada
tecla, y CachyOS actualiza sin drama. Es un escritorio que entiendo entero,
archivo por archivo.

## Lo que me molestaba de Omarchy

Omarchy es bonito y resolvió un problema real: mucha gente consiguió un Hyprland
que funciona sin editar veinte archivos. No tengo nada contra el resultado
visual.

Mis problemas eran otros. El primero es Hyprland como base. La comunidad del
proyecto ya tuvo peleas feas, con gente tratada mal en nombre de la "libertad de
expresión", y no quería que mi escritorio dependiera de ese clima. Niri me da lo
que quería sin ese equipaje.

El segundo es el tono de "una sola forma correcta". Omarchy no es solo una
configuración; es una opinión sobre cómo todos deberían usar la computadora,
envuelta en vídeos y en cierta certeza de que quien discrepa está atrasado. Eso
cansa.

Y el tercero es el dinero, que trato en su propia sección, porque ahí la charla
se pone seria.

## DHH

Omarchy tiene un autor, y el autor tiene un blog. En enero de 2025 publicó
[Failed integration and the fall of multiculturalism](https://world.hey.com/dhh/failed-integration-and-the-fall-of-multiculturalism-77296314),
diciendo que la integración de inmigrantes en Europa fracasó y que el
multiculturalismo cayó. En julio de 2026 vino un texto peor, llamado
[Wolves, sheep, and gypsies](https://world.hey.com/dhh/wolves-sheep-and-gypsies-ba44af6a),
donde compara a las personas gitanas con una población de lobos y escribe que,
si los lobos pasan el límite, la solución es disparar, y si los gitanos ocupan
el espacio público, la solución es deportar. [The Verge](https://www.theverge.com/tech/988536/1password-dhh-linux-controversy)
resumió el episodio y el lío que vino después.

No voy a fingir neutralidad aquí. Soy brasileño, hetero y furry. En su división
entre lobos, ovejas y gitanos, yo no estoy en el grupo de las ovejas. Si entrara
en esa conversación pisando el mismo suelo que él, con el mismo derecho a
hablar, no saldría entero: el argumento que construye me trata como un problema
a resolver, no como una persona a escuchar. Puede sonar a exageración de quien
lee un blog. Para quien ya fue tratado como "diversidad" en una hoja de cálculo,
no lo es.

Y no es solo el texto. Es el mismo autor que celebró cambios políticos en
Dinamarca que tratan a los inmigrantes como sospechosos por su origen. Una
persona puede ser genial en Ruby y horrible en política al mismo tiempo. Las dos
cosas son verdad, y no necesito elegir una sola para hablar de lo que escribe.

## El dinero

En 2026, 1Password anunció 300 mil dólares para la fundación que mantiene
Omarchy, y 37signals, la empresa del propio DHH, otros 300 mil. La empresa
respondió que el dinero va a la fundación, no a la persona, y que no es un aval
de sus opiniones.

Entiendo la distinción legal. Pero el dinero no es neutro. Una fundación ayuda a
pagar servidores, eventos y desarrolladores, y eso agranda el alcance de quien
está en el centro de la marca. Decir eso no es censura; es contabilidad.

Por eso separo las cosas. Bajar una distro, leer la documentación y usar una
herramienta gratuita no es lo mismo que firmar un cheque o promocionar el
proyecto. Lo primero es uso; lo segundo es apoyo. No mando dinero, no hago
propaganda y digo por qué cuando el tema aparece. Y mantengo mi setup
reemplazable, porque depender de una persona siempre es un riesgo.

## Dónde está el límite de la tolerancia

La tolerancia no es un pacto de suicidio. Karl Popper escribió que una sociedad
abierta que tolera todo, incluso a los intolerantes, termina destruida por
ellos. Estoy de acuerdo con la idea, pero creo que se usa con demasiada prisa.

El límite, para mí, no es el gusto. Ser grosero, estar equivocado, tener una
opinión impopular sobre código o dinero no basta. Si esa fuera la regla, yo
quedaría fuera de cualquier conversación. El límite es el daño: pedir la
expulsión de un grupo, comparar personas con animales, convertir un origen en
sospecha. Ahí no es debate, es amenaza con barniz de argumento.

Y la respuesta a eso no es que el Estado calle a nadie. No quiero policía de
opinión. Quiero que la comunidad haga lo que ya sabe hacer: no financiar, no
promocionar, no fingir que es solo "polémica", y dejar claro el motivo. La
consecuencia social es distinta de la censura, y esa diferencia me importa
mantener.

Tampoco quiero un test de pureza para cada programa. Un sistema lo hacen cientos
de personas, y no voy a auditar cada cabeza antes de abrir un terminal. Pero
cuando la marca, el escenario y el dinero tienen una sola cara, elijo otro
camino. Eso hice con Omarchy, y no fue rabia: fue comodidad.

## Cómo termino

CachyOS con Niri se queda. El Amriel Shell se queda. Omarchy salió no porque la
configuración sea mala, sino porque no quiero construir mi escritorio encima de
una voz que me trata como problema.

El código es abierto y sigue abierto. Una buena idea no deja de ser buena por
quien la escribió. Pero no necesito vivir en la casa de alguien para aprender de
él, y tampoco necesito mandar dinero para probar que aprendí.

Si no estás de acuerdo, está bien. Es mi blog, y escribo lo que pienso.
