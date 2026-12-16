---
title: "Linux Mint 27: voltar para casa"
date: "2026-12-15"
leitura: 9
tags: [linux, mint, temas, wayland, pessoal]
summary: "Passei um ano e meio brigando com o Mint 22. O Mint 27, ainda em beta, me devolveu um computador que eu gosto de usar: tradicional, moderno, com Wayland e com quatro temas novos."
---

Saí do CachyOS. O sistema agora é o **Linux Mint 27 "Adrien"**, ainda em
beta. Desta vez a troca não foi curiosidade: eu passei um ano e meio com o
Mint 22 me dando dor de cabeça, e o Cinnamon 6.8 finalmente resolveu o que me
fazia falta.

## Um ano e meio de Mint 22

Não foi um problema só. Eram vários pequenos, do tipo que aparece toda semana.
Atualização que quebrava algo, o desktop que engasgava, detalhes que eu
consertava e voltavam depois de dois dias. Eu gostava do Mint, mas tinha
cansado de remendar.

Foi isso que me levou a testar outras coisas. O CachyOS era rápido e moderno,
e o Niri me ensinou muito sobre como eu quero usar o computador. Mas eu queria
um desktop que eu não precisasse montar todo dia. Queria chegar em casa e
encontrar tudo no lugar.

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
o jeito de usar o computador.

No Cinnamon 6.8 a sessão **Wayland deixou de ser experimental**. Aceleração
3D, escala fracionada em telas HiDPI, layouts de teclado, métodos de entrada
(IBus e Fcitx5) e gestos de toque um para um, que seguem o dedo. Ganhou tela de
bloqueio e protetor de tela novos, e papel de parede diferente por monitor. O
X11 ainda é a sessão padrão, e isso é uma escolha honesta: quem precisa de
estabilidade fica no X11, quem quer o futuro escolhe Wayland no login.

É a combinação que eu procurava: um desktop que eu entendo inteiro, com visual
de gente e Wayland sem drama. E, principalmente, um computador que de novo
parece novo. Ele está rápido, dá conta do que eu faço e aceita ser mexido do
jeito que eu gosto. Customizar voltou a ser divertido, não uma tarefa de
conserto.

## Cheiro de casa

Tem uma parte disso que é memória.

Eu comecei no computador com três anos, num Windows 7. Foi o sistema da minha
infância inteira. A barra de tarefas, os botões do Aero, o papel de parede que
eu trocava, o menu Iniciar que eu abria só para olhar. Eu usei o Windows 7 por
muitos anos, até o dia em que precisei dizer adeus. Ele ficou velho e o mundo
andou, mas as lembranças ficaram.

No meio do caminho também teve Ubuntu. O 14.04 e o 16.04 com o Unity foram os
meus primeiros contatos de verdade com o Linux, e eu guardo boas memórias
deles: a barra à esquerda, os ícones, a sensação de estar diante de algo
diferente.

O Mint 27 lembra os dois sem copiar nenhum. É familiar como o Windows 7 era
familiar, bonito sem ser chamativo, e tem a mesma lógica de desktop que eu
aprendi a usar quando criança. Não é nostalgia vazia: é um lugar onde eu sei
onde estão as coisas.

Eu nasci em 26 de junho de 2008. Em 2026 tenho 18 anos, e estou num começo
novo. Muita coisa mudou, e mudar exige chão firme. O Mint 27 é uma parte disso.
As lembranças boas do Windows 7 e do Ubuntu com Unity não ficaram no passado:
elas são o jeito que eu quero usar o computador agora, enquanto eu construo a
próxima fase da minha vida.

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

O código dos quatro está no GitHub:

- [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)
- [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)
- [Unity 7](https://github.com/floatingskies/Unity-7)
- [Windows Vista](https://github.com/floatingskies/Windows-Vista)

O blog também mudou de roupa: esta página agora usa um visual inspirado no blog do Linux Mint e no do Clement Lefebvre, com barra verde, papel claro e títulos em serifa. É a mesma ideia de tema, levada para a web.

## O que eu construí nesse meio tempo

Trocar de sistema não parou os projetos.

O [Amriel shell](https://github.com/floatingskies/amriel-shell) é um desktop
Niri com Noctalia em dotfiles, com um plugin em Luau que desenha menu, ajustes
e atalhos dentro da própria barra.

O [Trails & Rush](https://github.com/floatingskies/trails-and-rush) ganhou um
terceiro integrante: o
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone). A
mesma ideia de site como pasta com convenções existe agora em Rust, Python e
Lua. Este blog é feito com o Python on Trails.

O [Float Suite](https://github.com/floatingskies/float-suite) chegou à 5.4.1
com o MangoLoops, um estúdio de batidas com sequenciador, piano roll,
playlist e mixer. Tudo sem conta, sem nuvem e sem servidor.

Também escrevi os quatro TUIs de Arch e Hyprland (packages, services,
keybinds e snapshots), melhorei as regras do Quiet e publiquei uma família de
temas para Omarchy.

## Mangoamp: o rádio do terminal cresceu

O [Mangoamp](https://github.com/floatingskies/mangoamp) nasceu como um tocador
de rádio pequeno para o terminal. A versão atual (v0.3.1) está bem maior.

- **44 estações**, com as 30 da SomaFM entrando como rock, folk, metal, jazz,
  bossa nova, vaporwave e ambient.
- **Playlist de verdade**, à la Winamp: o Mangoamp anota o título anunciado,
  guarda a estação e a hora, e a lista fica no disco em `playlist.json`.
- **Volume e pausa sem reiniciar o stream**, porque as teclas agora falam com
  o `mpv` por um soquete de controle.
- **Sete temas**, incluindo um que tira a paleta do papel de parede com k-means
  em CIE Lab. Veio no PR #1 da [narayanls](https://github.com/narayanls), o
  primeiro pull request de outra pessoa em um projeto meu.
- **Janela TRACK**, estações próprias em JSON, `--doctor` e instalador que
  verifica o checksum.

O código está em
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Se você
usa e sente falta de algo, abra uma issue.

## Float Labs

O **Float Labs** é a minha organização no GitHub,
[float-labs-devel](https://github.com/float-labs-devel). É um laboratório
independente para construir aplicativos e ferramentas, sem empresa, sem
patrocínio e sem anúncio.

O projeto em produção é o **Floatblue**: uma imagem do Fedora Atomic feita com
BlueBuild, com GNOME sobre o Bluefin DX, os apps GTK4 do laboratório (notas,
calendário, relógio, calculadora, notícias, aparência, central de controle e
apps web) e o `yogurt`, a linha de comando do sistema. Kifloat (KDE Plasma) e
CoreFloat (servidor) estão planejados. O laboratório também reúne o Float Suite
e outros trabalhos abertos.

O site é [float-labs-devel.github.io](https://float-labs-devel.github.io/).
Tudo fica aberto no GitHub, e eu respondo nas issues.

## Como eu fico

O Mint 27 fica. O desktop é previsível, o Wayland funciona, os temas são meus
e o computador parece novo de novo. Quando a estável sair, no fim do ano, eu
atualizo sem mudar nada do que já está aqui.

Quatro sistemas, quatro temas, um desktop só. E uma vida nova para continuar
construindo.
