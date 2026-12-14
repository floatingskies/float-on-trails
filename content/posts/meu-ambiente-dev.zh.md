---
title: "我的开发环境：Omarchy、Go 和两个框架"
date: "2026-12-13"
leitura: 7
tags: [linux, omarchy, go, python, rust, 环境]
summary: "我机器上跑的东西：Omarchy、为小二进制的 Go、为快速修改的 Python、为信任构建的 Rust。还有我真正在用的主题。"
---

每个写程序的人都有环境。我的环境比看起来更不原创，也比看起来更做了决定。这篇文章
是它的画像。

## 系统：Omarchy

我在 Omarchy 上工作，Arch 加 Hyprland。不是为了新鲜，是为了改一件事不用重启整个
世界的速度。我整天用这个桌面，所以它必须可预测、轻。

这不代表我待在一个桌面上。我试发行版是因为喜欢实验。也因为，我承认，有点受虐：
在一个会坏掉的安装上花一下午，比读一下午手册学到更多。我的
[distro-journal](https://github.com/floatingskies/distro-journal) 就是为此：
记下每个发行版里什么能用，不重复同样的错。

目前用得最多的三个主题：

| 主题 | 原因 |
| --- | --- |
| **Breath of the Wild** | 海拉鲁的夜、羊皮纸的字、希卡青色。凌晨看起来不那么累。 |
| **Adventure Time** | Ooo 的靛蓝、暖奶油色、Jake 的黄。清单里最明快的。 |
| **Floatiki Aero** | 磨砂玻璃、teal 背景、aqua 强调色。在 Hyprland 里做的 Frutiger Aero 怀旧。 |

三个都出自一个 `colors.toml`，生成终端、Neovim、VS Code、btop 和 shell。换主题是
因为一天的心情变了，不是因为截图好看。

## 语言，以及每个做什么

我日常用三种语言，每种都有清楚的角色。

| 语言 | 用途 | 原因 |
| --- | --- | --- |
| **Go** | 小、一直开着的二进制 | 编译快、不用运行时、毫秒就开。Mangoamp 就是。 |
| **Python** | 改完马上看 | Python on Trails 每次请求都读项目。模板变了，页面重载。 |
| **Rust** | 我信得过的构建 | Rush 编译成一个二进制。发布前 `cargo test` 和 `clippy`。 |

### Go

Go 从 Mangoamp 的门进来。我想要一个整天开着又不吃内存的电台播放器。我因为错误的
理由喜欢上这门语言：它一点魔法都没有，而这正是优点。明确的错误处理，没有藏起来的
异常，没有框架的花招。

### Python on Trails

Python 是我写得最快的地方。4000 端口上 `trails serve`，保存，按 F5。写文字或试
布局的时候，我不想等编译。

你读的这个博客就是用它做的。

### Rust on Rush

Rust 是给需要长久的东西。同一个框架在 Rust 里也有，同样的约定，网站指南在 CI 里
用它构建。循环是：

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

前三个过了，我就信最后一个产出的东西。

## 环境的其余部分

桌面配置在 Nix 里：`kde-nix` 给 KDE，`swayhome-nix` 给 NixOS 加 Sway。
`omadeb-dotfiles` 在 Debian GNOME 上装 Tokyo Night 桌面，不用 `sudo`，给不是我
的机器用。

除此之外：终端、`git` 和一个编辑器。我没有十个工具的一堆。动的零件越少，周五坏的
东西越少。

## 让心静下来的音乐

我听着音乐工作。这不是生活方式偏好，是需求：我是自闭症，持续的声音帮我把脑子
安静下来，把焦点留在一件事上。对我来说，安静是内部的噪音。

所以有 Mangoamp。Lofi、ambient、synthwave、chiptune。没有广告，没有登录，没有
算法替我决定。一个频道列表和一个播放键。对的音乐不改变我做的事，它让我能做。

## 一天的样子

1. 打开终端和 Mangoamp。
2. 选一个频道。
3. 读 issue，打开项目。
4. `serve`、改、试。
5. commit 之前 `cargo test`。
6. 写下刚做的事的文档。

没有会议。有自己的打断，因为一个想法拉出下一个。环境是故意无聊的：它存在是为了
我不去想它。

想抄点什么的话，仓库都在
[GitHub](https://github.com/floatingskies)。主题我换。流程不换。
