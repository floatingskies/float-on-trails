---
title: "Dois frameworks, uma ideia: Trails e Rush"
date: "2026-12-12"
leitura: 7
tags: [python, rust, sites estáticos, design de software]
summary: "Escrevi o mesmo framework duas vezes, em Python e em Rust. O que mudou foi a linguagem. O que ficou igual foi a ideia de que site não precisa de configuração para existir."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Todo projeto pessoal começa com uma irritação. A minha era ver gente
instalando quatro ferramentas, dois arquivos de configuração e uma pasta de
plugins para publicar uma página com três parágrafos.

Então eu escrevi dois frameworks. Não porque o mundo precisava de mais dois,
mas porque eu precisava entender o que sobra quando você tira tudo. O resultado
são o **Trails**, em Python, e o **Rush**, em Rust. Mesmo desenho, linguagens
diferentes, zero dependência entre eles.

## A regra que vale para os dois

Um site é uma pasta com convenções:

```
config/routes.toml     rotas, título, base_url
app/controllers/       um arquivo por rota: qual view, qual dado
app/models/            definição de coleção
app/views/             layout, partials, páginas
content/               Markdown com front matter
public/                assets copiados como estão
dist/                  saída do build
```

`init` escreve isso. `serve` mostra. `build` exporta. Três comandos e uma
árvore de diretórios. Se você já usou Rails, reconhece o cheiro: o nome do
arquivo é a configuração.

## O que um gerador estático precisa resolver

Não é gerar HTML. Isso qualquer laço faz. O difícil é o que quebra quando o
site sai do `localhost`:

1. **Subcaminho.** `usuario.github.io/repo/` não é `/`. Todo link, CSS e imagem
   precisa de um prefixo. Escrever isso à mão em cada template é a fonte número
   um de site quebrado depois do deploy.
2. **Paridade entre preview e build.** Se o servidor local resolve uma rota e o
   build gera outra, você testa uma coisa e publica outra.
3. **URL limpa.** `/posts/hello` tem que funcionar sem `.html` e sem servidor
   esperto. A solução é chata: `dist/posts/hello/index.html`.
4. **Página de erro.** Site estático não tem rota curinga. Sem `404.html` na
   raiz, o visitante vê a tela genérica do provedor.

Os dois frameworks resolvem os quatro do mesmo jeito. Um `url()` aplica o
`base_url`. O `serve` e o `build` usam o mesmo renderizador. Cada rota vira
uma pasta com `index.html`. E o `build` sempre escreve `404.html`.

## O que é diferente

Só a linguagem, e o que ela obriga.

Em Python, o `trails` é um pacote pequeno: `jinja2`, `markdown`, `pyyaml`. O
servidor é o `http.server` da biblioteca padrão. Instalar é `pip install -e .`.

Em Rust, o `rush` é um binário único: `minijinja`, `pulldown-cmark`, `tiny_http`,
`toml`, `serde`. Instalar é `cargo install --path .`. Não tem runtime para
levar junto.

O resto é cópia conceitual: mesmos campos de controller, mesmo formato de
modelo, mesmos avisos de build. Isso foi de propósito. Quem aprende um lê o
outro.

## O que eu aprendi escrevendo duas vezes

**Primeiro:** duplicar é a decisão certa às vezes. Eu tentei imaginar um núcleo
compartilhado e ele virou uma camada de compatibilidade que nenhuma das duas
linguagens queria. Cada framework ficou autônomo, com seu scaffold e seus
testes.

**Segundo:** aviso vale mais que erro. Uma rota marcada como `dynamic_only` não
pode virar arquivo. Em vez de falhar o build, o framework avisa que o host
estático vai responder com o 404. Erro para tudo por causa de uma página de
busca é hostil.

**Terceiro:** o `base_url` é o problema que mais aparece e o que menos se
documenta. Ele tem um post só para ele neste blog.

## O que ficou de fora

De propósito: paginação, tags automáticas, RSS, rascunho, busca. Tudo isso é
possível com um modelo e uma view. Nada disso é necessário para publicar. Um
gerador que tenta fazer tudo vira um CMS, e CMS precisa de banco, painel e
manutenção.

O blog que você está lendo roda no Trails, com sete posts, um catálogo de
projetos e duas coleções de Markdown. O build inteiro leva menos de um segundo.

Se o objetivo é publicar texto, isso basta.
