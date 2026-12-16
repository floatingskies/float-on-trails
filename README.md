# Azzy's Blog

Blog de Ariel "Azzy" Closs Novais (FloatingSkies): ajuda com Linux e drivers,
cobertura de sistemas operacionais, retrospectivas de versões antigas, nostalgia
e os apps e projetos que ele desenvolve. Feito com
[Python on Trails](https://github.com/floatingskies/trails-and-rush).

Idiomas: português, inglês e espanhol.

## Estrutura

```
config/routes.toml        rotas, título e base_url
app/controllers/          home, posts, projetos, sobre
app/models/               coleções posts e projetos
app/views/                layout, partials e páginas
content/posts/*.md        os textos longos
content/projetos/*.md     o catálogo de projetos
public/assets/            CSS e JS
dist/                     saída do build
```

## Comandos

```bash
# na raiz do repositório, com o ambiente do Python on Trails ativo
trails serve --base-url /float-on-trails
trails build --base-url /float-on-trails
```

Para publicar como site de projeto no GitHub Pages ou GitLab Pages, use
`--base-url /float-on-trails`. Para domínio próprio, use `/`:

```bash
trails build
```

O site já vem com `.github/workflows/deploy.yml` e `.gitlab-ci.yml`. Os dois
calculam o `base_url` a partir do nome do repositório.

## Escrever um post

Crie `content/posts/meu-post.md`:

```markdown
---
title: "Título"
date: "2026-12-12"
leitura: 5
tags: [linux, design]
summary: "Resumo que aparece na lista e no topo do texto."
---

Texto em Markdown.
```

A data ordena a lista, do mais novo para o mais antigo. O nome do arquivo é a
URL: `/posts/meu-post`.

## Adicionar um projeto

Crie `content/projetos/meu-projeto.md`:

```markdown
---
title: "Meu projeto"
categoria: "Web app"
stack: "HTML e JavaScript"
status: "No ar"
link: "https://exemplo.com"
repo: "https://github.com/floatingskies/meu-projeto"
ordem: "37"
summary: "Uma linha para o cartão."
---

Um parágrafo sobre o projeto.
```

`ordem` controla a posição no catálogo. `link` e `repo` são opcionais.

## Editar o visual

- Cores e medidas: começo de `public/assets/style.css`.
- Layout e menu: `app/views/layouts/application.html` e
  `app/views/partials/`.
- Texto da página inicial: `app/views/pages/home.html`.
- Texto do "Sobre": `app/views/pages/sobre.html`.

Sem conta, sem formulário, sem rastreador. O site é HTML, CSS e um pouco de JS.
