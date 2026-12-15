---
title: "CachyOS, Niri e onde fica o limite da tolerância"
date: "2026-12-15"
leitura: 7
tags: [linux, sociedade, opiniao]
summary: "Troquei o Omarchy por CachyOS com Niri, o Amriel Shell virou a minha casa, e eu precisei decidir o que faço com o dinheiro e com as opiniões de quem escreve o software que eu uso."
---

Este texto é opinião. A primeira parte é sobre o meu setup novo. A segunda é
sobre o DHH, o Omarchy e uma pergunta que eu venho adiando: até onde se tolera
quem tem comentários infelizes.

## O setup novo

Saí do Omarchy e fui para o **CachyOS com Niri**. O CachyOS é Arch com
pacotes compilados para a máquina e um instalador que não me faz decorar
comandos. O Niri é um compositor de janelas em colunas que rolam na horizontal.
Não tem titlebar, não tem minimize, e eu passei a arrumar as janelas com uma
tecla em vez do mouse. Na tela pequena do meu notebook, isso mudou o dia.

O **Amriel Shell** veio junto, e ele não é o Noctalia padrão. Os arquivos do
Amriel trazem a própria configuração do Noctalia e o plugin `amriel/amriel`, que
desenha o menu, a prateleira de widgets, o painel de configurações e os widgets
da barra. O Noctalia fica só como base, para a barra, as notificações, a tela de
bloqueio e o papel de parede. Quem instala o Amriel não vê o layout de fábrica:
vê o meu.

O que eu mais gosto no conjunto: o `amriel-doctor` me diz o que está quebrado
antes de eu perder uma tarde, o painel de atalhos lê o `niri/config.kdl` e
traduz cada tecla, e o CachyOS atualiza sem drama. É um desktop que eu entendo
inteiro, arquivo por arquivo.

## O que me incomodava no Omarchy

O Omarchy é bonito e resolveu um problema real: muita gente conseguiu um
Hyprland que funciona sem editar vinte arquivos. Não tenho nada a dizer contra
o resultado visual.

Meus problemas eram outros. O primeiro é o Hyprland como base. A comunidade do
projeto já teve brigas feias, com gente sendo tratada mal em nome de "liberdade
de expressão", e eu não queria que o meu desktop dependesse desse clima. O Niri
me dá o que eu queria sem essa bagagem.

O segundo é o tom de "um jeito certo". O Omarchy não é só uma configuração; é
uma opinião sobre como todo mundo deveria usar o computador, embalada com
vídeos e uma certa certeza de que quem discorda está atrasado. Isso cansa.

E o terceiro é o dinheiro, que eu trato na seção própria, porque é ali que a
conversa fica séria.

## O DHH

O Omarchy tem um autor, e o autor tem um blog. Em janeiro de 2025 ele publicou
[Failed integration and the fall of multiculturalism](https://world.hey.com/dhh/failed-integration-and-the-fall-of-multiculturalism-77296314),
dizendo que a integração de imigrantes na Europa fracassou e que o
multiculturalismo caiu. Em julho de 2026 veio um texto pior, chamado
[Wolves, sheep, and gypsies](https://world.hey.com/dhh/wolves-sheep-and-gypsies-ba44af6a),
em que ele compara pessoas ciganas a uma população de lobos e escreve que, se
lobos passam do limite, a solução é atirar, e se ciganos ocupam espaço público,
a solução é deportar. O [The Verge](https://www.theverge.com/tech/988536/1password-dhh-linux-controversy)
resumiu o episódio e a confusão que veio depois.

Eu não vou fingir neutralidade nisso. Eu sou brasileiro, hétero e furry. Na
divisão dele entre lobos, ovelhas e ciganos, eu não estou no grupo das ovelhas.
Se eu entrasse naquela conversa pisando no mesmo chão que ele, com o mesmo
direito de falar, eu não sairia inteiro: o argumento que ele constrói me trata
como um problema a ser resolvido, não como uma pessoa a ser ouvida. Pode parecer
exagero de quem lê um blog. Para quem já foi tratado como "diversidade" em uma
planilha, não é.

E não é só o texto. Ele é o mesmo autor que comemorou mudanças políticas na
Dinamarca que tratam imigrantes como suspeitos por origem. Uma pessoa pode ser
genial em Ruby e horrível em política ao mesmo tempo. As duas coisas são
verdadeiras, e eu não preciso escolher só uma para falar do que ele escreve.

## O dinheiro

Em 2026, a 1Password anunciou 300 mil dólares para a fundação que mantém o
Omarchy, e a 37signals, empresa do próprio DHH, outros 300 mil. A empresa
respondeu que o dinheiro vai para a fundação, não para a pessoa, e que isso não
é um aval às opiniões dele.

Entendo a distinção jurídica. Mas dinheiro não é neutro. Uma fundação ajuda a
pagar servidor, evento e desenvolvedor, e isso aumenta o alcance de quem está
no centro da marca. Não é censura dizer isso; é contabilidade.

Por isso eu separo as coisas. Baixar uma distro, ler a documentação e usar uma
ferramenta gratuita não é a mesma coisa que assinar um cheque ou promover o
projeto. O primeiro é uso; o segundo é apoio. Eu não mando dinheiro, não faço
propaganda e digo por que, quando o assunto aparece. E mantenho o meu setup
substituível, porque dependência de uma pessoa é sempre um risco.

## Onde fica o limite da tolerância

A tolerância não é um contrato de suicídio. Karl Popper escreveu que uma
sociedade aberta que tolera tudo, inclusive os intolerantes, acaba destruída
por eles. Eu concordo com a ideia, mas acho que ela é usada com pressa demais.

O limite, para mim, não é gosto. Ser grosseiro, estar errado, ter uma opinião
impopular sobre código ou sobre dinheiro não basta. Se o critério fosse esse, eu
estaria fora de qualquer conversa. O limite é o dano: pedir a expulsão de um
grupo, comparar pessoas a animais, transformar uma origem em suspeita. Aí não é
debate, é ameaça com verniz de argumento.

E a resposta a isso não é o Estado calar ninguém. Eu não quero polícia de
opinião. Quero que a comunidade faça o que ela já sabe fazer: não financiar, não
promover, não fingir que é só "polêmica", e deixar claro o motivo. Consequência
social é diferente de censura, e essa diferença eu faço questão de manter.

Também não quero teste de pureza para cada programa. Um sistema é feito por
centenas de pessoas, e eu não vou auditar a cabeça de cada uma antes de abrir
um terminal. Mas quando a marca, o palco e o dinheiro têm um rosto só, eu
escolho outro caminho. Foi o que fiz com o Omarchy, e não foi raiva: foi
conforto.

## Como eu fico

O CachyOS com Niri fica. O Amriel Shell fica. O Omarchy saiu não porque a
configuração é ruim, mas porque eu não quero construir a minha área de trabalho
em cima de uma voz que me trata como problema.

O código é aberto e continua aberto. Ideia boa não deixa de ser boa por causa
de quem escreveu. Mas eu não preciso morar na casa de alguém para aprender com
ele, e também não preciso mandar dinheiro para provar que aprendi.

Se você discorda, tudo bem. É o meu blog, e eu escrevo o que eu penso.
