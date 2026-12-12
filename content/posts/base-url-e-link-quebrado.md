---
title: "Pages sem link quebrado: o problema do base_url"
date: "2026-11-20"
leitura: 6
tags: [deploy, github pages, gitlab pages, web]
summary: "O site funciona local, quebra no deploy e ninguém sabe por quê. Quase sempre é o mesmo detalhe: o site não mora na raiz."
---

Esse é o bug mais comum de site estático, e o mais chato de explicar:

> "Funciona local. No GitHub Pages, o CSS some."

Não é cache. Não é o Jekyll. É o caminho.

## Onde o site realmente mora

| Onde | URL pública | Caminho base |
| --- | --- | --- |
| Preview local | `http://127.0.0.1:4000/` | `/` |
| GitHub, projeto | `https://usuario.github.io/repo/` | `/repo` |
| GitLab, projeto | `https://usuario.gitlab.io/repo/` | `/repo` |
| GitHub, site do usuário | `https://usuario.github.io/` | `/` |
| Domínio próprio | `https://meusite.com/` | `/` |

Se o HTML diz `href="/assets/style.css"`, o navegador pede
`https://usuario.github.io/assets/style.css`. O arquivo está em
`https://usuario.github.io/repo/assets/style.css`. Erro 404. A página aparece
sem estilo e todos os links levam para o lugar errado.

## A correção errada

A correção errada é escrever o prefixo na mão:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

Funciona até você rodar local, ou renomear o repositório, ou mudar para domínio
próprio. Aí você edita vinte arquivos e erra três.

## A correção certa

Uma função, um valor de configuração:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">Sobre</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

`url()` coloca o prefixo. O template não sabe onde o site mora, e não precisa.

Regras que eu implementei nos meus geradores:

- Prefixo sempre com barra inicial e sem barra final. `repo/` e `repo` viram
  `/repo`.
- Link externo (`https://`, `mailto:`, `#âncora`) passa intacto.
- `?query` e `#hash` sobrevivem.
- Barra duplicada é colapsada.

## No CI, sem editar arquivo

Repositório de projeto e site de usuário usam o mesmo código. Então o valor do
`base_url` tem que sair do ambiente:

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

Um workflow serve para todos os repositórios. Ninguém esquece de trocar o
prefixo.

## E o preview?

Se o build usa `/repo`, o preview também precisa simular isso:

```bash
trails serve --base-url /repo
```

O servidor manda `/` para `/repo/` e resolve `/repo/sobre` como `/sobre`. Também
aceita `/sobre` puro, porque link antigo no seu bloco de notas não deveria
quebrar. O prefixo só casa por segmento inteiro: `/repo-antigo` não é
`/repo`.

## Checklist antes de publicar

1. `base_url` correto para o destino.
2. Todo `href`/`src` interno passa por `url()`.
3. Build gerado e aberto a partir de um servidor, não por `file://`.
4. Rota inexistente mostra o seu `404.html`.
5. Uma página de coleção (`/posts/algo`) abre sem `.html`.
6. CSS e imagens carregam com o prefixo.

Seis itens. Cinco minutos. Evita a mensagem "por que o site está sem estilo?".
