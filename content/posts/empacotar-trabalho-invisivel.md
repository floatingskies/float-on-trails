---
title: "Empacotar é o trabalho que ninguém vê"
date: "2026-11-30"
leitura: 5
tags: [linux, fedora, empacotamento, distribuição]
summary: "Floatblue, dotfiles e imagens atômicas: a parte do projeto que não aparece em print, mas decide se ele instala na máquina de outra pessoa."
---

Tem uma etapa do software que quase ninguém comenta: fazer aquilo instalar. É
ela que separa "olha o que eu fiz" de "olha o que você pode usar". Passei boa
parte do ano nela.

## Float Labs e o Floatblue

O [Float Labs](https://github.com/float-labs-devel) é o laboratório onde esse
trabalho vive. O projeto em produção é o **Floatblue**: uma imagem do Fedora
Atomic feita com BlueBuild, com GNOME sobre o Bluefin DX, os apps GTK4 do
laboratório e o `yogurt`, a linha de comando do sistema. Kifloat (KDE Plasma) e
CoreFloat (servidor) estão planejados.

Imagem atômica muda a lógica. Você não conserta o sistema no lugar; você gera
outra imagem. Para a máquina de outra pessoa isso é ótimo: se a atualização dá
errado, é só voltar. Para quem desenvolve dá mais trabalho: o teste não termina no
build, termina na máquina de verdade. Aceitei o acordo.

O laboratório não tem empresa, patrocínio nem anúncio. É um mantenedor e um
relato de hardware de quem aparece. O site é
[float-labs-devel.github.io](https://float-labs-devel.github.io/).

## Dotfiles e Nix

Também mantive configuração de desktop em Nix: `kde-nix`, `swayhome-nix` e o
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles), que instala
um desktop Tokyo Night em Debian GNOME sem `sudo`, para máquina que não é minha.

Nix resolve reprodutibilidade e cobra em curva de aprendizado. Escrever a
configuração do zero é fácil; explicar por que ela funciona é o trabalho.

## O que empacotar ensina

- **Usuário não lê log.** Se a instalação falha, a mensagem tem que dizer o que
  fazer, não onde está a linha.
- **Dependência é contrato.** Atualizar uma biblioteca pode quebrar a máquina de
  alguém que você nunca vai ver.
- **Hardware velho é obrigatório.** Emulador não dá o erro de verdade; a máquina
  de 3 a 4 GB dá.
- **Documentação é parte do pacote.** Sem página de instalação, o projeto não
  existe para quem chegou agora.

Aprendi mais sobre kernels, drivers e atualização atômica lendo log de build do
que em qualquer aula. Não é bonito. É útil.

## Uma opinião

Distro não é wallpaper com nome. É decisão sobre o que quebra, para quem, e com
qual mensagem de erro. Quem só troca o tema e chama de distro está fazendo
tema, o que também é válido, mas é outro trabalho.

O trabalho invisível é o que eu quero continuar fazendo. Quando ele está bem
feito, ninguém nota. É exatamente o ponto.
