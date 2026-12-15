---
title: "Android sin ruido: Quiet y NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privacidad]
summary: "Un bloqueador de llamadas por lista blanca y una libreta de bolsillo. Dos apps que existen porque el celular debería servirme a mí, no al revés."
---

Mi celular se volvió un lugar ruidoso. Llamadas de robot, spam, estafas, un
número desconocido a las siete de la tarde. La respuesta del mercado es una app
que pide todos los permisos, muestra anuncios y manda tus contactos a un
servidor.

Yo hice lo contrario.

## Quiet

**Quiet** bloquea llamadas no deseadas con una lista blanca: si el número no está
en los contactos permitidos, la llamada se corta, sin sonar y sin notificación.

Lo que importa es el modelo. No es una lista de bloqueo que alimentas para
siempre; es una lista de permiso. El silencio es el defecto, y solo pasa lo que
importa. Tres razones:

- **La estafa cambia de número.** La lista negra va detrás; la blanca no.
- **Un número desconocido rara vez es urgente.** Quien te necesita usa otro
  canal.
- **Menos decisiones.** No existe "¿lo bloqueo?". Ya está bloqueado.

Quiet es gratis, sin anuncios, sin paywall y sin rastreo. Es una app Kotlin, de
código abierto, con el APK en las releases de
[GitHub](https://github.com/floatingskies/quiet).

El costo es honesto: una llamada de un número nuevo se bloquea. Eso es la
función, no el defecto. Quien necesita atender cualquier número no es el público.

## NoteFlow

**NoteFlow** es una app de notas, garabatos y diario, también en Kotlin. Existe
porque abrir una app que pide cuenta para escribir dos líneas es absurdo.

Escribir en el celular debería ser como escribir en papel: abrir, escribir,
cerrar. Sin sincronización obligatoria, sin suscripción, sin "mejora tu plan
para exportar".

## Lo que los dos tienen en común

- **Local primero.** El dato se queda en el aparato.
- **Sin cuenta.** Sin registro, sin login, sin perfil.
- **Una función.** Quiet bloquea; NoteFlow anota. Nada de "super app".
- **Código abierto.** Se puede leer, compilar y cambiar.

## Lo que aprendí de Android

El permiso es diseño. Cada permiso que pide una app es una promesa a quien la
usa. Una app que pide contactos, teléfono, almacenamiento y ubicación para
funcionar no merece confianza.

También aprendí que el sistema es hostil con las apps pequeñas: una
actualización del SDK rompe, el fabricante mata el proceso en segundo plano, la
tienda cobra una tasa. Publicar el APK directo en GitHub resuelve la
distribución y devuelve el control.

## El estándar que quiero

El software debería desaparecer cuando no se usa. Quiet no aparece. NoteFlow se
abre cuando lo llamo.

Eso es todo lo que le pido a una app de celular.
