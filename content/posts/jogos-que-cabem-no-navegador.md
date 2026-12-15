---
title: "Jogos que cabem no navegador"
date: "2026-11-29"
leitura: 5
tags: [jogos, javascript, web]
summary: "Rubydung, Surfn, Float Sandbox: por que eu ainda faço jogo em HTML, CSS e JavaScript quando engine moderna é grátis."
---

Meu primeiro contato com programação foi fazendo jogo. Depois virou trabalho,
depois virou projeto de fim de semana — e continua sendo o que eu mais gosto de
construir. A diferença é o alvo: hoje eu faço jogo que abre no navegador.

## Por que o navegador

Porque a barreira é zero. Não tem instalador, não tem launcher, não tem "sua
placa de vídeo não é suportada". Você manda um link e a pessoa joga. Em máquina
velha, em celular, no computador da escola.

E porque o navegador é uma plataforma honesta: se o jogo roda a 60 quadros num
hardware modesto, ele está bem feito.

## O que eu já publiquei

**Rubydung** é uma recriação do protótipo do Notch em HTML, CSS e JavaScript:
caixa de areia de blocos, com câmera, geração e construção. Foi exercício de
matriz de voxel e de otimização de desenho.

**Surfn** é um jogo de surf com Buizels, feito para o público brasileiro. Tem
escala, tom e piada local. É o tipo de coisa que não existiria num catálogo
global.

**Float Sandbox** é a minha versão de Garry's Mod no navegador: objetos, física
simples e liberdade para montar coisa sem objetivo. A graça é a ausência de meta.

**Oceanidatic** veio antes do Surfn e usa o mesmo motor, o Paperwing: um jogo de
ilhas no estilo skyblock.

**Riptide** é uma batalha naval com cara de 2007: interface densa, tabelas,
fonte pequena, a estética de jogo em Flash que marcou a época.

E tem os experimentos sem nome: um RPG, um jogo de terror inspirado em FNAF, um
"um pouco de tudo" chamado Dreamers of Hope. Nem todo projeto precisa amadurecer.

## O que eu aprendo com isso

**Restrição é design.** Sem engine, você decide o que existe. Isso força a pensar
no núcleo: movimento, colisão, estado, desenho. Muita engine esconde esses
conceitos até eles virarem bug.

**Game feel é ajuste, não código.** Velocidade, aceleração, atrito, tempo de
animação. Nenhum framework resolve; você joga e muda o número.

**Tamanho importa.** Um jogo que carrega em dois segundos é um jogo que as pessoas
jogam. Asset pesado é decisão de design, não detalhe técnico.

**Publicar é parte do projeto.** Ter o link funcionando muda a relação com o
código. Deixa de ser rascunho.

## O que eu não faço

Não prometo engine, editor nem multijogador. O que existe é uma pasta de arquivos
estáticos que abre no navegador. Se o projeto crescer, cresce; se não, fica como
está — jogável.

Isso é suficiente. Sempre foi.
