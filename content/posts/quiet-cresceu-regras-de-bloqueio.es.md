---
title: "Quiet creció: bloqueo de llamadas con reglas de verdad"
date: "2026-12-09"
leitura: 6
tags: [android, kotlin, privacidad, herramientas]
summary: "La app dejó de ser solo una lista blanca. Ganó modo nocturno, pausa, bloqueo por prefijo, historial buscable y exportación en CSV."
---

En julio escribí sobre [Quiet](https://github.com/floatingskies/quiet), una app
Android que bloquea llamadas por lista blanca. La idea sigue igual: si el número
no está autorizado, la llamada no suena.

Lo que cambió es que la lista blanca sola era demasiado dura. A veces esperas una
llamada de un número nuevo. A veces quieres silencio solo de madrugada. A veces
quieres bloquear un prefijo entero, y no cada número.

Entonces la app creció. Este post es sobre eso.

## Lo que entró

- **Modo nocturno agendado.** Eliges el horario y la app bloquea todo durante la
  noche, con validación del intervalo.
- **Pausa temporal** por 1, 8 o 24 horas, con reanudación automática.
- **Bloqueo por prefijo o código de área.** Se puede bloquear una región entera.
- **Bloqueo de llamadas privadas e internacionales**, cada uno con su opción.
- **Lista de bloqueados** que prevalece sobre la lista de confianza.
- **Excepción de emergencia.** 190, 192, 193, 197, 112 y 911 pueden pasar, si
  activas la opción.
- **Llamador frecuente.** Tres intentos o más y la app marca el número.
- **Historial local buscable**, con filtros por período, y **exportación en CSV**.
- **Backup y restauración en JSON**, sin sustituir los contactos que ya tienes.
- **Importación de la agenda** con un toque.
- Tema claro, oscuro o del sistema, e interfaz en Material Design 3.

## La lista blanca sigue en el centro

Nada de eso cambia la regla principal. El patrón es el silencio; lo que importa
pasa.

Las opciones nuevas existen para el caso de excepción, no para volverse una app de
configuración infinita. Quien solo quiere silencio instala, importa los contactos
y olvida.

Una elección que mantuve: lista vacía bloquea todo. Da miedo, y es lo correcto.
Si no armaste la lista, la app no inventa una.

## El costo honesto

La app todavía se distribuye como APK de depuración. Eso significa:

- No está en tienda.
- Builds de ejecuciones distintas del CI pueden tener firmas distintas, así que
  tal vez tengas que desinstalar antes de actualizar.
- No hay sincronización entre aparatos. La lista queda en el teléfono.

Para lo que hace la app, prefiero así. Un bloqueador de llamadas con cuenta y
nube sería un bloqueador guardando tus contactos en otro lugar.

## Página del proyecto

Quiet ganó una página en
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet). Tiene
descripción, capturas y el link del APK más reciente.

Publicar el APK directo en GitHub resolvió la distribución, pero sin página el
proyecto parecía abandonado. Ahora hay un lugar para mandar cuando alguien
pregunta qué es.

## Lo que viene después

- Probar el modo nocturno con el despertador del sistema en aparatos distintos.
- Mejorar la importación de números con formato raro.
- Publicar una versión firmada para actualizar sin desinstalar.

El código está en [floatingskies/quiet](https://github.com/floatingskies/quiet).
Es Kotlin, sin anuncio, sin paywall y sin rastreo.
