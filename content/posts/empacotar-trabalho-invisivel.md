---
title: "Empacotar é o trabalho que ninguém vê"
date: "2026-11-30"
leitura: 6
tags: [linux, debian, empacotamento, distribuição]
summary: "Arcana Linux, Floatfin e dotfiles: a parte do projeto que não aparece em print, mas decide se ele instala na máquina de outra pessoa."
---

Existe uma etapa do projeto de software que ninguém comenta: fazer aquilo
instalar. É a etapa que separa "olha o que eu fiz" de "olha o que você pode
usar".

Eu passei boa parte do ano nela.

## Arcana Linux

O Arcana é um desktop para PC de 64 bits antigo: Debian sid com os pacotes do
PikaOS reconstruídos para `x86-64-v2`.

Esse detalhe é o projeto inteiro. O PikaOS compila para `x86-64-v3`, que exige
AVX2, FMA e BMI. Um Intel Sandy Bridge não tem isso. O programa começa e morre
com `SIGILL`, que é o erro mais confuso que existe para quem só queria abrir o
navegador.

Então o Arcana reconstrói cada pacote para v2, checa a CPU antes de instalar e
para antes de tocar no disco. Usa Calamares, GRUB em UEFI e em BIOS, e tem
identidade própria: nome, logo, cor, wallpaper. O pacote do PikaOS continua
lá, com a licença dele.

Depois do primeiro login, o `arcana-welcome` atualiza, instala software,
configura Flathub e mostra a ajuda. Uma vez. Só isso.

E antes de cada push:

```bash
v2/ci/preflight.sh
```

O script confere marca, receita, wallpaper e mais um monte de coisa que eu
esqueço. Script de verificação não é burocracia. É memória.

## Floatfin

O Floatfin é a outra ponta: imagem atômica do Fedora, edições Budgie e MacBook,
marca da raposa e um CLI chamado `float`. A ideia é a mesma do Arcana, com
outra base: sistema que não quebra quando atualiza, com identidade que não é
só um tema trocado.

Imagem atômica muda a lógica. Você não conserta o sistema no lugar; você gera
outra imagem. Isso é ótimo para máquina de outra pessoa e chato para quem
desenvolve. Aceitei o acordo.

## Dotfiles e NixOS

Também mantive configuração de desktop em Nix: `kde-nix`, `swayhome-nix` e o
`omadeb-dotfiles`, que instala um desktop Tokyo Night em Debian GNOME sem
`sudo`.

Nix resolve reprodutibilidade e cobra em curva de aprendizado. Escrever a
configuração do zero é fácil. Explicar por que funciona é o trabalho.

## O que empacotar ensina

- **Usuário não lê log.** Se a instalação falha, a mensagem tem que dizer o que
  fazer, não onde está a linha.
- **Dependência é contrato.** Atualizar uma biblioteca pode quebrar a máquina
  de outra pessoa que você nunca vai ver.
- **Testar em hardware velho é obrigatório.** Emulador não dá `SIGILL` de
  verdade.
- **Documentação é parte do pacote.** Sem página de instalação, o projeto não
  existe para quem chegou agora.

Eu aprendi mais sobre glibc, ABI e CPU lendo log de build do que em qualquer
aula. Não é bonito. É útil.

## Uma opinião

Distro não é wallpaper com nome. É decisão sobre o que quebra, para quem, e
com qual mensagem de erro. Quem só troca o tema e chama de distro está fazendo
tema — o que também é válido, mas é outro trabalho.

O trabalho invisível é o que eu quero continuar fazendo. Quando ele está bem
feito, ninguém nota. É exatamente o ponto.

Repositórios:
[Arcana](https://github.com/floatingskies/arcana-linux),
[Floatfin](https://github.com/floatingskies/floatfin),
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles).
