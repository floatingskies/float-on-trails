---
title: "Ubuntu 26.10 Stonking Stingray: o preview do próximo LTS"
date: "2026-12-16"
leitura: 6
tags: [linux, ubuntu, lançamento]
summary: "Saiu em 15 de outubro de 2026 com GNOME 51, transcrição de fala opcional, assinatura pós-quântica de pacotes e Rust completo nos coreutils. Vale testar, mas não é para quem quer sossego."
---

O **Ubuntu 26.10**, codinome **Stonking Stingray**, foi lançado em 15 de
outubro de 2026. Como toda versão intermediária, ele não é para produção nem
para quem quer dormir tranquilo: é o laboratório onde a Canonical testa o que
vai virar o Ubuntu 28.04 LTS lá na frente. Mesmo assim, tem coisa boa demais
para ignorar.

## Desktop: GNOME 51

O GNOME 51 é o centro da experiência. As melhorias que mais aparecem no dia a
dia:

- Desktop mais responsivo, com animações mais suaves sob carga.
- Monitores lembram o brilho entre reinicializações e mudanças de HDR.
- Arranjo de monitores com encaixe centralizado melhorado.
- Rotação automática de tela e trava de orientação em aparelhos com
  acelerômetro.
- Touchpad desligado automaticamente quando um mouse é conectado.
- Ajustes de rede com domínios de busca DNS e cadastro de digitais melhorado.
- Arquivos mostrando a contagem ao arrastar vários arquivos e notificações
  agrupadas.

## O que a Canonical colocou por baixo

O 26.10 é o primeiro Ubuntu em que a migração para os **coreutils em Rust** fica
completa. O `sudo` já tinha estreado no 26.04; agora o conjunto todo fecha.
A assinatura de pacotes passou a usar algoritmos **pós-quânticos**, uma
preparação para o dia em que computadores quânticos forem uma ameaça real à
criptografia que usamos hoje.

Também entrou o **Myna**, o agente de transcrição de fala do Ubuntu, com
reconhecimento em tempo real e feedback visual enquanto você fala. É opcional
e pensado com privacidade, e o recurso não fica ligado por padrão.

O suporte a **criptografia de disco com TPM** foi ampliado para mais
dispositivos, e a integração de identidade corporativa ficou mais simples.

## Vale instalar?

Se você quer ver o futuro do Ubuntu, sim, em máquina de teste ou virtual.
Se você usa o computador para trabalhar, fique no 26.04 LTS, porque o 26.10 tem seis
meses de vida após o lançamento e vai exigir upgrade de novo em abril.

Eu gosto de instalar as intermediárias em pendrive e em máquina virtual. É a
forma mais barata de aprender o que vem por aí sem pagar o preço em
estabilidade. E, como sempre: antes de qualquer coisa, leia as notas da
release e faça backup.
