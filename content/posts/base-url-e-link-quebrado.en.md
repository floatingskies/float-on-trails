---
title: "Pages without broken links: the base_url problem"
date: "2026-11-20"
leitura: 6
tags: [deploy, github pages, gitlab pages, web]
summary: "The site works local, breaks on deploy and nobody knows why. It is almost always the same detail: the site does not live at the root."
---

This is the most common static site bug, and the hardest to explain:

> "It works local. On GitHub Pages the CSS is gone."

It is not the cache. It is not Jekyll. It is the path.

## Where the site really lives

| Where | Public URL | Base path |
| --- | --- | --- |
| Local preview | `http://127.0.0.1:4000/` | `/` |
| GitHub, project | `https://user.github.io/repo/` | `/repo` |
| GitLab, project | `https://user.gitlab.io/repo/` | `/repo` |
| GitHub, user site | `https://user.github.io/` | `/` |
| Own domain | `https://mysite.com/` | `/` |

If the HTML says `href="/assets/style.css"`, the browser asks for
`https://user.github.io/assets/style.css`. The file is at
`https://user.github.io/repo/assets/style.css`. Error 404. The page shows
without style and every link goes to the wrong place.

## The wrong fix

The wrong fix is to write the prefix by hand:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

It works until you run local, or rename the repository, or move to your own
domain. Then you edit twenty files and get three wrong.

## The right fix

One function, one config value:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">About</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

`url()` adds the prefix. The template does not know where the site lives, and
does not need to.

Rules I implemented in my generators:

- Prefix always with a leading slash and no trailing slash. `repo/` and `repo`
  become `/repo`.
- An external link (`https://`, `mailto:`, `#anchor`) passes untouched.
- `?query` and `#hash` survive.
- A doubled slash is collapsed.

## In CI, without editing files

A project repository and a user site use the same code. So the `base_url` value
has to come from the environment:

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

One workflow serves every repository. Nobody forgets to change the prefix.

## And the preview?

If the build uses `/repo`, the preview must simulate it too:

```bash
trails serve --base-url /repo
```

The server sends `/` to `/repo/` and resolves `/repo/about` as `/about`. It also
accepts plain `/about`, because an old link in your notes should not break. The
prefix only matches whole segments: `/repo-old` is not `/repo`.

## Checklist before publishing

1. `base_url` correct for the target.
2. Every internal `href`/`src` goes through `url()`.
3. Build opened from a server, not through `file://`.
4. A missing route shows your `404.html`.
5. A collection page (`/posts/something`) opens without `.html`.
6. CSS and images load with the prefix.

Six items. Five minutes. It avoids the message "why is the site without style?".
