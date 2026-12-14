---
title: "没有断链的 Pages：base_url 问题"
date: "2026-11-20"
leitura: 6
tags: [deploy, github pages, gitlab pages, web]
summary: "本地能跑，部署就坏，没人知道为什么。几乎总是同一个细节：网站不住在根上。"
---

这是静态网站最常见的错误，也是最难解释的：

> "本地能跑。到了 GitHub Pages，CSS 就没了。"

不是缓存。不是 Jekyll。是路径。

## 网站真正住的地方

| 位置 | 公开 URL | 基础路径 |
| --- | --- | --- |
| 本地预览 | `http://127.0.0.1:4000/` | `/` |
| GitHub，项目站 | `https://user.github.io/repo/` | `/repo` |
| GitLab，项目站 | `https://user.gitlab.io/repo/` | `/repo` |
| GitHub，用户站 | `https://user.github.io/` | `/` |
| 自己的域名 | `https://mysite.com/` | `/` |

如果 HTML 写的是 `href="/assets/style.css"`，浏览器会请求
`https://user.github.io/assets/style.css`。文件却在
`https://user.github.io/repo/assets/style.css`。404。页面没有样式，所有链接都去
错的地方。

## 错误的修法

错误的修法是手写前缀：

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

在你本地运行、改仓库名、换成自己域名之前都能用。然后就改二十个文件，错三个。

## 正确的修法

一个函数，一个配置值：

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">关于我</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

`url()` 加上前缀。模板不知道网站住在哪里，也不需要知道。

我在自己的生成器里实现的规则：

- 前缀总是有开头斜杠，没有结尾斜杠。`repo/` 和 `repo` 都变成 `/repo`。
- 外部链接（`https://`、`mailto:`、`#anchor`）原样通过。
- `?query` 和 `#hash` 保留。
- 重复的斜杠合并。

## 在 CI 里，不改文件

项目仓库和用户站用同一份代码。所以 `base_url` 的值必须来自环境：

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

一个 workflow 服务所有仓库。没人会忘记改前缀。

## 那预览呢？

如果构建用 `/repo`，预览也要模拟：

```bash
trails serve --base-url /repo
```

服务器把 `/` 送到 `/repo/`，把 `/repo/about` 当成 `/about`。它也接受纯 `/about`，
因为笔记里的旧链接不该坏。前缀只按整段匹配：`/repo-old` 不是 `/repo`。

## 发布前的清单

1. 目标对应的 `base_url` 正确。
2. 所有内部 `href`/`src` 都经过 `url()`。
3. 从服务器打开构建，不用 `file://`。
4. 不存在的路由显示你的 `404.html`。
5. 集合页面（`/posts/something`）不带 `.html` 也能打开。
6. CSS 和图片带前缀加载。

六项。五分钟。避免那句"为什么网站没样式？"。
