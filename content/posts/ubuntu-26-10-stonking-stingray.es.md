---
title: "Ubuntu 26.10 Stonking Stingray: el preview del próximo LTS"
date: "2026-12-16"
leitura: 6
tags: [linux, ubuntu, lanzamiento]
summary: "Salió el 15 de octubre de 2026 con GNOME 51, transcripción de voz opcional, firma post-cuántica de paquetes y Rust completo en los coreutils. Vale probarlo, pero no es para quien quiere tranquilidad."
---

**Ubuntu 26.10**, con el nombre clave **Stonking Stingray**, se lanzó el 15 de
octubre de 2026. Como toda versión intermedia, no es para producción ni para
quien quiere dormir tranquilo: es el laboratorio donde Canonical prueba lo que
va a ser Ubuntu 28.04 LTS más adelante. Aun así, tiene cosas demasiado buenas
para ignorarlas.

## Escritorio: GNOME 51

GNOME 51 es el centro de la experiencia. Las mejoras que más se notan en el día
a día:

- Escritorio más reactivo, con animaciones más suaves bajo carga.
- Los monitores recuerdan el brillo entre reinicios y cambios de HDR.
- Arreglo de monitores con encaje centrado mejorado.
- Rotación automática de pantalla y bloqueo de orientación en equipos con
  acelerómetro.
- Touchpad apagado automáticamente cuando se conecta un mouse.
- Ajustes de red con dominios de búsqueda DNS y registro de huellas mejorado.
- Archivos mostrando la cuenta al arrastrar varios archivos y notificaciones
  agrupadas.

## Lo que Canonical puso por debajo

El 26.10 es el primer Ubuntu en el que la migración a los **coreutils en Rust**
queda completa. `sudo` ya había debutado en el 26.04; ahora el conjunto entero
cierra el círculo. La firma de paquetes pasó a usar algoritmos **post-cuánticos**,
una preparación para el día en que las computadoras cuánticas sean una amenaza
real para la criptografía que usamos hoy.

También entró **Myna**, el agente de transcripción de voz de Ubuntu, con
reconocimiento en tiempo real y feedback visual mientras hablas. Es opcional y
pensado con privacidad, y el recurso no viene encendido por defecto.

El soporte de **cifrado de disco con TPM** se amplió a más dispositivos, y la
integración de identidad corporativa quedó más simple.

## ¿Conviene instalarlo?

Si quieres ver el futuro de Ubuntu, sí, en una máquina de prueba o virtual. Si
usas la computadora para trabajar, quédate en el 26.04 LTS: el 26.10 tiene seis
meses de vida después del lanzamiento y va a pedir otra actualización en abril.

Me gusta instalar las intermedias en un pendrive y en máquina virtual. Es la
forma más barata de aprender lo que viene sin pagar el precio en estabilidad. Y,
como siempre: lee las notas de la release y haz copia de seguridad primero.
