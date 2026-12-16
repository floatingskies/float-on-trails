---
title: "Wi-Fi Broadcom no Linux: um guia tranquilo para resolver"
date: "2026-12-16"
leitura: 7
tags: [linux, drivers, wi-fi, broadcom, guia]
summary: "Placas Broadcom aparecem em muitos notebooks antigos e em Macs. Este guia mostra como descobrir o modelo, escolher entre b43, brcmfmac e wl, e o que fazer quando o Wi-Fi não aparece."
---

Se o Wi-Fi do seu notebook sumiu depois de instalar Linux, existe uma boa chance
de a placa ser Broadcom. Ela é comum em notebooks mais antigos da Dell, HP,
Lenovo e Acer, além dos Macs. A boa notícia é que quase sempre tem solução. Este
guia vai com calma, um passo por vez.

## Primeiro, veja qual é a placa

Abra o terminal e rode:

```bash
lspci -nn | grep -i network
lspci -k | grep -A 3 -i network
```

O código `14e4` é da Broadcom. O `lspci -k` mostra também qual módulo está em
uso. Se aparecer `Kernel driver in use: b43` ou `brcmfmac`, o driver já está
carregado. Se não aparecer nada, o sistema ainda não encontrou o driver certo.

Também vale olhar as mensagens do sistema:

```bash
dmesg | grep -i brcm
rfkill list
```

Se o `rfkill` mostrar `Soft blocked: yes`, basta rodar `rfkill unblock wifi`.

## Os três caminhos mais comuns

### 1. b43

É o driver aberto mais usado em placas antigas, como as séries BCM4311,
BCM4312, BCM4318 e BCM4321. Ele precisa de firmware. No Ubuntu e no Linux Mint:

```bash
sudo apt install firmware-b43-installer
```

No Debian, o pacote se chama `firmware-b43-installer` ou `firmware-b43legacy-installer`
para modelos bem antigos. Durante a instalação, o pacote extrai o firmware de um
arquivo da própria Broadcom. Por isso ele pede internet. Se o Wi-Fi é justamente
o que está fora do ar, conecte um cabo de rede ou use o celular por USB para
compartilhar a conexão.

### 2. brcmfmac

É o driver que já vem no kernel para placas mais novas, como as séries BCM4331
em diante e muitas placas de Mac. Normalmente funciona sozinho. Se não
funcionar, verifique se o pacote `linux-firmware` está atualizado e confira se
o Secure Boot não está bloqueando o módulo.

### 3. wl (driver STA da Broadcom)

O driver `wl` é proprietário e resolve alguns modelos que o b43 não cobre, como
a BCM4313, a BCM4727 e outras placas híbridas. No Ubuntu e derivados:

```bash
sudo apt install bcmwl-kernel-source
```

No Linux Mint, o caminho mais fácil é abrir o **Gerenciador de Drivers**, que já
aparece no menu do sistema. Ele mostra as opções disponíveis e instala o driver
com um clique.

O ponto de atenção é que o `wl` precisa ser recompilado a cada atualização do
kernel. O sistema faz isso sozinho pelo `dkms`, mas em kernels muito novos
(como o Linux 7.0 do Ubuntu 26.04) pode ser que a versão do pacote ainda não
tenha sido atualizada. Se o Wi-Fi parar depois de uma atualização, tente o `b43`
ou aguarde o pacote novo.

## E se a placa for híbrida?

Algumas placas Broadcom aparecem como dois dispositivos. O Wi-Fi usa um driver e
o Bluetooth usa outro. Rode `lsusb` e `lspci -nn` para ver os dois. O Bluetooth
costuma ser resolvido com o mesmo pacote de firmware, então instale o firmware
antes de procurar outro problema.

## Checklist para quando nada funciona

1. Confira se o adaptador aparece no `lspci` ou no `lsusb`.
2. Desative o Secure Boot na BIOS, se estiver ligado.
3. Veja o `dmesg` logo depois de ligar o computador, com atenção às linhas de
   firmware.
4. Teste em um live USB de outra distro. Se funcionar lá, copie o driver ou o
   módulo que ela usa.
5. Anote o código completo da placa, como `BCM43142`, e procure no fórum do Linux
   Mint ou no fórum do Ubuntu. Alguém já resolveu o mesmo modelo.

## Uma nota para quem tem Mac

Macs antigos costumam usar Broadcom com o driver `b43` no Linux. Vale ler
também o guia sobre [Macs antigos no Linux](/posts/macs-antigos-no-linux), que
junta Wi-Fi, teclado, ventoinha e outros ajustes em um só lugar.

## Para fechar

Broadcom dá trabalho, mas não é um bicho de sete cabeças. Na maioria das vezes,
é só firmware faltando ou o driver errado. Faça uma mudança por vez, reinicie e
teste. Se continuar sem sinal, deixe o modelo da placa e a distro nos
comentários do GitHub para eu tentar ajudar.
