---
title: "Mangoamp: rádio madura no terminal"
date: "2026-12-11"
leitura: 5
tags: [go, terminal, música, ferramentas]
summary: "Um tocador de rádio em Go que fica aberto o dia inteiro. Sobre interfaces de texto, estações ao vivo e o prazer de um programa que faz uma coisa."
---

O Mangoamp nasceu de uma irritação pequena: eu queria ouvir rádio enquanto
escrevia, sem abrir o navegador, sem login e sem uma janela que come memória
para tocar um stream de 128 kbps.

A primeira versão tinha duas telas e um bug: o áudio continuava quando eu
fechava o programa. A versão atual tem 14 estações ao vivo, uma tela de
**ON AIR**, um espectro que dança e um letreiro com a faixa atual.

## O que ele faz

- Lista de estações com gênero: lofi, ambient, synthwave, chiptune, Amiga,
  NCS, house, dubstep, drum and bass, trap, phonk, pop.
- Áudio entregue ao `mpv` ou ao `ffplay`. O Mangoamp não carrega decoder.
- Título da faixa lido por uma segunda conexão, então o letreiro continua
  andando mesmo com o áudio pausado.
- Teclas para procurar, ajustar volume, mutar e sintonizar.
- Layout que se adapta: lado a lado em terminal largo, faixa no topo em
  terminal médio, lista compacta em terminal estreito.

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## Por que Go, e por que terminal

Eu queria um binário único, que abre em milissegundos e não pede runtime. Go
resolve isso. Para a interface usei Bubble Tea e Lip Gloss, que são a maneira
menos dolorosa de fazer TUI hoje.

Terminal não é nostalgia. É a interface que já está aberta quando eu estou
trabalhando. Não rouba foco, não tem notificação, não atualiza sozinha no meio
de uma frase. O Mangoamp é uma janela de texto que faz barulho bonito. É
exatamente o que eu queria.

## O que eu aprendi

**Streaming é frágil.** Metade do trabalho foi tratar conexão que cai, stream
que muda de bitrate e estação que responde com erro. Tocar rádio é fácil.
Continuar tocando é o serviço.

**Uma coisa bem feita basta.** Tentei colocar lista de favoritos, histórico e
download. Nada disso combinava com "sempre ligado". Cortei tudo. O programa
ficou menor e melhor.

**O estado da interface não pode depender do áudio.** Separar o processo de
áudio da interface foi a decisão que salvou o projeto. O `mpv` pode reiniciar
sem derrubar a tela.

## O que vem depois

- Salvar volume e última estação.
- Uma lista de estações que a pessoa monta em um arquivo de texto.
- Empacotamento para Arch, Debian e Nix. Hoje é `go build` e fé.

Se você usar terminal e gostar de rádio, o repositório é
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp). Abra um
issue se alguma estação não tocar aí na sua região.
