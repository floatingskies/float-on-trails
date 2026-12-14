---
title: "Novos projetos e o que eu estive fazendo"
date: "2026-12-14"
leitura: 6
tags: [pessoal, projetos, lua, linux]
summary: "Um shell para Niri, um terceiro framework em Lua, o Float Suite mais firme e o Mangoamp maior. Um retrato do que mudou desde o último balanço."
---

Desde o último post de balanço eu não parei. Terminei coisas que estavam pela
metade, comecei duas novas e passei muito tempo arrumando o que já existia. Em
vez de esperar o fim do mês, vou contar agora.

## Amriel shell

O [Amriel shell](https://github.com/floatingskies/amriel-shell) é o projeto
novo que mais mudou a minha rotina. São dotfiles para um desktop Niri com
Noctalia, montados a partir de três referências que eu gosto: um escuro em
malva, um claro em lavanda e um layout de barra do Niri.

O que eu mais gostei de fazer foi o plugin em Luau. Ele desenha o menu, o
painel de configurações e a lista de atalhos dentro do próprio Noctalia, sem
um app GTK extra. Tem troca de tema claro e escuro, paleta, altura da barra,
dock em quatro posições, presets de desfoque e de cantos, luz noturna e layout
de teclado BR-ABNT2 com `us` como segundo.

O detalhe que eu mais usei: o painel de atalhos lê o `niri/config.kdl` e
traduz cada bind para palavras comuns. Quando eu esqueço o que uma tecla faz,
não preciso abrir o arquivo.

## Lua on Moonstone

O [Trails & Rush](https://github.com/floatingskies/trails-and-rush) ganhou um
terceiro integrante: o
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone). A ideia
continua a mesma dos outros dois: um site é uma pasta com convenções, não uma
pilha de configuração. O mesmo desenho existe agora em Rust, Python e Lua.

O Moonstone é um script Lua com Lua 5.4 e nenhuma dependência de pacote. Ele lê
`config/routes.toml`, controllers e models, entende front matter e Markdown,
rende templates no estilo Jinja com herança e blocos, resolve `base_url`,
gera `404.html`, sitemap, `robots.txt` e feed Atom, e tem os mesmos comandos
`init`, `generate`, `serve` e `build`.

Eu escrevi o motor de templates, o leitor de TOML e o renderizador de Markdown
dentro do próprio repositório porque a graça aqui é não depender de nada além
do Lua. O teste cobre links com e sem subcaminho, um build completo, rascunhos,
paginação, tags e os dois geradores.

## Os repositórios separados

Agora cada framework tem o seu repositório no GitHub:

- [rust-on-rush](https://github.com/floatingskies/rust-on-rush)
- [python-on-trails](https://github.com/floatingskies/python-on-trails)
- [lua-on-moonstone](https://github.com/floatingskies/lua-on-moonstone)

O [trails-and-rush](https://github.com/floatingskies/trails-and-rush) continua
como o guarda-chuva com a documentação e o código dos três. Separar deixou cada
projeto mais fácil de instalar e de citar, e a documentação ganhou uma página
para o Lua.

## Float Suite

O [Float Suite](https://github.com/floatingskies/float-suite) chegou à versão
5.4.1 e eu passei uma peneira nele. O MangoLoops entrou de vez: é um estúdio de
batida com sequenciador, piano roll, playlist e mixer, que exporta WAV e guarda
o projeto no aparelho.

Além disso, os perfis de espaço de trabalho deixaram de ser só cor: o Paint, o
Inkling, o Thesis e o Notebase ganharam tokens compartilhados, registro de
comandos e atalhos remapeados. O diálogo de perfil lista cada tecla que muda.

Na revisão eu achei algumas coisas pequenas mas chatas: o texto dizia "três
ferramentas" em um lugar e "quatro" em outro, agora são cinco; o CSS do portal
tinha uma chave a mais; os cartões mostravam versões antigas; e o lockfile
estava preso na 5.3.3. Também corrigi o menu do HUD, que executava comandos
sem passar pelo registro, e adicionei fechamento do menu móvel com `Esc`.

## Mangoamp

O [Mangoamp](https://github.com/floatingskies/mangoamp) cresceu bastante desde
o primeiro post. Ele passou de 14 para 44 estações, com as trinta da SomaFM
entrando como rock, folk, metal e ambient. O histórico de faixas virou playlist
de verdade, com cursor, filtro, favoritos e a janela de *TRACK* explicando
artista, título e estação.

Tem sete temas, incluindo um que tira a paleta do papel de parede com k-means
em CIE Lab. E o volume e o pause falam com o `mpv` por socket, então mudar o
volume não reinicia o stream.

## O que vem agora

O plano curto é terminar de traduzir os textos novos do guia, publicar o
Amriel com prints das três referências e responder os issues abertos do Float
Suite. O plano longo é o mesmo de sempre: continuar construindo ferramentas que
não pedem conta e que duram mais do que o servidor que as criou.

Se quiser acompanhar, os repositórios estão todos no
[GitHub](https://github.com/floatingskies).
