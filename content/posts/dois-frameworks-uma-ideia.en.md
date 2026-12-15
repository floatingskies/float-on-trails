---
title: "Two frameworks, one idea: Trails and Rush"
date: "2026-12-12"
leitura: 6
tags: [python, rust, static sites, software design]
summary: "I wrote the same framework twice, in Python and in Rust. What changed was the language. What stayed was the idea that a site does not need configuration to exist."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Every personal project starts with an annoyance. Mine was watching people install
four tools, two configuration files and a plugin folder to publish a page with
three paragraphs.

So I wrote two frameworks. Not because the world needed two more, but because I
needed to understand what is left when you remove everything. The result is
**Trails**, in Python, and **Rush**, in Rust: same design, different languages,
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

`init` writes this. `serve` shows it. `build` exports it. Three commands and one
directory tree. If you have used Rails, you know the smell: the file name is the
configuration.

## What a static generator has to solve

It is not generating HTML; any loop does that. The hard part is what breaks when
the site leaves `localhost`:

1. **Subpath.** `user.github.io/repo/` is not `/`. Every link, CSS and image
   needs a prefix. Writing it by hand in every template is the number one source
   of a site that breaks after deploy.
2. **Parity between preview and build.** If the local server resolves one route
   and the build writes another, you test one thing and publish another.
3. **Clean URL.** `/posts/hello` has to work without `.html` and without a clever
   server. The answer is boring: `dist/posts/hello/index.html`.
4. **Error page.** A static site has no wildcard route. Without `404.html` at the
   root, the visitor sees the provider's generic screen.

Both frameworks solve all four the same way. A `url()` applies `base_url`.
`serve` and `build` use the same renderer. Every route becomes a folder with
`index.html`. And `build` always writes `404.html`.

## What is different

Only the language, and what it forces.

In Python, `trails` is a small package: `jinja2`, `markdown`, `pyyaml`. The server
is the standard library `http.server`. Installing is `pip install -e .`.

In Rust, `rush` is a single binary: `minijinja`, `pulldown-cmark`, `tiny_http`,
`toml`, `serde`. Installing is `cargo install --path .`. There is no runtime to
carry along.

The rest is a conceptual copy: same controller fields, same model format, same
build warnings. That was on purpose. Whoever learns one can read the other.

## What I learned writing it twice

**Duplicating is sometimes the right call.** I tried to imagine a shared core and
it became a compatibility layer that neither language wanted. Each framework
stayed autonomous, with its own scaffold and tests.

**A warning is worth more than an error.** A route marked `dynamic_only` cannot
become a file. Instead of failing the build, the framework warns that the static
host will answer with a 404. Failing everything because of a search page is
hostile.

**`base_url` is the problem that shows up most and is documented least.** So much
that it has a post of its own on this blog.

## What was left out

On purpose: pagination, automatic tags, RSS, drafts, search. All of that is
possible with a model and a view. None of it is required to publish. A generator
that tries to do everything becomes a CMS, and a CMS needs a database, a panel
and maintenance.

The blog you are reading runs on Trails, with 21 posts, a project catalogue and
two Markdown collections, in six languages. The whole build takes less than a
second. If the goal is to publish text, that is enough.
