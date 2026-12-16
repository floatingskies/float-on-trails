---
title: "Drivers no Linux: um guia prático e tranquilo"
date: "2026-12-11"
leitura: 7
tags: [linux, drivers, guia, nvidia, wi-fi]
summary: "Placa de vídeo, Wi-Fi, impressora e Bluetooth: o roteiro que eu uso para descobrir qual é o hardware, qual driver está carregado e o que fazer quando nada funciona."
---

Se tem uma coisa que assusta quem está começando no Linux é a palavra
"driver". A boa notícia é que, na maioria das vezes, o driver já está no
kernel e funciona sozinho. A má notícia é que, quando não funciona, isso dá
trabalho. Este é o roteiro que eu sigo para resolver.

## 1. Descubra qual é o hardware

O primeiro passo é descobrir o que está dentro da máquina. O
`inxi` é o canivete suíço:

```bash
inxi -Fz
```

Para ver só vídeo, rede e som:

```bash
inxi -G
inxi -N
inxi -A
```

E para o dispositivo específico:

```bash
lspci -nn | grep -i vga
lspci -k
```

O `lspci -k` mostra o dispositivo, o driver em uso e o módulo do kernel
(`Kernel driver in use`). É a primeira informação que você vai querer em
qualquer fórum.

## 2. Veja qual driver está carregado

```bash
lsmod | grep -i nvidia
lsmod | grep -i wifi
dmesg | grep -i firmware
```

Se aparece `firmware` faltando no `dmesg`, quase sempre é um pacote de
firmware do fabricante que não veio instalado. No Debian e no Ubuntu, procure
por `firmware-iwlwifi`, `firmware-realtek` ou `firmware-misc-nonfree`.

## 3. Placa de vídeo

**NVIDIA** costuma dar mais trabalho, porque o driver proprietário precisa bater com
a versão do kernel.

```bash
ubuntu-drivers devices
sudo ubuntu-drivers autoinstall
```

No Linux Mint existe o **Gerenciador de Drivers**, uma interface gráfica para
a mesma coisa. Se você usa um sistema com atualização de kernel frequente,
instale o driver pelo repositório da distro em vez de baixar o `.run` do site
da NVIDIA. Assim o `dkms` recompila o módulo a cada kernel novo.

**AMD** e **Intel** usam drivers abertos no kernel (`amdgpu`, `i915`, `xe`).
Se a placa é recente e o desempenho está ruim, geralmente é kernel antigo,
não driver faltando.

## 4. Wi-Fi e Bluetooth

Veja se o adaptador aparece e se há bloqueio por hardware:

```bash
rfkill list
nmcli device status
```

`Soft blocked: yes` resolve com `rfkill unblock wifi`. Se o adaptador nem
aparece, o problema é firmware ou módulo. Placas Broadcom são um caso à parte:
muitas precisam do driver `broadcom-wl` ou `firmware-b43-installer`.

## 5. Impressoras

O caminho mais tranquilo hoje é o CUPS com o driver sem fio do próprio
fabricante:

```bash
sudo apt install cups cups-client printer-driver-all
```

Acesse `http://localhost:631` e adicione a impressora. Se a impressora fala
driverless/IPP, o CUPS encontra sozinho na rede. Para multifuncionais, instale
o pacote do fabricante (HPLIP para HP).

## 6. Quando nada resolve

1. Leia o `dmesg` de novo depois de conectar o aparelho.
2. Atualize o sistema e reinicie com o kernel mais novo.
3. Confira se o **Secure Boot** está bloqueando o módulo (comum com NVIDIA).
4. Teste em um live USB de outra distro para ver se o hardware funciona.
5. Procure o ID do dispositivo (`lspci -nn`) em bugs e fóruns.

## Uma dica que ajuda muito

Vale anotar o que você mudou. Driver é a parte do sistema que mais quebra na
atualização, e saber voltar é metade do trabalho. Se você usa um sistema
imutável, como o meu Floatblue, o rollback é ainda mais simples.

Se ficou dúvida em algum passo, me chama no GitHub. Se o seu Wi-Fi for
Broadcom, tenho um guia só sobre isso: [Wi-Fi Broadcom no Linux](/posts/broadcom-wifi-no-linux).
E para Macs antigos, tem o [guia de Macs antigos no Linux](/posts/macs-antigos-no-linux).
Se você quiser entender o Ubuntu 26.04, que tem suporte novo para CUDA e ROCm,
eu já escrevi sobre ele aqui no blog.
