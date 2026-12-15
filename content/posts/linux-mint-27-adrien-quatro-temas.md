---
title: "Linux Mint 27: desktop tradicional, Wayland e quatro temas"
date: "2026-12-15"
leitura: 6
tags: [linux, mint, temas, wayland]
summary: "Saí do CachyOS e fui para o Linux Mint 27 \"Adrien\", ainda em beta. Cinnamon 6.8 com Wayland de verdade, um desktop tradicional que eu não preciso remendar, e quatro temas novos baseados em outros sistemas."
---

Saí do CachyOS. O sistema agora é o **Linux Mint 27 "Adrien"**, ainda em
beta. Não foi uma troca por moda: eu queria um desktop que eu não precisasse
remendar toda semana, e o Cinnamon 6.8 finalmente resolveu o que me fazia
falta.

## O que é o Mint 27

O Linux Mint 27 é beta desde o fim de novembro, sobre Ubuntu 26.04 LTS e
kernel 7.0. O foco é o Cinnamon 6.8, com versões em Xfce e MATE também. É uma
versão de suporte longo, até 2031, e a estável está marcada para perto do
Natal.

Beta é beta. A própria equipe do Mint pede para testar em máquina separada ou
máquina virtual, e eu sei do risco. Mas o que já está funcionando é bom o
suficiente para eu querer ficar.

## Desktop tradicional, moderno e com Wayland

O Mint sempre foi o lugar do desktop tradicional: painel embaixo, menu de
aplicativos, lista de janelas, ícones na área de trabalho. Nada de reinventar
o jeito de usar o computador. A diferença é que agora isso convive com
tecnologia atual.

No Cinnamon 6.8 a sessão **Wayland deixou de ser experimental**. Aceleração 3D,
escala fracionada em telas HiDPI, layouts de teclado, métodos de entrada
(IBus e Fcitx5) e gestos de toque um para um, que seguem o dedo. Ganhou tela de
bloqueio e protetor de tela novos, e papel de parede diferente por monitor. O
X11 ainda é a sessão padrão, e isso é uma escolha honesta: quem precisa de
estabilidade fica no X11, quem quer o futuro escolhe Wayland no login.

É a combinação que eu procurava: um desktop que eu entendo inteiro, com visual
de gente e Wayland sem drama.

## Quatro temas, quatro sistemas

Aproveitei a troca para terminar um projeto que estava parado: **quatro temas
para o Cinnamon 6.8**, cada um baseado em um sistema operacional diferente.
Todos são temas de verdade, não papéis de parede. Mudam janela, painel,
botões, menus, GTK 3.24, GTK 4 (claro e escuro) e libadwaita 1.5, 1.7 e 1.9.

| Tema | Base | O que ele traz |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | Listras finas, botões em gel azul, gumdrops e janelas de vidro |
| **OS X Yosemite** | OS X 10.10 | Plano e leve, barras translúcidas e o azul #2975E9 |
| **Unity 7** | Ubuntu | Painel escuro, launcher à esquerda e o laranja do Ubuntu |
| **Windows Vista** | Windows Vista | Aero glass, borda azul-petróleo e botões brilhantes |

Instalar é simples: baixar o zip da release e extrair em `~/.themes`, ou
clonar o repositório direto para lá. Depois é escolher em Configurações →
Temas. Como o Cinnamon 6.8 é o do Mint 27, os quatro já abrem certos na
versão nova.

## Um exemplo deles

Fiz uma página com um exemplo ao vivo dos quatro: clique nas abas e veja o
painel, a janela e os botões de cada um montados só em CSS, sem imagem e sem
JavaScript.

- Exemplo: [floatingskies.github.io/float-on-trails/temas](https://floatingskies.github.io/float-on-trails/temas)
- Código: [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard),
  [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite),
  [Unity 7](https://github.com/floatingskies/Unity-7),
  [Windows Vista](https://github.com/floatingskies/Windows-Vista)

O blog também mudou de roupa: esta página agora usa um visual inspirado no
Aqua, com listras, botões em gel e barra azul. É o mesmo tema do Leopard,
levado para a web.

## Como eu fico

O Mint 27 fica. O desktop é previsível, o Wayland funciona e os temas são
meus. Quando a estável sair, no fim do ano, eu atualizo sem mudar nada do que
já está aqui.

Quatro sistemas, quatro temas, um desktop só.
