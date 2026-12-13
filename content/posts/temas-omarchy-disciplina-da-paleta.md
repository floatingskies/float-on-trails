---
title: "Temas do Omarchy: a disciplina da paleta"
date: "2026-12-08"
leitura: 6
tags: [linux, design, omarchy, temas]
summary: "Oito temas publicados e uma regra que vale para todos: a cor de destaque decide o resto. Sobre paleta, contraste, wallpapers e distribuição."
---

Publicar um tema é fácil. Publicar oito que continuam funcionando depois de
uma atualização do sistema é outra conversa. Este post é sobre a parte que não
aparece no screenshot.

## O que existe hoje

- **Quatre** — Tokyo Night iluminado pelo verde-limão do Quatre.
- **Jellypine Night** — Tokyo Night, Rosé Pine e Jellybeans na mesma paleta.
- **MangoPi** — claro, Material Design 2, com manga.
- **Aqua Ink** — claro, com a luz do Aqua e tinta de quadrinho.
- **Breath of the Wild** — noite de Hyrule e ciano Sheikah.
- **Adventure Time** — escuro, sobre a paleta que o Gogh já catalogou.
- **Tokyo Night ++** — a base, com ajustes de contraste.
- **Omakase** — as cores do macOS Sequoia sobre o wallpaper Golden Tails.

Cada um tem `preview.png`, paleta documentada e comando de instalação. Todos
são gerados a partir de um `colors.toml`, não de dez arquivos editados à mão.

## A regra da cor única

A diferença entre um tema bonito e um tema usável é a disciplina da cor de
destaque. Um tema tem dez cores, mas só uma decide o foco: o link, o cursor, a
aba ativa, o botão. As outras existem para dar contexto.

Se duas cores competem pelo olhar, a interface fica barulhenta. Se nenhuma
compete, ela fica morta. O ponto certo é uma cor que aparece pouco e sempre no
lugar certo.

Depois vêm as regras chatas:

- **Contraste.** Texto sobre fundo precisa passar em leitura, não em
  "eu consigo ver no meu monitor bom".
- **Neutros com temperatura.** Cinza puro em cima de azul parece sujo. O fundo
  do Quatre e o do Jellypine não são o mesmo preto.
- **Consistência entre apps.** O tema não é só o terminal. É Neovim, VS Code,
  btop, shell, boot splash. Tudo sai de `colors.toml` ou o tema quebra na
  terceira semana.

## Wallpapers não são enfeite

Eu trato wallpaper como parte do tema. No Breath of the Wild são oito, um para
cada humor de jogo. No Aqua Ink são quatro animados. No Adventure Time é um par
que troca entre dia e noite.

Ao mesmo tempo: papel de parede bonito com contraste ruim arruína o tema. Se o
texto do terminal desaparece sobre a imagem, o tema está errado.

## Sobre personagem e licença

Vários temas citam personagem: Quatre, Link, Jake e Finn. Eu uso cor e
referência, não arte de terceiro. O wallpaper é feito para o tema, com licença
clara, e o nome do personagem aparece como inspiração, não como produto
oficial. Isso não é detalhe jurídico chato: é o que permite o tema continuar
publicado.

## Distribuição é o tema

O comando que resolve tudo:

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
```

E, na atualização:

```bash
omarchy theme update
```

Sem esse caminho, o tema é uma pasta que alguém copia de um vídeo e nunca
atualiza. Com ele, o tema entra na vida da pessoa. O resto é consequência.

## O que eu ainda quero

- Um índice único com todos os temas e preview em tamanho real.
- Verificação automática de contraste no CI.
- Um tema claro que funcione de verdade em app GTK, não só no terminal.

Enquanto isso, os repositórios estão no
[GitHub](https://github.com/floatingskies).
