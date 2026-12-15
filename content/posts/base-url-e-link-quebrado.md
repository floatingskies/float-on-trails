---
title: "Pages sem link quebrado: o problema do base_url"
date: "2026-11-20"
leitura: 5
tags: [deploy, github pages, gitlab pages, web]
summary: "O site funciona local, quebra no deploy e ninguém entende. Quase sempre é o mesmo detalhe: o site não mora na raiz."
---

Existe um bug que aparece em quase todo site estático publicado pela primeira
vez:

> "Funciona local. No GitHub Pages, o CSS some."

Não é cache, nem Jekyll, nem o navegador. É o caminho.

## Onde o site mora de verdade

| Onde | URL pública | Caminho base |
| --- | --- | --- |
| Preview local | `http://127.0.0.1:4000/` | `/` |
| GitHub, projeto | `https://usuario.github.io/repo/` | `/repo` |
| GitLab, projeto | `https://usuario.gitlab.io/repo/` | `/repo` |
| GitHub, site do usuário | `https://usuario.github.io/` | `/` |
| Domínio próprio | `https://meusite.com/` | `/` |

Se o HTML diz `href="/assets/style.css"`, o navegador pede
`https://usuario.github.io/assets/style.css`. O arquivo está em
`https://usuario.github.io/repo/assets/style.css`. Erro 404: a página abre sem
estilo e todos os links levam para o lugar errado.

## A correção errada

A tentação é escrever o prefixo na mão:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

Isso funciona até o primeiro dia em que você roda o site local, renomeia o
repositório ou muda para um domínio próprio. Aí você edita vinte arquivos e
erra três.

## A correção certa

Uma função e um valor de configuração:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">Sobre</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

O template não sabe onde o site mora, e não precisa saber. `url()` coloca o
prefixo. Nos meus geradores, ela segue quatro regras:

- O prefixo sempre tem barra inicial e nunca barra final: `repo/` e `repo`
  viram `/repo`.
- Links externos (`https://`, `mailto:`, `#âncora`) passam sem mudança.
- `?query` e `#hash` sobrevivem ao processo.
- Barras duplicadas são reduzidas a uma.

## No CI, sem editar arquivo

Repositório de projeto e site de usuário rodam o mesmo código. Por isso o
`base_url` precisa vir do ambiente:

```bash
# GitHub Actions
REPO="${GITHUB_REPOSITORY#*/}"
OWNER="${GITHUB_REPOSITORY%/*}"
if [ "$REPO" = "${OWNER}.github.io" ]; then BASE="/"; else BASE="/$REPO"; fi
build --base-url "$BASE"
```

```bash
# GitLab CI
if [ "$CI_PROJECT_NAME" = "${CI_PROJECT_ROOT_NAMESPACE}.gitlab.io" ]; then
  BASE="/"
else
  BASE="/$CI_PROJECT_NAME"
fi
build --base-url "$BASE"
```

Assim um único workflow serve para todos os repositórios, e ninguém esquece de
trocar o prefixo.

## O preview também precisa simular

Se o build usa `/repo`, o servidor local tem que fazer o mesmo:

```bash
trails serve --base-url /repo
```

O servidor manda `/` para `/repo/` e resolve `/repo/sobre` como `/sobre`. Ele
também aceita `/sobre` puro, porque um link antigo no seu bloco de notas não
deveria quebrar. E o prefixo só casa por segmento inteiro: `/repo-antigo` não é
`/repo`.

## Checklist antes de publicar

1. O `base_url` está certo para o destino.
2. Todo `href` e `src` interno passa por `url()`.
3. O build foi aberto por um servidor, não por `file://`.
4. Uma rota inexistente mostra o seu `404.html`.
5. Uma página de coleção (`/posts/algo`) abre sem `.html`.
6. CSS e imagens carregam com o prefixo.

São seis itens e cinco minutos. É o que evita a pergunta "por que o site está
sem estilo?".
