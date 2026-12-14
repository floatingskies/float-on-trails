---
title: "Quiet cresceu: bloqueio de chamadas com regras de verdade"
date: "2026-12-09"
leitura: 6
tags: [android, kotlin, privacidade, ferramentas]
summary: "O app deixou de ser só uma lista branca. Ganhou modo noturno, pausa, bloqueio por DDD, histórico pesquisável e exportação em CSV."
---

Em julho escrevi sobre o [Quiet](https://github.com/floatingskies/quiet), um app
Android que bloqueia chamadas por lista branca. A ideia continua a mesma: se o
número não está autorizado, a chamada não toca.

O que mudou é que a lista branca sozinha era dura demais. Às vezes você espera uma
ligação de um número novo. Às vezes quer silêncio só de madrugada. Às vezes quer
bloquear um DDD inteiro, e não cada número.

Então o app cresceu. Este post é sobre isso.

## O que entrou

- **Modo noturno agendado.** Você escolhe o horário e o app bloqueia tudo durante
  a noite, com validação do intervalo.
- **Pausa temporária** por 1, 8 ou 24 horas, com retomada automática.
- **Bloqueio por DDD ou prefixo.** Dá para barrar uma região inteira.
- **Bloqueio de chamadas privadas e internacionais**, cada um com a sua opção.
- **Lista de bloqueados** que prevalece sobre a lista de confiança.
- **Exceção para emergência.** 190, 192, 193, 197, 112 e 911 podem passar, se você
  ligar a opção.
- **Chamador frequente.** Três tentativas ou mais e o app sinaliza o número.
- **Histórico local pesquisável**, com filtros por período, e **exportação em
  CSV**.
- **Backup e restauração em JSON**, sem substituir os contatos que já existem.
- **Importação da agenda** com um toque.
- Tema claro, escuro ou do sistema, e interface em Material Design 3.

## A lista branca continua no centro

Nada disso muda a regra principal. O padrão é o silêncio; o que importa fura.

As opções novas existem para o caso de exceção, não para virar um app de
configuração infinita. Quem só quer silêncio instala, importa os contatos e
esquece.

Uma escolha que eu mantive: lista vazia bloqueia tudo. É assustador, e é o certo.
Se você não montou a lista, o app não inventa uma.

## O custo honesto

O app ainda é distribuído como APK de depuração. Isso significa:

- Não está em loja.
- Builds de execuções diferentes do CI podem ter assinaturas diferentes, então
  talvez você precise desinstalar antes de atualizar.
- Não tem sincronização entre aparelhos. A lista fica no telefone.

Para o que o app faz, eu prefiro assim. Um bloqueador de chamadas com conta e
nuvem seria um bloqueador guardando seus contatos em outro lugar.

## Página do projeto

O Quiet ganhou uma página em
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet). Tem
descrição, capturas e o link do APK mais recente.

Publicar APK direto no GitHub resolveu a distribuição, mas sem página o projeto
parecia abandonado. Agora tem um lugar para mandar quando alguém pergunta o que é.

## O que vem depois

- Testar o modo noturno com o alarme do sistema em aparelhos diferentes.
- Melhorar a importação de números com formatação estranha.
- Publicar uma versão assinada para atualização sem desinstalar.

O código está em [floatingskies/quiet](https://github.com/floatingskies/quiet).
É Kotlin, sem anúncio, sem paywall e sem rastreamento.
