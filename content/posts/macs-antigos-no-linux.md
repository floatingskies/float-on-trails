---
title: "Macs antigos no Linux: como dar vida nova a um MacBook ou iMac"
date: "2026-12-16"
leitura: 8
tags: [linux, mac, drivers, hardware, guia]
summary: "MacBook, iMac e Mac mini antigos ainda têm muito o que oferecer. Veja como escolher a distro, iniciar pelo pendrive, lidar com Wi-Fi Broadcom, ventoinhas, teclado e som sem dor de cabeça."
---

Muita gente guarda um Mac antigo na gaveta porque o macOS deixou de receber
atualizações. A parte boa é que o hardware costuma ser excelente, e o Linux roda
muito bem nele. Com calma e alguns ajustes, dá para ter um computador útil de
novo.

Este guia foca nos Macs Intel, mais ou menos de 2006 a 2015. Para os Macs com
processador PowerPC, o caminho é outro e menos comum hoje.

## Antes de começar

- Faça backup do que está no Mac.
- Anote o modelo no menu da maçã, em "Sobre este Mac".
- Tenha um pendrive de 8 GB ou mais.
- Prefira distros leves: Linux Mint Xfce ou Cinnamon, Ubuntu, Debian ou Fedora
  costumam funcionar bem.

## Escolha da distro e do ISO

Macs de 2008 em diante usam EFI de 64 bits e aceitam as distros atuais sem
problema. Já os modelos de 2006 e 2007, com Core Duo ou os primeiros Core 2
Duo, têm EFI de 32 bits. Nesses casos, o pendrive pode não aparecer no menu de
boot. As opções são usar uma distro que ainda ofereça suporte a 32 bits ou
instalar um carregador de boot extra.

Para os Macs de 2008 a 2015, o Linux Mint ou o Ubuntu em 64 bits são uma escolha
segura. Se o modelo tem 4 GB de RAM ou menos, o Linux Mint Xfce deixa o sistema
mais leve.

## Como iniciar pelo pendrive

1. Crie o pendrive com o programa de sua preferência, como o Balena Etcher.
2. Desligue o Mac e ligue segurando a tecla **Option** (ou Alt).
3. Escolha o ícone que representa o pendrive, geralmente chamado "EFI Boot".
4. Se o pendrive não aparecer, reinicie e tente de novo. Em alguns modelos é
   preciso usar um pendrive USB 2.0.

Se você quer manter o macOS junto, o **rEFInd** cria um menu bonito de escolha
na inicialização. Ele também ajuda a achar o sistema Linux em Macs mais
antigos. Instale o rEFInd pelo próprio macOS, ou pelo Linux com o pacote do
repositório.

## Wi-Fi e Bluetooth: o caso Broadcom

Essa é a parte que mais dá dúvida. A maioria dos Macs antigos usa placa
Broadcom. Em geral, o driver aberto `b43` funciona bem com o pacote de firmware.
No Ubuntu e no Linux Mint:

```bash
sudo apt install firmware-b43-installer
```

Alguns modelos mais novos podem pedir o pacote `bcmwl-kernel-source` ou o driver
`brcmfmac`, que já vem no kernel. Se o Wi-Fi não aparecer, leia o guia completo
sobre [Wi-Fi Broadcom no Linux](/posts/broadcom-wifi-no-linux). Lá tem o passo a
passo com `lspci`, `dmesg` e o checklist de problemas.

## Teclado, teclas de função e teclado retroiluminado

O teclado e o trackpad dos Macs costumam funcionar sem instalar nada, porque
usam módulos que já existem no kernel. As teclas de brilho, volume e mídia podem
precisar de um ajuste no gerenciador de energia da sua distro.

Para o teclado retroiluminado de alguns MacBooks, existe o pacote `mbp-nvidia-bl`
ou ajustes no módulo `apple_bl`. Nem todo modelo tem suporte completo. Vale
procurar o nome exato do seu Mac no fórum do Linux Mint.

## Ventoinhas e temperatura

Se o MacBook esquentar e a ventoinha ficar quieta demais, instale o `mbpfan`:

```bash
sudo apt install mbpfan
```

Ele lê os sensores e controla a ventoinha. Depois de instalar, reinicie e veja
se a temperatura se mantém estável com um uso normal.

## Som e microfone

O som normalmente funciona com o módulo `snd_hda_intel`. Em alguns modelos é
preciso informar o modelo da placa de som nas opções do kernel, usando
`snd_hda_intel.model=imac27` ou algo parecido. Se o som sair apenas pelos alto
falantes e não pelos fones, procure o modelo do seu Mac no fórum. Sempre tem
alguém com a mesma máquina.

## Câmera FaceTime HD

Alguns MacBooks e iMacs usam uma câmera Broadcom que precisa de um driver extra.
O projeto `facetimehd` no GitHub tem instruções para compilar o módulo. É um
passo mais técnico, então deixe para depois que o resto estiver funcionando.

## Placa de vídeo

Macs com placa Intel usam o driver `i915`, que funciona bem na maioria dos
casos. Macs com placas AMD ou NVIDIA mais antigas usam os drivers livres
`radeon`, `amdgpu` ou `nouveau`. Em iMacs, o brilho da tela pode precisar de
ajuste extra, mas o sistema já traz ferramentas para isso na maioria das
distros.

## Uma ordem sugerida

1. Inicie pelo pendrive e teste Wi-Fi, som e teclado no modo live.
2. Se o live funcionar bem, instale o sistema em dual boot ou apagando o macOS.
3. Instale os pacotes de firmware e Wi-Fi.
4. Ajuste ventoinha, brilho e câmera, um por vez.
5. Reinicie e teste depois de cada mudança.

## Vale a pena?

Sim. Um MacBook antigo com Linux Mint costuma ficar rápido, silencioso e ainda
ganha atualizações de segurança por vários anos. É uma forma gostosa de
aproveitar um hardware bonito que ainda funciona bem. Se você tiver dúvidas ou
quiser contar como foi no seu modelo, me chama no GitHub.
