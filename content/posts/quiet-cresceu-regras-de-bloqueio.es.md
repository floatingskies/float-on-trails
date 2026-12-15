---
title: "Quiet creció: bloqueo de llamadas con reglas de verdad"
date: "2026-12-09"
leitura: 5
tags: [android, kotlin, privacidad, herramientas]
summary: "La app dejó de ser solo una lista blanca. Ganó modo nocturno, pausa, bloqueo por prefijo, historial buscable y exportación en CSV."
---

En julio escribí sobre [Quiet](https://github.com/floatingskies/quiet), una app
Android que bloquea llamadas con una lista blanca. La idea sigue igual: si el
número no está permitido, la llamada no suena.

Lo que cambió fue el resto. La lista blanca sola era demasiado dura. A veces
esperas una llamada de un número nuevo; a veces quieres silencio solo de
madrugada; a veces quieres bloquear un prefijo entero, no cada número. Así que
la app creció.

## Lo que entró

- **Modo nocturno programado**, con validación del horario.
- **Pausa temporal** de 1, 8 o 24 horas, con reanudación automática.
- **Bloqueo por prefijo**, para parar toda una región.
- **Bloqueo de llamadas privadas e internacionales**, cada uno con su opción.
- **Lista de bloqueados**, que gana sobre la lista de confianza.
- **Excepción de emergencia.** 190, 192, 193, 197, 112 y 911 pasan si la
  activas.
- **Llamador frecuente.** Tres intentos o más y la app marca el número.
- **Historial local buscable**, con filtro por fecha, y **exportación en CSV**.
- **Copia y restauración en JSON**, sin pisar los contactos que ya existen.
- **Importación de la agenda** con un toque.
- Tema claro, oscuro o del sistema, con interfaz Material Design 3.

## La lista blanca sigue en el centro

Nada de esto cambia la regla principal: el silencio es el defecto, y solo lo que
importa pasa. Las opciones nuevas existen para la excepción, no para convertir
la app en una pantalla infinita de ajustes. Quien solo quiere silencio instala,
importa los contactos y se olvida.

Una decisión que mantuve: una lista vacía bloquea todo. Da miedo, y es lo
correcto. Si no armaste la lista, la app no inventa una.

## El costo honesto

Quiet todavía se distribuye como APK de depuración. Eso significa:

- No está en ninguna tienda.
- Los builds de distintas ejecuciones de CI pueden tener firmas distintas; quizá
  tengas que desinstalar antes de actualizar.
- No hay sincronización entre aparatos. La lista se queda en el teléfono.

Para lo que hace la app, prefiero así. Un bloqueador con cuenta y nube sería un
bloqueador guardando tus contactos en otro lugar.

## Página del proyecto

Quiet ganó una página en
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet), con
descripción, capturas y el enlace al APK más reciente. Publicar el APK directo
en GitHub resolvió la distribución; la página resolvió la duda de quien
preguntaba qué era el proyecto.

## Lo que viene

- Probar el modo nocturno con la alarma del sistema en distintos aparatos.
- Mejorar la importación de números con formato raro.
- Publicar una versión firmada para actualizar sin desinstalar.

El código está en [floatingskies/quiet](https://github.com/floatingskies/quiet).
Es Kotlin, sin anuncios, sin paywall y sin rastreo.
