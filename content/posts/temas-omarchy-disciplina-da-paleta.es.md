---
title: "Temas de Omarchy: la disciplina de la paleta"
date: "2026-12-08"
leitura: 5
tags: [linux, diseño, omarchy, temas]
summary: "Ocho temas publicados y una regla que vale para todos: el color de acento decide el resto. Sobre paleta, contraste, fondos y distribución."
---

Publicar un tema es fácil. Publicar ocho que siguen funcionando después de una
actualización del sistema es otra conversación. Este post es sobre la parte que
no sale en la captura.

## Lo que existe hoy

- **Quatre**: Tokyo Night iluminado por el verde lima de Quatre.
- **Jellypine Night**: Tokyo Night, Rosé Pine y Jellybeans en una sola paleta.
- **MangoPi**: claro, Material Design 2, con mango.
- **Aqua Ink**: claro, con la luz de Aqua y tinta de cómic.
- **Breath of the Wild**: noche de Hyrule y cian Sheikah.
- **Adventure Time**: oscuro, sobre la paleta que Gogh ya catalogó.
- **Tokyo Night ++**: la base, con ajustes de contraste.
- **Omakase**: los colores de macOS Sequoia sobre el fondo Golden Tails.

Cada uno tiene `preview.png`, paleta documentada y comando de instalación. Todos
se generan desde un `colors.toml`, no desde diez archivos editados a mano.

## La regla del color único

La diferencia entre un tema lindo y un tema usable es la disciplina del color de
acento. Un tema tiene diez colores, pero solo uno decide el foco: el enlace, el
cursor, la pestaña activa, el botón. Los otros dan contexto.

Si dos colores compiten por la mirada, la interfaz es ruidosa. Si ninguno compite,
está muerta. El punto justo es un color que aparece poco y siempre en el lugar
correcto.

Después vienen las reglas aburridas:

- **Contraste.** Texto sobre fondo tiene que pasar para leerse, no para "lo veo en
  mi monitor bueno".
- **Neutros con temperatura.** El gris puro sobre azul parece sucio. El fondo de
  Quatre y el de Jellypine no son el mismo negro.
- **Consistencia entre apps.** El tema no es solo la terminal: es Neovim, VS Code,
  btop, shell, boot splash. Todo sale de `colors.toml`, o el tema se rompe en la
  tercera semana.

## Los fondos no son adorno

Trato el fondo de pantalla como parte del tema. Breath of the Wild tiene ocho,
uno por cada humor de juego. Aqua Ink tiene cuatro animados. Adventure Time
tiene un par que cambia entre día y noche.

Al mismo tiempo, un fondo lindo con mal contraste arruina el tema. Si el texto de
la terminal desaparece sobre la imagen, conviene ajustar el tema.

## Sobre personajes y licencia

Varios temas nombran un personaje: Quatre, Link, Jake y Finn. Uso color y
referencia, no arte de terceros. El fondo se hace para el tema, con licencia
clara, y el nombre del personaje aparece como inspiración, no como producto
oficial. No es un detalle legal aburrido: es lo que permite que el tema siga
publicado.

## La distribución es el tema

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
omarchy theme update
```

Sin ese camino, el tema es una carpeta que alguien copia de un video y nunca
actualiza. Con él, el tema entra en la vida de la persona. El resto es
consecuencia.

## Lo que todavía quiero

- Un índice único con todos los temas y vista previa a tamaño real.
- Verificación automática de contraste en CI.
- Un tema claro que funcione de verdad en apps GTK, no solo en la terminal.

Mientras tanto, los repositorios están en
[GitHub](https://github.com/floatingskies).
