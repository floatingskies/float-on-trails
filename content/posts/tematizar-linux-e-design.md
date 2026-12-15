---
title: "Tematizar o Linux é design, não enfeite"
date: "2026-12-09"
leitura: 5
tags: [linux, design, omarchy, gtk]
summary: "Tema não é papel de parede. É tipografia, contraste, espaçamento e respeito ao hardware. Uma defesa de quem passa horas ajustando uma barra."
---

Tem uma frase que aparece em toda conversa sobre ricing: "por que você perde
tempo com isso?". A resposta curta é que eu gosto. A resposta longa é que
tematizar é design de interface aplicado a um sistema que eu uso oito horas por
dia.

## Tema é contrato visual

Um tema bom não muda só a cor do botão. Ele decide:

- **Contraste.** Texto sobre fundo, botão sobre painel, estado de foco sobre tudo.
- **Hierarquia.** O que é título, o que é corpo, o que é meta-informação.
- **Ritmo.** Espaçamento entre itens, altura de linha, raio de canto.
- **Consistência.** O mesmo accent em GTK, terminal, navegador e gerenciador de
  janelas.

Quando uma dessas peças falta, o sistema fica "bonito no print" e cansativo no
uso. É a diferença entre uma paleta e um tema.

## O caso do Omarchy

O Omarchy traz um jeito de distribuir tema: uma pasta com cores, fonte, wallpaper
e os arquivos de cada aplicativo. Eu publiquei várias variações — Adventure Time,
Quatre, Omakase, Floatiki Aero, Jellypine Night, MangoPi, Aqua Ink e uma versão
estendida do Tokyo Night.

O trabalho interessante não é escolher a cor. É fazer a mesma identidade
sobreviver em lugares com regras diferentes:

- O terminal aceita 16 cores e um accent.
- O GTK aceita uma folha de estilo inteira.
- A barra aceita cor por estado, com transparência.
- O wallpaper define a temperatura da tela inteira.

Cada peça tem limite técnico. O tema é o acordo entre elas.

## Cinnamon, Plasma, GTK

Também mantenho temas fora do Omarchy: os quatro temas para Cinnamon 6.8 do Linux
Mint 27 (OS X Leopard, OS X Yosemite, Unity 7 e Windows Vista), um tema retrô para
BigLinux, um Aero para Plasma e um conjunto de ícones Material. Cada um existe
porque o desktop que eu estava usando tinha uma lacuna real — tema quebrado,
contraste ruim, ícone faltando.

Tema não é só gosto. É manutenção: quando a biblioteca muda o nome de um seletor,
o tema quebra. Quem publica precisa acompanhar.

## NixOS mudou meu jeito de configurar

Meu setup de Sway e meu setup de KDE estão versionados em Nix. Isso resolve um
problema antigo: configuração espalhada em vinte arquivos, metade deles gerada por
um app que sobrescreve o que você escreveu.

Com Nix, a config é declarativa e reproduzível. O tema também. Se eu quebrar algo,
volto um commit. Se eu trocar de máquina, aplico o mesmo arquivo. O custo é a
curva de aprendizado; a vantagem é parar de consertar a mesma coisa toda
reinstalação.

## Design de sistema antigo

Meu interesse em máquina velha não é nostalgia. É restrição. Quando o hardware é
limitado, cada decisão de interface pesa: animação custa, transparência custa,
fonte pesada custa.

Projetar com restrição ensina o que é essencial. Um tema que roda liso num notebook
de 2012 provavelmente roda liso em qualquer lugar. Por isso o lema: **old, but not
obsolete**. Não é sobre usar coisa velha por esporte. É sobre fazer coisa boa que
não exige máquina nova.

## Se você quer começar

1. Escolha uma paleta com contraste medido, não no olho.
2. Defina uma fonte para interface e uma para código.
3. Aplique em um aplicativo só. Veja se o estado de foco aparece.
4. Só então espalhe para o resto do sistema.
5. Versione. Tema sem histórico é tema que some.

E sim, o wallpaper importa. Ele é o fundo de tudo que você lê.
