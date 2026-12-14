---
title: "Temas de Omarchy: la disciplina de la paleta"
date: "2026-12-08"
leitura: 6
tags: [linux, diseño, omarchy, temas]
summary: "Ocho temas publicados y una regla que vale para todos: el color de acento decide el resto. Sobre paleta, contraste, wallpapers y distribución."
---

Publicar un tema es fácil. Publicar ocho que siguen funcionando después de una
actualización del sistema es otra conversación. Este post es sobre la parte que no
aparece en la captura.

## Lo que existe hoy

- **Quatre** — Tokyo Night iluminado por el verde lima de Quatre.
- **Jellypine Night** — Tokyo Night, Rosé Pine y Jellybeans en la misma paleta.
- **MangoPi** — claro, Material Design 2, con mango.
- **Aqua Ink** — claro, con la luz de Aqua y tinta de cómic.
- **Breath of the Wild** — noche de Hyrule y cian Sheikah.
- **Adventure Time** — oscuro, sobre la paleta que Gogh ya catalogó.
- **Tokyo Night ++** — la base, con ajustes de contraste.
- **Omakase** — los colores de macOS Sequoia sobre el wallpaper Golden Tails.

Cada uno tiene `preview.png`, paleta documentada y comando de instalación. Todos
se generan desde un `colors.toml`, no de diez archivos editados a mano.

## La regla del color único

La diferencia entre un tema bonito y un tema usable es la disciplina del color de
acento. Un tema tiene diez colores, pero solo uno decide el foco: el link, el
cursor, la pestaña activa, el botón. Los otros existen para dar contexto.

Si dos colores compiten por la mirada, la interfaz queda ruidosa. Si ninguno
compite, queda muerta. El punto justo es un color que aparece poco y siempre en el
lugar correcto.

Después vienen las reglas aburridas:

- **Contraste.** El texto sobre el fondo tiene que pasar en lectura, no en "puedo
  verlo en mi monitor bueno".
- **Neutros con temperatura.** El gris puro sobre azul parece sucio. El fondo de
  Quatre y el de Jellypine no son el mismo negro.
- **Consistencia entre apps.** El tema no es solo la terminal. Es Neovim, VS Code,
  btop, shell, boot splash. Todo sale de `colors.toml` o el tema se rompe en la
  tercera semana.

## Los wallpapers no son adorno

Trato el wallpaper como parte del tema. En Breath of the Wild son ocho, uno para
cada humor de juego. En Aqua Ink son cuatro animados. En Adventure Time es un par
que cambia entre día y noche.

Al mismo tiempo: un fondo bonito con contraste malo arruina el tema. Si el texto
de la terminal desaparece sobre la imagen, el tema está mal.

## Sobre personaje y licencia

Varios temas citan un personaje: Quatre, Link, Jake y Finn. Uso color y
referencia, no arte de terceros. El wallpaper está hecho para el tema, con licencia
clara, y el nombre del personaje aparece como inspiración, no como producto
oficial. Eso no es un detalle jurídico aburrido: es lo que permite que el tema
siga publicado.

## La distribución es el tema

El comando que resuelve todo:

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
```

Y, en la actualización:

```bash
omarchy theme update
```

Sin ese camino, el tema es una carpeta que alguien copia de un video y nunca
actualiza. Con él, el tema entra en la vida de la persona. El resto es
consecuencia.

## Lo que todavía quiero

- Un índice único con todos los temas y vista previa a tamaño real.
- Verificación automática de contraste en el CI.
- Un tema claro que funcione de verdad en app GTK, no solo en la terminal.

Mientras tanto, los repositorios están en
[GitHub](https://github.com/floatingskies).
