---
title: "O que eu ando fazendo: dezembro de 2026"
date: "2026-12-13"
leitura: 6
tags: [pessoal, projetos, balanço]
summary: "Frameworks, temas, rádio no terminal e ferramentas sem conta. Um retrato de como eu trabalho quando ninguém pede nada."
---

Uma pessoa me perguntou esta semana o que eu faço o dia inteiro. A resposta
curta é "coisas de computador". A resposta longa é este post.

Eu construo em série. Não é pressa, é como eu penso: uma ideia puxa a outra, e
cada projeto pequeno resolve um pedaço do próximo. Dezembro foi um mês de
fechamento: terminei coisa que estava aberta há meses e comecei menos do que eu
queria.

## Os dois frameworks

O [Trails & Rush](https://github.com/floatingskies/trails-and-rush) é o projeto
que mais tomou tempo. A ideia é simples e teimosa: um site é uma pasta com
convenções, não uma pilha de configuração. O mesmo desenho existe duas vezes,
em Python e em Rust, porque eu queria provar que a ideia não dependia da
linguagem.

Neste mês o guia ganhou seis idiomas, sitemap, `robots.txt` e rascunhos. Também
mudei o servidor de desenvolvimento: ele agora manda cabeçalhos de segurança e
não tenta parecer um servidor de produção. Detalhe pequeno, mas é o tipo de
detalhe que separa "funciona na minha máquina" de "eu confio nisso".

A parte que ninguém vê: eu escrevo a documentação antes de considerar o
trabalho pronto. Se eu não consigo explicar uma decisão em três parágrafos, a
decisão ainda está errada.

## Os temas

Publiquei uma família de temas para o Omarchy. Aqua Ink, Jellypine Night,
MangoPi, Quatre, Breath of the Wild, Tokyo Night++, Adventure Time, Omakase.
Cada um nasce de uma paleta e de uma regra: uma cor de destaque, contraste
suficiente, e tudo gerado a partir de um `colors.toml`.

Tema é design, mas também é distribuição. Um tema bonito que só existe em
print morre em uma semana. Por isso cada repositório tem comando de instalação,
preview e atualização.

## O rádio

O [Mangoamp](https://github.com/floatingskies/mangoamp) é o projeto mais novo:
um tocador de rádio para o terminal, em Go, com 14 estações ao vivo. Fica
aberto o dia inteiro enquanto eu escrevo. Tem uma tela de "ON AIR", um
espectro que dança e um letreiro com a faixa atual.

Eu fiz porque queria música sem abrir navegador, sem login e sem um app
eletrônico de 300 MB para tocar stream de 128 kbps.

## As ferramentas

O [Float Suite](https://arikcnovais.github.io/float-suite/) cresceu além do que
eu planejava. Virou uma caixa de ferramentas web para gente criativa e
acadêmica: texto, imagem, anotação, contas. Sem conta, sem nuvem, sem
rastreador. O que você digita fica no navegador.

E o [Arcana Linux](https://floatingskies.github.io/arcana-linux/) segue firme:
pacotes do PikaOS reconstruídos para `x86-64-v2`, para máquina velha não morrer
com `SIGILL`. Esse é o projeto que mais me ensinou sobre a parte chata e
necessária: empacotar.

## O que ficou de fora

Lista honesta do que eu não fiz:

- Não escrevi o post sobre paginação que eu prometi para mim mesmo.
- Não terminei o editor de mapas do Surfn.
- Não arrumei o script de backup que quebrou em outubro.
- Não respondi todos os issues do Float Suite. Vou responder.

Eu estou cursando o ensino médio integrado com T.I. no IFRO, presencial, e já
estou me formando: passei direto. Depois quero continuar em ADS, Análise e
Desenvolvimento de Sistemas. A rotina de aula presencial encurta meu tempo para
ler issue e testar build de madrugada, e eu sei que esse tempo é temporário. Por
isso eu documento: o próximo eu, sem tempo, vai precisar.

## O fio que liga tudo

Olhando a lista, o padrão é claro: eu construo ferramentas que não pedem
permissão. Sem conta, sem assinatura, sem telemetria, sem servidor no meio. O
software roda na máquina da pessoa e o dado fica lá.

Isso não é uma cruzada contra empresa. É uma escolha de custo. Cada login é uma
porta que pode fechar. Cada servidor é uma conta que pode acabar. Uma pasta de
arquivos estáticos e um binário pequeno duram mais do que o modelo de negócio
que os criou.

Se você quiser acompanhar, os repositórios estão todos no
[GitHub](https://github.com/floatingskies). O próximo post deve ser sobre o
Mangoamp; ele merece um texto só dele.
