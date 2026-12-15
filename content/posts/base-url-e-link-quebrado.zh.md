---
title: "没有坏链接的 Pages：base_url 问题"
date: "2026-11-20"
leitura: 5
tags: [deploy, github pages, gitlab pages, web]
summary: "本地能跑，部署就坏，没人知道为什么。几乎总是同一个细节：网站不住在根目录。"
---

几乎每个静态网站第一次部署时都会遇到这个 bug：

> “本地正常。到了 GitHub Pages，CSS 没了。”

不是缓存，不是 Jekyll，也不是浏览器。是路径。

## 网站真正住在哪里

| 位置 | 公开地址 | 基础路径 |
| --- | --- | --- |
| 本地预览 | `http://127.0.0.1:4000/` | `/` |
| GitHub 项目 | `https://user.github.io/repo/` | `/repo` |
| GitLab 项目 | `https://user.gitlab.io/repo/` | `/repo` |
| GitHub 用户站 | `https://user.github.io/` | `/` |
| 自己的域名 | `https://mysite.com/` | `/` |

如果 HTML 写着 `href="/assets/style.css"`，浏览器会去要
`https://user.github.io/assets/style.css`。文件其实在
`https://user.github.io/repo/assets/style.css`。结果 404：页面没有样式，所有
链接都指向错误的地方。

## 错误的修法

很多人会手写前缀：

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

这能撑到你在本地运行、改仓库名或换自己域名的第一天。到时候你要改二十个
文件，还会漏掉三个。

## 正确的修法

一个函数加一个配置：

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/about') }}">About</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

模板不知道网站住在哪里，也不需要知道。`url()` 会加上前缀。在我的生成器里，
它遵守四条规则：

- 前缀总以斜杠开头，永不以斜杠结尾：`repo/` 和 `repo` 都变成 `/repo`。
- 外部链接（`https://`、`mailto:`、`#anchor`）原样通过。
- `?query` 和 `#hash` 会保留。
- 重复的斜杠合成一个。

## 在 CI 里，不改文件

项目仓库和用户站跑同一份代码。所以 `base_url` 必须从环境里来：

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

这样一份 workflow 能服务所有仓库，也没人会忘记改前缀。

## 预览也要一样

如果构建用 `/repo`，本地服务器也要这样做：

```bash
trails serve --base-url /repo
```

服务器把 `/` 送到 `/repo/`，把 `/repo/about` 解析成 `/about`。它也接受单独的
`/about`，因为笔记里的旧链接不该坏。前缀只按完整路径段匹配：`/repo-old`
不是 `/repo`。

## 发布前的清单

1. `base_url` 和目标一致。
2. 所有内部的 `href` 和 `src` 都经过 `url()`。
3. 构建是通过服务器打开的，不是 `file://`。
4. 不存在的路由显示你的 `404.html`。
5. 集合页面（`/posts/something`）不用 `.html` 也能打开。
6. CSS 和图片带前缀加载。

六项，五分钟。这样就不会再有人问“为什么网站没有样式？”。
