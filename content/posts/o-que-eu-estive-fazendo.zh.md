---
title: "新项目与我最近在做的事"
date: "2026-12-14"
leitura: 5
tags: [personal, projects, lua, linux]
summary: "一个 Niri 外壳、第三个 Lua 框架、更稳的 Float Suite 和更大的 Mangoamp。"
---

上次总结之后我没有停下。我完成了做到一半的东西，开始了两个新项目，也花了
很多时间修已有的东西。

## Amriel shell

[Amriel shell](https://github.com/floatingskies/amriel-shell) 是 Niri 和
Noctalia 桌面的 dotfiles。我最喜欢的是 Luau 插件：它在 Noctalia 里画出菜单、
设置面板和快捷键列表，不需要额外的 GTK 应用。它有明暗主题、调色板、四个方向
的 dock、模糊和圆角预设，以及 BR-ABNT2 键盘。

## Lua on Moonstone

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) 迎来了第三位
成员：[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone)。
它是一个运行在 Lua 5.4 上、没有依赖的脚本。它读取
`config/routes.toml`，解析 Markdown 和 front matter，渲染带继承和块的模板，
处理 `base_url`，生成 sitemap、feed 和 `404.html`，命令有 `init`、
`generate`、`serve` 和 `build`。

现在每个框架都有自己的仓库：
[rust-on-rush](https://github.com/floatingskies/rust-on-rush)、
[python-on-trails](https://github.com/floatingskies/python-on-trails) 和
[lua-on-moonstone](https://github.com/floatingskies/lua-on-moonstone)。

## Float Suite 与 Mangoamp

[Float Suite](https://github.com/floatingskies/float-suite) 到了 5.4.1，加入了
MangoLoops、工作区配置和一批修复：写着"三个工具"的旧文案、多余的 CSS 括号、
卡片上的旧版本号，以及过期的 lockfile。

[Mangoamp](https://github.com/floatingskies/mangoamp) 从 14 个电台增加到 44 个，
有播放列表、七套主题，以及从壁纸生成的调色板。

所有仓库都在
[GitHub](https://github.com/floatingskies)。
