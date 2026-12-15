---
title: "Amriel shell 1.6：你的状态栏，你说了算"
date: "2026-12-15"
leitura: 5
tags: [linux, design, 项目]
summary: "可拖放的组件架、两页菜单、健康检查和新的组件。Amriel shell 到了 1.6.1。"
---

[Amriel shell](https://github.com/floatingskies/amriel-shell) 最初只是一个风格
练习：三张参考图、一个用 Noctalia 的 Niri 桌面，以及一个在 shell 内部绘制
一切的 Luau 插件。最近几周它成了我每天在用的东西，1.6.1 版有些值得一说的
改动。

## 组件架

状态栏现在有三个区：**Start**、**Center** 和 **End**。每个区放自己的组件，
组件架（`Mod+Alt+Space`）用标签页一次显示一个区，并显示数量。

最好用的是拖放。抓住一行的把手，放在另外两行之间就能选位置；放到三个区按钮
之一就能一次移过去。喜欢键盘和点击的人仍有箭头，还有一个按钮把组件换到下一个区。

**Add a widget** 打开还不在栏上的组件列表。点一行，组件就进入当前区。
**Reset widgets** 恢复 Amriel 的默认布局，但要再点一次：一次误触不会清掉你的栏。
每个改动立刻保存到 `bar.main.start`、`bar.main.center` 和 `bar.main.end`，
不用重启就出现在栏上。

## 两页菜单

`Mod+Space` 菜单已经变成一堵按钮墙。现在它有两个小页面：**Quick actions**
放日常项（组件、设置、快捷键、应用、截图和会话），**Controls** 放开关、窗口
操作和健康检查。完整应用列表一点就到，在「Browse all apps」下面。

## 新组件

组件架也多了伙伴：

- **Focus timer**：25/5 番茄钟，带进度条。时间在插件重载和 shell 重启后仍在，
  如果 shell 关闭时结束了一轮，它会告诉你。
- **Updates**：统计待更新数量，像 Omarchy 的模块。点击更新，右键再查。
- **Net speed**：上传下载速度和小图表。
- **Daily spark**：每天变化的一句友好话。
- **Media**：从 MPRIS（`playerctl` 或 `gdbus`）、MPD（`mpc`）读取当前曲目，
  都没有时用 Noctalia 的控制。它显示「No media」，而不是从栏上消失。

## Amriel Doctor

`amriel-doctor` 是 shell 的健康检查。它测试 Niri 和 Noctalia 的配置、插件文件
和启用状态、overview 的背景层、媒体工具和日常命令。每项打印 `ok`、`warn` 或
`fail`，遇到严重问题时以错误退出。可以从菜单、设置面板或启动器的 `/am doctor`
打开。

## 安装与安全

一行安装器又能用了：它指向 `main` 分支，但仓库用的是 `master`。还有 Arch 和
CachyOS 的包，用 `makepkg -si` 和 `amriel-install`。

`amriel-blur` 和 `amriel-corners` 改变模糊和圆角，现在先写临时文件。它们对新文件
运行 `niri validate`：检查失败就保留旧配置，并在屏幕上给出原因。坏的预设不会再
让 Niri 没有有效配置。

## 我最喜欢的部分

快捷键面板。它读 `niri/config.kdl`，把每个绑定翻译成平常的话，键位做成小标签。
从 `Mod+Shift+V` 变成「Float or tile the window」，每天少看一次文件。

Amriel shell 仍是小项目：dotfiles、一个插件和几个脚本。这是故意的。想试的话，
仓库在
[github.com/floatingskies/amriel-shell](https://github.com/floatingskies/amriel-shell)，
安装器会处理其余的事。
