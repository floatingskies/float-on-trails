---
title: "Android sem ruído: Quiet e NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privacidade]
summary: "Um bloqueador de chamadas por lista branca e um caderno de bolso. Dois apps que existem porque o celular deveria servir a mim, não ao contrário."
---

Meu celular passou a ser um lugar barulhento. Ligação de robô, spam, golpe,
número desconhecido às 19h. A solução do mercado é instalar um app que pede
permissão para tudo, mostra anúncio e manda seus contatos para um servidor.

Eu fiz o contrário.

## Quiet

O **Quiet** bloqueia chamadas indesejadas por lista branca: se o número não
está nos contatos autorizados, a chamada é encerrada, sem alerta e sem
notificação.

O ponto importante é o modelo. Não é uma lista de bloqueio que você alimenta
para sempre. É uma lista de permissão. O padrão é silêncio; o que importa fura.

Por que lista branca:

- **Golpe muda de número.** Lista negra corre atrás. Lista branca não.
- **Número desconhecido raramente é urgente.** Quem precisa fala por outro
  canal.
- **Menos decisão.** Não tem "será que bloqueio?". Já está bloqueado.

O projeto é gratuito, sem anúncio, sem paywall e sem rastreamento de dados. É
um app Kotlin, com código aberto e APK publicado nas releases.

O custo honesto: ligação de número novo é bloqueada. Isso é o recurso, não o
defeito. Quem precisa receber de qualquer número não é o público.

## NoteFlow

O **NoteFlow** é um app de anotação, rabisco e diário. Também em Kotlin. Existe
porque abrir um app que pede conta para escrever duas linhas é absurdo.

Escrever no celular deveria ser como escrever no papel: abre, escreve, fecha.
Sem sincronização obrigatória, sem assinatura, sem "faça upgrade para exportar".

## O que os dois têm em comum

- **Local primeiro.** O dado fica no aparelho.
- **Sem conta.** Não tem cadastro, não tem login, não tem perfil.
- **Uma função.** Quiet bloqueia. NoteFlow anota. Nada de "super app".
- **Código aberto.** Dá para ler, compilar e mudar.

## O que eu aprendi com Android

Permissão é design. Cada permissão que o app pede é uma promessa que você faz
ao usuário. App que pede contatos, telefone, armazenamento e localização para
funcionar simplesmente não merece confiança.

Também aprendi que o sistema operacional é hostil com app pequeno: atualização
de SDK quebra, fabricante mata processo em segundo plano, loja cobra taxa. Publicar
um APK direto no GitHub resolve a distribuição e devolve o controle.

## O padrão que eu quero

Software deveria desaparecer quando não está sendo usado. Quiet não aparece.
NoteFlow abre quando eu chamo.

Isso é tudo que eu peço de um app de celular.
