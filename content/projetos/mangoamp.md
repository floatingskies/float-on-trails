---
title: "Mangoamp"
categoria: "Ferramenta"
stack: "Go"
status: "Ativo"
repo: "https://github.com/floatingskies/mangoamp"
ordem: "39"
summary: "Rádio de terminal, sempre ligada: 44 estações ao vivo, playlist, sete temas e um espectro que dança."
---

Tocador de rádio para o terminal, feito em Go com Bubble Tea e Lip Gloss. O áudio vai para o `mpv` ou o `ffplay`; o áudio não derruba a interface.

Tem 44 estações, playlist com histórico, janela TRACK, sete temas (um deles tira a paleta do papel de parede), busca, estações próprias em JSON e um layout que se adapta ao tamanho do terminal. O volume e a pausa falam com o `mpv` por socket, sem reiniciar o stream.
