---
title: "Android sin ruido: Quiet y NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privacidad]
summary: "Un bloqueador de llamadas por lista blanca y un cuaderno de bolsillo. Dos apps que existen porque el teléfono debería servirme a mí, no al contrario."
---

Mi teléfono se volvió un lugar ruidoso. Llamada de robot, spam, estafa, número
desconocido a las 19 h. La solución del mercado es instalar una app que pide
permiso para todo, muestra anuncio y manda tus contactos a un servidor.

Yo hice lo contrario.

## Quiet

**Quiet** bloquea llamadas no deseadas con una lista blanca: si el número no está
en los contactos autorizados, la llamada se corta, sin alerta y sin
notificación.

Lo importante es el modelo. No es una lista de bloqueo que alimentas para
siempre. Es una lista de permiso. Silencio es el patrón; lo que importa pasa.

Por qué lista blanca:

- **La estafa cambia de número.** La lista negra corre detrás. La lista blanca no.
- **Un número desconocido rara vez es urgente.** Quien necesita habla por otro
  canal.
- **Menos decisión.** No hay "¿lo bloqueo?". Ya está bloqueado.

El proyecto es gratis, sin anuncio, sin paywall y sin rastreo de datos. Es una
app Kotlin, con código abierto y APK publicado en las releases.

El costo honesto: la llamada de un número nuevo se bloquea. Eso es el recurso,
no el defecto. Quien necesita recibir de cualquier número no es el público.

## NoteFlow

**NoteFlow** es una app de anotación, garabato y diario. También en Kotlin. Existe
porque abrir una app que pide cuenta para escribir dos líneas es absurdo.

Escribir en el celular debería ser como escribir en papel: abre, escribe, cierra.
Sin sincronización obligatoria, sin suscripción, sin "actualiza para exportar".

## Lo que los dos tienen en común

- **Local primero.** El dato queda en el aparato.
- **Sin cuenta.** No hay registro, no hay login, no hay perfil.
- **Una función.** Quiet bloquea. NoteFlow anota. Nada de "súper app".
- **Código abierto.** Se puede leer, compilar y cambiar.

## Lo que aprendí con Android

El permiso es diseño. Cada permiso que pide la app es una promesa que le haces al
usuario. Una app que pide contactos, teléfono, almacenamiento y ubicación para
funcionar simplemente no merece confianza.

También aprendí que el sistema es hostil con la app pequeña: la actualización de
SDK rompe, el fabricante mata el proceso en segundo plano, la tienda cobra tasa.
Publicar un APK directo en GitHub resuelve la distribución y devuelve el control.

## El patrón que quiero

El software debería desaparecer cuando no se usa. Quiet no aparece. NoteFlow abre
cuando lo llamo.

Eso es todo lo que pido a una app de celular.
