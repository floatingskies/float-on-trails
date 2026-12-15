---
title: "Pages without broken links: the base_url problem"
date: "2026-11-20"
leitura: 5
tags: [deploy, github pages, gitlab pages, web]
summary: "The site works locally, breaks on deploy and nobody knows why. It is almost always the same detail: the site does not live at the root."
---

There is a bug that shows up on almost every static site at its first deploy:

> "It works locally. On GitHub Pages, the CSS is gone."

It is not cache, not Jekyll, not the browser. It is the path.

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
`https://user.github.io/repo/assets/style.css`. Error 404: the page opens
without style and every link goes to the wrong place.

## The wrong fix

The temptation is to write the prefix by hand:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

That works until the first day you run the site locally, rename the repository
or move to your own domain. Then you edit twenty files and miss three.

## The right fix

One function and one setting:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/about') }}">About</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

The template does not know where the site lives, and it does not need to.
`url()` adds the prefix. In my generators it follows four rules:

- The prefix always starts with a slash and never ends with one: `repo/` and
  `repo` become `/repo`.
- External links (`https://`, `mailto:`, `#anchor`) pass through untouched.
- `?query` and `#hash` survive.
- Repeated slashes are collapsed into one.

## In CI, without editing files

A project repository and a user site run the same code. So `base_url` has to
come from the environment:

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

One workflow then serves every repository, and nobody forgets to change the
prefix.

## The preview has to match

If the build uses `/repo`, the local server must do the same:

```bash
trails serve --base-url /repo
```

The server sends `/` to `/repo/` and resolves `/repo/about` as `/about`. It
also accepts plain `/about`, because an old link in your notes should not
break. And the prefix only matches a whole segment: `/repo-old` is not `/repo`.

## Checklist before publishing

1. `base_url` is right for the destination.
2. Every internal `href` and `src` goes through `url()`.
3. The build was opened from a server, not from `file://`.
4. A missing route shows your `404.html`.
5. A collection page (`/posts/something`) opens without `.html`.
6. CSS and images load with the prefix.

Six items, five minutes. That is what avoids the question "why does the site
have no style?".
