---
title: "Float Suite e o software que não pede conta"
date: "2026-12-04"
leitura: 6
tags: [web, privacidade, ferramentas, javascript]
summary: "Uma caixa de ferramentas que roda no navegador e não manda nada para servidor. Sobre local-first, perfil de workspace e o que eu aprendi usando ajuda de IA sem terceirizar a arquitetura."
---

O [Float Suite](https://floatingskies.github.io/float-suite/) começou como
exercício: eu queria testar HTML, CSS e JavaScript puros, sem framework, sem
build e sem dependência. Virou um programa grande, com issues de gente que eu
não conheço pedindo melhoria.

Hoje é uma caixa de ferramentas para gente criativa e acadêmica: texto, imagem,
anotação, conta e batida. O que você digita fica no navegador. Sem login, sem
nuvem, sem anúncio, sem rastreador.

## A decisão que define o projeto

Toda ferramenta de conversão na web quer uma conta. Mandar um arquivo para um
servidor desconhecido, esperar, baixar e ainda ver anúncio, tudo isso para uma tarefa que
o próprio navegador faz. Eu não queria isso no meu uso diário, então não coloquei
no meu programa.

O que isso custa:

- Sem conta, não existe "seus arquivos na nuvem". Existe aba aberta.
- O backup é responsabilidade de quem usa. O app avisa, não resolve.
- Sem servidor, não existe analytics. Eu não sei quantas pessoas usam.

O que isso ganha:

- Funciona offline depois do primeiro carregamento.
- Abre em máquina velha.
- Ninguém precisa confiar em mim para guardar um documento.

## Perfis de workspace

A parte que mais me orgulha é a que quase ninguém vê: cada app tem um botão de
**Workspace profile**, também em `Ctrl+Shift+P`. Você escolhe o programa que já
conhece e a interface muda.

| App | Perfis |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

O perfil muda tokens de layout, painéis visíveis e atalhos. Não muda o
documento. É a diferença entre customização e bagunça: a pessoa muda a ferramenta
para o hábito dela, não o conteúdo.

## Arquitetura, resumida

A base 5.x está documentada em `docs/architecture-5x.md`. O que importa:

- **Tokens compartilhados**: cor, espaço e tipografia em um lugar só.
- **Registro de comandos e barramento de ação**: todo botão chama a mesma
  camada, então atalho, menu e paleta fazem a mesma coisa.
- **Preferências de workspace**: o perfil é dado, não código.
- **Ganchos de layout**: o preset adapta a tela sem duplicar HTML.

Nada disso é invenção minha. É o mínimo para um programa grande não virar
espaguete. A diferença é que eu escrevo isso em um arquivo antes de escrever o
código.

## Uso de IA, com honestidade

Usei ajuda de modelo de linguagem em partes do Float Suite. O README diz isso e
eu repito aqui. A ferramenta ajuda a escrever CSS repetitivo e a lembrar de
detalhe de API. Ela não decide arquitetura, não testa no navegador da pessoa e
não sabe por que o perfil do Photopea precisa de um painel a menos.

O risco real não é usar IA. É não entender o que ficou no arquivo. Se eu não
consigo explicar uma função, ela sai ou é reescrita.

## O que está aberto

- Melhorar a importação de arquivos grandes sem travar a aba.
- Terminar o modo de impressão.
- Responder os issues pendentes. Tem gente esperando.

O código está em
[floatingskies/float-suite](https://github.com/floatingskies/float-suite). É
HTML, CSS e JavaScript. Sem `npm install`. Abra o arquivo e funciona.
