---
title: "ArtCraft: Adobe e Office reescritos em Rust"
date: "2026-12-16"
leitura: 6
tags: [linux, apps, rust, código aberto, design]
summary: "PhotoCraft, VectorCraft, FilmCraft e mais: a família ArtCraft reconstruiu do zero os apps criativos mais conhecidos do mercado. É alpha, é promissor e merece um teste com calma."
---

Existe uma pergunta que volta toda vez que alguém tenta usar Linux para
trabalho criativo: e se eu preciso abrir um PSD, editar um vídeo ou mexer numa
planilha? O GIMP e o LibreOffice resolvem boa parte, mas o layout e os fluxos
são outros. O **ArtCraft** apareceu em 2026 com uma proposta ousada: reescrever
essas ferramentas do zero, em Rust e código aberto.

## O que é a família ArtCraft

O projeto é liderado por Brandon Thomas e reúne aplicativos desktop para Linux,
macOS e Windows, todos em Rust. A lista cresceu rápido. Entre os principais:

- **PhotoCraft**: edição de imagem em camadas, inspirado no Photoshop.
- **VectorCraft**: ilustração vetorial, no lugar do Illustrator.
- **FilmCraft**: edição de vídeo não linear, no estilo Premiere.
- **LightCraft**: biblioteca de fotos e revelação de RAW, como Lightroom.
- **PdfCraft**: leitura e trabalho com PDF, na linha do Acrobat.
- E ainda versões para texto, planilha, apresentação, motion e layout.

O PhotoCraft foi o que explodiu primeiro: passou de 76 mil estrelas no GitHub
em poucas semanas. Segundo o projeto, ele é uma reimplementação limpa, com
camadas, máscaras, estilos de camada, objetos inteligentes, motor de pincéis e
suporte a abrir e salvar `.psd`. No Linux, a aceleração por GPU usa Vulkan.

## O que ele é e o que ainda não é

Aqui é preciso ser honesto: **tudo é alpha**. Os próprios autores marcam os
apps como em desenvolvimento. Nenhum deles substitui hoje o Photoshop ou o
Word para trabalho que não pode falhar. É aquele tipo de projeto que você
testa, aponta bugs e acompanha, sem jogar o fluxo antigo no lixo na primeira
semana.

O outro detalhe que gerou discussão é que os apps foram escritos com ajuda de
agentes de IA. Isso levanta perguntas legítimas sobre qualidade e manutenção.
A resposta prática é a de sempre: não acredite no anúncio, abra o app, tente
fazer o seu trabalho de verdade e veja o que acontece.

## Por que isso importa para o Linux

Mesmo em alpha, o ArtCraft é importante por dois motivos.

Primeiro, porque é nativo em Linux e usa tecnologia moderna de verdade:
Rust, Vulkan e empacotamento cruzado. Não é um wrapper de Electron de 300 MB.

Segundo, porque mostra que o caminho de "alternativa aberta" não precisa ser
só reimplementar o que já existe em GTK devagar. Dá para atacar direto o
problema de compatibilidade de formato e de atalhos, que é o que segura as
pessoas no software pago.

Enquanto isso não amadurece, o
[PhotoGIMP](/posts/photogimp-gimp-com-cara-de-photoshop) continua sendo o jeito
mais seguro de usar GIMP com a cabeça de Photoshop. Mas eu vou continuar de
olho no ArtCraft: se a qualidade acompanhar o ritmo das releases, ele pode
mudar o jogo no escritório criativo do Linux.
