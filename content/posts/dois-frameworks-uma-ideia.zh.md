---
title: "两个框架，一个想法：Trails 和 Rush"
date: "2026-12-12"
leitura: 7
tags: [python, rust, 静态网站, 软件设计]
summary: "同一个框架我写了两次，Python 和 Rust。变的是语言。不变的是这个想法：网站不需要配置就能存在。"
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

每个个人项目都从一点恼火开始。我的恼火是看到别人为了发布三段话的页面，装了四个
工具、两个配置文件和一个插件文件夹。

于是我写了两个框架。不是因为世界需要再多两个，而是因为我需要明白把一切拿走之后
还剩什么。结果是 Python 的 **Trails** 和 Rust 的 **Rush**。同一个设计，不同的
语言，彼此零依赖。

## 对两者都有效的规则

网站是一个带约定的文件夹：

```
config/routes.toml     路由、标题、base_url
app/controllers/       每条路由一个文件：哪个 view、哪些数据
app/models/            集合的定义
app/views/             布局、片段、页面
content/               带 front matter 的 Markdown
public/                原样复制的资源
dist/                  构建输出
```

`init` 写这些。`serve` 显示。`build` 导出。三个命令和一棵目录树。用过 Rails 的人
会认出来：文件名就是配置。

## 静态生成器必须解决的问题

不是生成 HTML。任何循环都能做。难的是网站离开 `localhost` 之后坏掉的地方：

1. **子路径。** `user.github.io/repo/` 不是 `/`。每个链接、CSS 和图片都需要前缀。
   在每个模板里手写，是部署后网站坏掉的第一大原因。
2. **预览和构建一致。** 如果本地服务器解析一条路由，构建却写另一条，你测的是一个，
   发的是另一个。
3. **干净的 URL。** `/posts/hello` 要能在没有 `.html`、没有聪明服务器的情况下工作。
   无聊的答案：`dist/posts/hello/index.html`。
4. **错误页面。** 静态网站没有通配路由。根上没有 `404.html`，访客看到的是托管商的
   通用画面。

两个框架用同样的方式解决这四点。`url()` 应用 `base_url`。`serve` 和 `build` 用
同一个渲染器。每条路由变成带 `index.html` 的文件夹。`build` 总是写 `404.html`。

## 不同的地方

只有语言，以及语言强加的东西。

在 Python 里，`trails` 是小小的包：`jinja2`、`markdown`、`pyyaml`。服务器是标准库
的 `http.server`。安装是 `pip install -e .`。

在 Rust 里，`rush` 是一个二进制：`minijinja`、`pulldown-cmark`、`tiny_http`、
`toml`、`serde`。安装是 `cargo install --path .`。没有要带上的运行时。

其余是概念的复制：相同的控制器字段、相同的模型格式、相同的构建提醒。这是故意的。
学了其中一个的人能读另一个。

## 写两次学到的事

**第一：** 有时重复是正确的选择。我试着想象一个共享的内核，它变成两种语言都不想要
的兼容层。每个框架都保持独立，有自己的脚手架和测试。

**第二：** 提醒比错误更有价值。标成 `dynamic_only` 的路由不能变成文件。框架不
失败构建，而是提醒静态托管会用 404 回答。因为一个搜索页面就让所有东西报错，是
不友好的。

**第三：** `base_url` 是出现最多、文档最少的问题。这个博客有一篇只为它。

## 没放进去的

故意的：分页、自动标签、RSS、草稿、搜索。这些都能用模型和 view 做到。公开都不
需要它们。想什么都做的生成器会变成 CMS，而 CMS 需要数据库、面板和维护。

你读的这个博客跑在 Trails 上，有七篇文章、一个项目目录和两个 Markdown 集合。
整个构建不到一秒。

如果目标是发布文字，这就够了。
