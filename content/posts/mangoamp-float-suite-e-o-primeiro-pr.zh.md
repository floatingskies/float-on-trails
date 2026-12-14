---
title: "Mangoamp, Float Suite 和来自外部的第一个 PR"
date: "2026-12-14"
leitura: 6
tags: [go, web, terminal, 工具]
summary: "终端电台有了主题、44 个电台和一个网站。Float Suite 有了工作区配置文件和 MangoLoops。还有别人发来的第一个拉取请求。"
---

十二月是收尾的一个月。我完成了做到一半的功能，发布了 Mangoamp 的网站，
也把整个博客翻译了。但最让我记住的部分不是我写的：是我某个项目收到的
第一个外部拉取请求。

## 不是我的 PR

[narayanls](https://github.com/narayanls) 给 Mangoamp 发来了
[PR #1](https://github.com/floatingskies/mangoamp/pull/1)。这不是改一个逗号。
这是一整套主题系统。

她交付的内容：

- **七个现成主题：** `mango`、`wallpaper`、`terminal`、`catppuccin`、
  `gruvbox`、`nord` 和 `tokyo-night`。每个都有浅色和深色两半。
- **用 JSON 写自己的主题**，放在 `~/.config/mangoamp/themes/`。一个主题
  继承另一个，只改它点名的颜色。
- **`wallpaper` 主题**，用 CIE Lab 里的 k-means 从桌面壁纸取调色板，图片
  变了就重新上色。
- **壁纸检测：** Omarchy、swww、hyprpaper、pywal、wallust、GNOME、
  Cinnamon、Budgie、KDE、XFCE、feh、nitrogen、macOS 和 Windows。
- **校验：** 错误的颜色和未知的角色会被拒绝，并给出清楚的提示。坏文件被
  跳过，其他主题照常加载。

还有：没有新依赖，`go.mod` 没动，README 更新了，`--doctor` 会显示当前
主题。我读了、跑了，当天就合并了。

## 审查别人的 PR 学到的事

**好的 PR 自己会解释。** PR 正文写了改了什么、为什么、边界在哪里。审查
变成了测试，不是考古。

**文档是代码的一部分。** 因为主题格式写在 README 里，我不用问任何关于
JSON 的问题。

**设计撑住了。** Mangoamp 本来就把屏幕状态和音频分开。主题作为又一层
进来，没有碰播放器。一个大功能进来而不弄坏其他部分，说明设计是对的。

**看得见的错误比沉默的错误好。** 颜色无效的主题被跳过并报告。程序不会
半漂亮又不出声。

她的名字在贡献者列表里，默认主题没有变。这是这个月最好的部分：看到
别人不用问我，就能使用并改变这个程序。

## Mangoamp：44 个电台和一个网站

电台长大了。**30 个 SomaFM 电台**加入，列表从 14 个变成 **44 个频道**。
有摇滚、民谣、金属、爵士、灵魂、雷鬼、波萨诺瓦、蒸汽波，还有深夜的
氛围音乐房间。

每个电台有了自己的颜色，所以任何主题下列表都能看清。

```sh
mangoamp folk-forward
mangoamp --list
```

播放列表现在存在磁盘上：每个电台最后 80 首歌写进 `playlist.json`。
关掉程序不再清掉放过的歌。

Mangoamp 还有了网站：<https://floatingskies.github.io/mangoamp>。它用
**Rust on Rush** 构建，和这个博客是同一个框架。CI 先克隆 Trails & Rush
并编译 `rush`，再构建网站，所以用的是当天的版本，不是旧包。

发布流程也变了。打标签发布稳定版。推送到 `main` 和周六的一次运行发布
预览版。共六个包，安装器会核对校验和。当前版本是 v0.3.1。

## Float Suite：工作区配置文件和 MangoLoops

Float Suite 有了**工作区配置文件**。你选一个已经熟悉的软件，界面就变：

| 应用 | 配置文件 |
| --- | --- |
| Inkling | Photoshop、Photopea、Paint.NET、Illustrator、Inkscape |
| Thesis | Word、Google Docs、LibreOffice Writer |
| Notebase | Notion、Obsidian |
| MangoLoops | FL Studio |

配置文件改变面板、快捷键和密度。不改文档。这周配置文件还开始跟随主题，
并且有了真正的布局，不只是藏按钮。

**MangoLoops** 是新应用，也是套件里的第五个：一个节拍工作室，有步进
音序器、钢琴卷帘、播放列表和混音器。导出 WAV，工程留在你的设备上。
灵感来自 FL Studio，连屏幕的暗色也一样。

我还修了 Thesis：导出时的脚注、分页对齐、转义不对的引号，以及离开引用
后卡住的输入位置。

一切仍然没有账号、没有云、没有服务器。代价是备份靠你自己。好处是没人
需要信任我来保存一段文字。

## 十二月的其余部分

在 **Trails & Rush** 里，两个实现又一致了：按语言的路由、翻译文件、
订阅源、分页、标签页、增量构建和实时重载。每篇内容现在可以有一种语言
一个文件，缺翻译时构建使用原文。

正因为这样，这个博客才有六种语言，每种 17 篇文章。我还写了 Arch 和
Hyprland 的四个 TUI —— packages、services、keybinds 和 snapshots ——
并改进了 Quiet 的拦截规则。

Float Suite 还有 Dependabot 的依赖 PR 开着。我还没合并，也不会假装合并了。

## 我带走的东西

一个小项目，在别人能改它的时候才算站住。narayanls 的 PR 是 Mangoamp
到现在最诚实的测试。

如果你用这些程序，觉得缺了什么，就开一个 issue。写清楚系统和发生了什么。
如果你会改代码，就发 PR。最坏的情况是我请你改一下，那是对话，不是关门。

谢谢你，narayanls。
