---
title: "Old, but not obsolete"
date: "2026-08-12"
leitura: 5
tags: [filosofia, hardware, software leve]
summary: "Máquina velha não é lixo. Site leve não é atraso. Uma defesa de software que respeita o hardware que as pessoas já têm."
---

"Old, but not obsolete." Essa frase está no topo do meu perfil e resume a maior
parte do que eu construo. Não é nostalgia. É uma posição sobre custo.

## O software envelhece antes do hardware

Um notebook de dez anos abre editor de texto, navega, toca música e compila
coisa pequena. Ele faz quase tudo que a maioria das pessoas precisa. O que
trava não é o processador: é a camada de software que assumiu que todo mundo tem
16 GB de RAM e uma GPU dedicada.

Cada dependência nova, cada framework de 300 KB para um botão, cada animação
que roda mesmo quando ninguém está olhando — tudo isso soma. E o custo não é
só velocidade. É acesso: quem não pode comprar máquina nova fica de fora.

## Leve é uma decisão de design

Não basta "otimizar no final". O peso vem das escolhas iniciais:

- Um site estático não precisa de servidor de aplicação.
- Uma página de texto não precisa de biblioteca de componente.
- Um formulário não precisa de três requisições antes de aparecer.
- Uma imagem não precisa de 4 MB para mostrar um produto.

Se você decide isso no começo, o resultado é leve por construção. Se decide no
fim, vira mutirão de otimização que não resolve a raiz.

## Acessibilidade é a mesma briga

Software leve e software acessível são primos. Os dois partem de respeitar o
ambiente de quem usa: tela pequena, conexão ruim, leitor de tela, teclado,
hardware antigo.

Um site que exige JavaScript para mostrar texto exclui gente. Um site que
quebra com zoom de 200% exclui gente. Um site que só funciona no Chrome mais
novo exclui gente.

HTML semântico, contraste e foco visível não são detalhe de polimento. São a
base.

## Meu teste de mesa

Antes de publicar algo, eu pergunto:

1. Abre sem JavaScript? O conteúdo principal, sim.
2. Funciona com teclado? Dá para chegar em tudo?
3. Carrega em conexão lenta? Quantos KB?
4. Roda numa máquina de 2012? Se não, o que está pesando?
5. Funciona sem conta? Se não, por quê?

Não é um checklist de auditoria. É um filtro de decisão.

## Retro como estética, não como desculpa

Gosto de interface de 2007, de fonte de sistema, de janela com borda dura. Mas
estética retrô não é licença para UX ruim. Um site com cara de antigo pode ser
mais rápido, mais claro e mais acessível que a média.

O oposto também vale: interface moderna cheia de efeito pode ser hostil. A
época não define a qualidade. A decisão define.

## O que isso muda no meu trabalho

Muda o que eu aceito carregar junto. Muda o que eu escolho construir. Muda o
que eu publico.

Se o projeto precisa de uma máquina nova para rodar, ele não está pronto. Se
precisa de uma conta para abrir, ele está devendo. Se precisa de fibra para
carregar, ele está errado.

Old, but not obsolete. A máquina não é o problema.
