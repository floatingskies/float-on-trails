---
title: "PhotoGIMP: GIMP com cara de Photoshop"
date: "2026-12-16"
leitura: 5
tags: [linux, apps, gimp, design]
summary: "O PhotoGIMP não é um editor novo: é um patch que reorganiza o GIMP 3 para quem veio do Photoshop. Vale a pena? Depende do que você quer do seu fluxo de trabalho."
---

Quem sai do Photoshop e abre o GIMP pela primeira vez costuma ter a mesma
reação: as ferramentas estão em outro lugar, os atalhos são outros e o
espaço do canvas parece menor do que poderia ser. O **PhotoGIMP** existe para
resolver exatamente essa fricção.

## O que é

O PhotoGIMP é um patch comunitário para o **GIMP 3+**, mantido pelo pessoal do
Diolinux. A palavra importante é *patch*: ele não é um programa separado e não
substitui o GIMP. Você instala o GIMP normal e aplica o PhotoGIMP por cima da
configuração do seu perfil.

O que muda depois de aplicar:

- A caixa de ferramentas vira uma coluna única, como no Photoshop.
- Os atalhos de teclado seguem a documentação oficial da Adobe para Windows.
- O canvas ganha espaço, com painéis e barras mais enxutos.
- O menu e o layout ficam mais próximos do que um usuário de Photoshop espera.
- Splash screen, ícone e nome próprios, com uma entrada `.desktop` no menu.

## Como instalar no Linux

O caminho mais simples é baixar a versão mais recente no
[repositório do PhotoGIMP](https://github.com/Diolinux/PhotoGIMP) e copiar os
arquivos para o perfil do GIMP, que fica em `~/.config/GIMP/3.0/`.

1. Abra o GIMP uma vez e feche, para que ele crie a pasta de configuração.
2. Faça backup de `~/.config/GIMP/3.0/` antes de mexer.
3. Extraia o conteúdo do PhotoGIMP dentro dessa pasta.
4. Abra o GIMP de novo. O layout já vem no estilo Photoshop.

Se você usa o GIMP 3.2, que é a versão que chegou ao Ubuntu 26.04 LTS e ao
Linux Mint 27, vale conferir as notas da release do patch, porque cada
versão maior do GIMP mexe em algum detalhe de tema ou de caminho.

## Vale a pena?

Para quem está migrando de vez do Photoshop: sim. O PhotoGIMP tira o atrito
inicial e deixa você trabalhar enquanto aprende as diferenças de verdade do
GIMP, que são os filtros, os modos de mesclagem e o trabalho com texto.

Para quem já usa o GIMP há anos: talvez não. O layout padrão é bom e muita
gente prefere os atalhos originais. O ideal é testar com um perfil separado,
ou simplesmente guardar o seu `~/.config/GIMP` antigo para voltar atrás.

O que eu gosto no PhotoGIMP é a intenção: ele não tenta esconder que o GIMP é
outro programa. Ele só ponta a ponte para o próximo passo não doer. E num
sistema onde ninguém precisa de assinatura para editar imagem, uma ponte
dessas vale ouro.

Se você quer comparar com outra proposta aberta e mais recente, escrevi
também sobre o [ArtCraft](/posts/artcraft-apps-em-rust), a família de apps em
Rust que tenta reconstruir o Photoshop e o Office do zero.
