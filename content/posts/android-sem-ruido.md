---
title: "Android sem ruído: Quiet e NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privacidade]
summary: "Um bloqueador de chamadas por lista branca e um caderno de bolso. Dois apps que existem porque o celular deveria servir à gente, não ao contrário."
---

Meu celular virou um lugar barulhento. Ligação de robô, spam, golpe, número
desconhecido às sete da noite. A resposta do mercado é instalar um app que pede
permissão para tudo, mostra anúncio e manda seus contatos para um servidor.

Eu fiz o contrário.

## Quiet

O **Quiet** bloqueia chamadas indesejadas por lista branca: se o número não está
nos contatos autorizados, a chamada é encerrada, sem toque e sem notificação.

O que importa é o modelo. Não é uma lista de bloqueio que você alimenta para
sempre; é uma lista de permissão. O padrão é o silêncio, e só o que importa
passa. Três razões para isso:

- **Golpe muda de número.** Lista negra corre atrás; lista branca não.
- **Número desconhecido raramente é urgente.** Quem precisa fala por outro
  caminho.
- **Menos decisão.** Não existe "será que bloqueio?". Já está bloqueado.

O Quiet é gratuito, sem anúncio, sem paywall e sem rastreamento. É um app
Kotlin, de código aberto, com o APK nas releases do
[GitHub](https://github.com/floatingskies/quiet).

O custo é honesto: ligação de número novo é bloqueada. Isso é o recurso, não o
defeito. Quem precisa atender qualquer número não é o público.

## NoteFlow

O **NoteFlow** é um app de anotação, rabisco e diário, também em Kotlin. Existe
porque abrir um app que pede conta para escrever duas linhas é absurdo.

Escrever no celular deveria ser como escrever no papel: abre, escreve, fecha.
Sem sincronização obrigatória, sem assinatura, sem "faça upgrade para
exportar".

## O que os dois têm em comum

- **Local primeiro.** O dado fica no aparelho.
- **Sem conta.** Sem cadastro, sem login, sem perfil.
- **Uma função.** O Quiet bloqueia; o NoteFlow anota. Nada de "super app".
- **Código aberto.** Dá para ler, compilar e mudar.

## O que eu aprendi com Android

Permissão é design. Cada permissão que o app pede é uma promessa feita a quem
usa. Um app que pede contatos, telefone, armazenamento e localização para
funcionar não merece confiança.

Também aprendi que o sistema é hostil com app pequeno: atualização de SDK
quebra, fabricante mata processo em segundo plano, loja cobra taxa. Publicar o
APK direto no GitHub resolve a distribuição e devolve o controle.

## O padrão que eu quero

Software deveria sumir quando não está sendo usado. O Quiet não aparece. O
NoteFlow abre quando eu chamo.

É só isso que eu peço de um app de celular.
