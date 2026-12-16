---
title: "Ubuntu 26.04 LTS Resolute Raccoon: o que muda de verdade"
date: "2026-12-15"
leitura: 7
tags: [linux, ubuntu, lançamento, lts]
summary: "Lançado em 23 de abril de 2026, o Resolute Raccoon é o décimo primeiro LTS do Ubuntu. Kernel 7.0, GNOME 50, Wayland sem volta e Rust no lugar do sudo e dos coreutils."
---

O **Ubuntu 26.04 LTS**, codinome **Resolute Raccoon**, saiu em 23 de abril de
2026 e já chega ao fim do ano com o primeiro ponto, o 26.04.1, publicado em
agosto. É o décimo primeiro LTS do Ubuntu e o que eu considero a release mais
"de transição" desde o 20.04, só que desta vez a transição é para um sistema
mais seguro e mais moderno de verdade.

## O essencial

- **Kernel Linux 7.0** de fábrica, tanto no stack GA quanto no HWE.
- **GNOME 50** com Wayland como única sessão de trabalho.
- **Rust como base**: sudo e os coreutils principais foram trocados pelas
  versões em Rust.
- **Criptografia de disco com TPM** como opção de instalação.
- **Suporte LTS até abril de 2031**, com extensão de até 15 anos via Ubuntu Pro.

## Desktop

O GNOME 50 deixa o desktop mais fluido: animações mais rápidas, escala
fracionada e taxa de atualização variável (VRR) fora do experimental, além de
suporte melhor a toque e gestos. Wayland deixou de ser escolha; X.org ficou
para trás de vez.

Os apps padrão também mudaram de nome e de cara. Entraram o **Papers** (leitor
de documentos), o **Loupe** (visualizador de imagens), o **Ptyxis**
(terminal) e o **Resources** (monitor do sistema). O GIMP deu um salto grande:
saiu do 2.10 e chegou ao **3.2**, e é aí que o
[PhotoGIMP](/posts/photogimp-gimp-com-cara-de-photoshop) brilha.

Outras atualizações que valem citar:

- Firefox 150
- LibreOffice 25.8
- Thunderbird 140 "Eclipse"
- NVIDIA CUDA e AMD ROCm nativos nos repositórios do Ubuntu, algo ótimo para
  quem usa a máquina para IA ou render.

## Para quem usa placa NVIDIA

Essa é a parte que mais me interessa como quem mexe com driver todo dia. O
26.04 trata os drivers proprietários da NVIDIA como cidadãos de primeira
classe no Wayland: suporte aos drivers de produção mais recentes, escala por
monitor e VRR. Ainda vale conferir qual driver está instalado com
`ubuntu-drivers devices` antes de atualizar, porque o salto do kernel 6.8 para
o 7.0 exige um módulo compatível.

## Vale atualizar?

Para máquinas de trabalho e servidores que já rodam 24.04: sim, com o
planejamento normal. O caminho de upgrade abriu em setembro de 2026 e até
dezembro já está bem rodado. O 26.04.2 está marcado para fevereiro de 2027,
então quem quer o máximo de maturidade pode esperar mais alguns meses.

Para quem usa o Linux Mint, o 26.04 é a base do Mint 27: tudo o que eu contei
aqui aparece embrulhado no Cinnamon e nos temas que eu publiquei.

## O que eu penso

O Resolute Raccoon não é a release mais barulhenta do Ubuntu, e isso é bom.
Ele troca o alicerce (kernel, Wayland, Rust, TPM) com o cuidado de um LTS.
Se você tem uma máquina de 2020 para cá, é uma das melhores horas de pular
para o Ubuntu. Se a máquina é mais antiga, confira o driver de vídeo e teste
pelo live USB antes; depois me conta o que quebrou.
