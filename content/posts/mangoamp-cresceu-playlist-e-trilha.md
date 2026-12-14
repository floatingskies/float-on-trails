---
title: "Mangoamp cresceu: playlist, janela de faixa e volume ao vivo"
date: "2026-12-14"
leitura: 6
tags: [go, terminal, música, ferramentas]
summary: "A primeira versão tocava rádio. A nova lembra o que tocou, deixa achar a música de novo e mexe no volume sem reiniciar o stream."
---

O [Mangoamp](https://github.com/floatingskies/mangoamp) nasceu há duas semanas
como um tocador de rádio pequeno para o terminal. Escrevi um post quando ele só
tocava, parava e mostrava a faixa.

Desde então ele mudou bastante. Este post é sobre o que mudou e por quê.

## Volume e pausa sem reiniciar o stream

O primeiro problema era o mais irritante: cada tecla de volume matava o `mpv` e
começava outra vez. O stream voltava com atraso, e no meio de um solo.

Agora o volume e a pausa vão por um soquete de controle do `mpv`, então o áudio
continua o mesmo. Mudo, aumento, pauso e volto sem cortar a música.

Isso só vale com o `mpv`. Com `ffplay` ou `mplayer`, o volume ainda é uma
aproximação. O programa diz qual tocador está usando.

## Playlist, à la Winamp

Rádio ao vivo não pula faixa. Não tem como pedir a próxima música para uma
estação que já está no ar.

O que dá para fazer é lembrar. O Mangoamp anota o título que a estação anuncia, e
a playlist enche enquanto você ouve. Cada linha tem a hora e a estação.

- `tab` leva as teclas para a lista de canais ou para a playlist.
- `j` e `k` andam na janela com foco.
- `x` aumenta ou diminui a playlist.
- `f` marca um canal (✦) ou uma música (★).
- `1` a `9` sintonizam um canal de uma vez.

A ideia é simples: se tocou uma música boa, você consegue achar o nome depois.

## A janela TRACK

Ao lado da playlist agora tem uma janela pequena com a música em foco: artista,
título, a estação que tocou e a hora em que começou.

O título anunciado é cortado no primeiro travessão, então "Philanthrope — Bloom"
vira artista e título separados. Cada linha da playlist guarda a estação dela, e
a janela continua certa depois de trocar de canal.

Em terminal estreito a janela sai de cena e a linha de status guarda os detalhes.
Em janela baixa, ela mantém artista e estação, porque o título já está na linha
da playlist.

## Estações próprias

O Mangoamp traz 14 estações. Agora você pode adicionar as suas em
`$XDG_CONFIG_HOME/mangoamp/stations.json`.

Uma estação com o mesmo `slug` de uma estação embutida substitui a embutida. As
outras são adicionadas ao fim. Só `name` e um `stream` http(s) são obrigatórios.

Se o arquivo tiver um erro, o Mangoamp mostra um aviso e continua com a lista
embutida. Configuração quebrada não derruba o programa.

## `--doctor` e o instalador

Antes, quando não tocava, você não sabia se era o `mpv`, o stream ou o terminal.

`mangoamp --doctor` mostra o que o programa encontrou: tocador, configuração e
estações. O instalador também passou a dizer o comando de pacote de cada
distribuição. Arch, Debian, Fedora, openSUSE, Alpine, Void e macOS.

## Uma interface que respira

A interface mudou junto. O nome do programa ganhou um degradê, o volume virou
barra, e o espectro agora é espelhado, suavizado entre quadros e tem uma onda de
espera quando nada toca.

O selo LIVE respira. O relógio desacelera quando o áudio está parado, então um
Mangoamp ocioso quase não gasta CPU.

O layout também se adapta: lado a lado em terminal largo, faixa no topo em
terminal médio e lista compacta quando o espaço é curto.

## O que eu aprendi

**Estado da tela não pode depender do áudio.** Separar o processo de áudio da
interface foi o que deixou a playlist existir sem travar a tela quando o `mpv`
cai.

**Menos é mais, até a playlist chegar.** Já cortei favoritos, histórico e
download. A playlist ficou porque resolve um problema real da rádio ao vivo.

**Ferramenta pequena precisa ser honesta sobre o limite.** O Mangoamp não pula
faixa. Ele lembra. Isso está na tela, não só no README.

## Instalar

```sh
curl -fsSL https://raw.githubusercontent.com/floatingskies/mangoamp/main/install.sh | sh
mangoamp --doctor
```

O binário é estático e o instalador verifica o checksum. Precisa de um tocador:
`mpv`, `ffplay` ou `mplayer`.

O código está em
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp).
