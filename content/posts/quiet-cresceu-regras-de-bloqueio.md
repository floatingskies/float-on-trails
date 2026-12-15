---
title: "Quiet cresceu: bloqueio de chamadas com regras de verdade"
date: "2026-12-09"
leitura: 5
tags: [android, kotlin, privacidade, ferramentas]
summary: "O app deixou de ser só uma lista branca. Ganhou modo noturno, pausa, bloqueio por DDD, histórico pesquisável e exportação em CSV."
---

Em julho eu escrevi sobre o [Quiet](https://github.com/floatingskies/quiet), um
app Android que bloqueia chamadas por lista branca. A ideia continua a mesma:
se o número não está autorizado, a chamada não toca.

O que mudou foi o resto. A lista branca sozinha era dura demais. Às vezes você
espera uma ligação de um número novo; às vezes quer silêncio só de madrugada;
às vezes quer barrar um DDD inteiro, não cada número. Então o app cresceu.

## O que entrou

- **Modo noturno agendado**, com validação do horário.
- **Pausa temporária** de 1, 8 ou 24 horas, com retomada automática.
- **Bloqueio por DDD ou prefixo**, para barrar uma região inteira.
- **Bloqueio de chamadas privadas e internacionais**, cada um com sua opção.
- **Lista de bloqueados**, que vence a lista de confiança.
- **Exceção para emergência.** 190, 192, 193, 197, 112 e 911 passam, se você
  ligar a opção.
- **Chamador frequente.** Três tentativas ou mais e o app sinaliza o número.
- **Histórico local pesquisável**, com filtro por período, e **exportação em
  CSV**.
- **Backup e restauração em JSON**, sem apagar os contatos que já existem.
- **Importação da agenda** com um toque.
- Tema claro, escuro ou do sistema, com interface em Material Design 3.

## A lista branca continua no centro

Nada disso muda a regra principal: o padrão é o silêncio, e só o que importa
fura. As opções novas existem para a exceção, não para transformar o app em uma
tela de configuração infinita. Quem só quer silêncio instala, importa os contatos
e esquece.

Uma escolha que mantive: lista vazia bloqueia tudo. É assustador, e é o certo.
Se você não montou a lista, o app não inventa uma.

## O custo honesto

O Quiet ainda é distribuído como APK de depuração. Isso quer dizer:

- Não está em loja.
- Builds de execuções diferentes do CI podem ter assinaturas diferentes; talvez
  você precise desinstalar antes de atualizar.
- Não há sincronização entre aparelhos. A lista fica no telefone.

Para o que o app faz, eu prefiro assim. Um bloqueador de chamadas com conta e
nuvem seria um bloqueador guardando seus contatos em outro lugar.

## Página do projeto

O Quiet ganhou uma página em
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet), com
descrição, capturas e o link do APK mais recente. Publicar o APK direto no
GitHub resolveu a distribuição; a página resolveu a dúvida de quem perguntava o
que era o projeto.

## O que vem depois

- Testar o modo noturno com o alarme do sistema em aparelhos diferentes.
- Melhorar a importação de números com formatação estranha.
- Publicar uma versão assinada para atualizar sem desinstalar.

O código está em [floatingskies/quiet](https://github.com/floatingskies/quiet).
É Kotlin, sem anúncio, sem paywall e sem rastreamento.
