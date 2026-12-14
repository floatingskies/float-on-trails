---
title: "Two frameworks, one idea: Trails and Rush"
date: "2026-12-12"
leitura: 7
tags: [python, rust, static sites, software design]
summary: "I wrote the same framework twice, in Python and in Rust. The language changed. What stayed the same was the idea that a site does not need configuration to exist."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Every personal project starts with an irritation. Mine was seeing people install
four tools, two config files and a plugin folder to publish a page with three
paragraphs.

So I wrote two frameworks. Not because the world needed two more, but because I
needed to understand what remains when you remove everything. The result is
**Trails**, in Python, and **Rush**, in Rust. Same design, different languages,
zero dependency between them.

## The rule that holds for both

A site is a folder with conventions:

```
config/routes.toml     routes, title, base_url
app/controllers/       one file per route: which view, which data
app/models/            collection definition
app/views/             layout, partials, pages
content/               Markdown with front matter
public/                assets copied as they are
dist/                  build output
```

`init` writes that. `serve` shows it. `build` exports it. Three commands and a
directory tree. If you have used Rails, you know the smell: the file name is the
configuration.

## What a static generator must solve

It is not generating HTML. Any loop does that. The hard part is what breaks when
the site leaves `localhost`:

1. **Subpath.** `user.github.io/repo/` is not `/`. Every link, CSS and image
   needs a prefix. Writing that by hand in each template is the number one
   source of broken sites after deploy.
2. **Parity between preview and build.** If the local server resolves one route
   and the build writes another, you test one thing and publish another.
3. **Clean URL.** `/posts/hello` has to work without `.html` and without a smart
   server. The boring solution: `dist/posts/hello/index.html`.
4. **Error page.** A static site has no wildcard route. Without a `404.html` at
   the root, the visitor sees the provider's generic screen.

Both frameworks solve the four the same way. A `url()` applies the `base_url`.
`serve` and `build` share the same renderer. Each route becomes a folder with an
`index.html`. And `build` always writes `404.html`.

## What is different

Only the language, and what it forces.

In Python, `trails` is a small package: `jinja2`, `markdown`, `pyyaml`. The
server is the standard library `http.server`. Install is `pip install -e .`.

In Rust, `rush` is one binary: `minijinja`, `pulldown-cmark`, `tiny_http`,
`toml`, `serde`. Install is `cargo install --path .`. There is no runtime to
carry around.

The rest is a conceptual copy: same controller fields, same model format, same
build warnings. That was on purpose. Whoever learns one can read the other.

## What I learned writing it twice

**First:** duplicating is sometimes the right call. I tried to imagine a shared
core and it became a compatibility layer that neither language wanted. Each
framework stayed self-contained, with its own scaffold and tests.

**Second:** a warning is worth more than an error. A route marked `dynamic_only`
cannot become a file. Instead of failing the build, the framework warns that the
static host will answer with the 404. Erroring everything because of one search
page is hostile.

**Third:** `base_url` is the problem that shows up most and gets documented
least. It has a post of its own on this blog.

## What stayed out

On purpose: pagination, automatic tags, RSS, drafts, search. All of that is
possible with a model and a view. None of it is needed to publish. A generator
that tries to do everything becomes a CMS, and a CMS needs a database, a panel
and maintenance.

The blog you are reading runs on Trails, with seven posts, a project catalog and
two Markdown collections. The whole build takes under a second.

If the goal is to publish text, that is enough.
