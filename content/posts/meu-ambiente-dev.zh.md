---
title: "我的开发环境：Mint 27、Go 和两个框架"
date: "2026-12-13"
leitura: 6
tags: [linux, mint, go, python, rust, 环境]
summary: "我机器上跑的东西：Linux Mint 27、为了小体积二进制的 Go、为了快速修改的 Python、为了信任构建的 Rust。还有我真正在用的主题。"
---

每个写程序的人都有自己的环境。我的环境没有看起来那么特别，却比看起来更坚定。
这篇文章是它的画像。

## 系统：Linux Mint 27

我在 **Linux Mint 27 "Adrien"** 的 Cinnamon 6.8 上工作。不是为了新鲜，而是为了
可预测。我整天用桌面，它必须轻，必须按我期待的方式工作，不用我每周修。这个版
本里 Wayland 不再是实验性的，桌面也是我从小就知道的那个。

这不代表我留在一个地方。我喜欢试，所以会试不同的发行版，在一个会坏的安装上
花一下午，比读手册学得多。我的
[distro-journal](https://github.com/floatingskies/distro-journal) 就是为这个：
记下每个系统上什么能用，别再犯同样的错。

我最常用的主题，都是给 Omarchy 和 GTK 的：

| 主题 | 原因 |
| --- | --- |
| **Breath of the Wild** | Hyrule 的夜、羊皮纸文字、Sheikah 的青。天亮时眼睛更舒服。 |
| **Adventure Time** | Ooo 的靛蓝、暖奶油色、Jake 的黄。名单里最开心的。 |
| **Floatiki Aero** | 磨砂玻璃、teal 背景、aqua 点缀。Hyprland 里的 Frutiger Aero 怀旧。 |

三套都从一份 `colors.toml` 生成，驱动终端、Neovim、VS Code、btop 和 shell。
我换主题是因为一天的心情变了，不是因为截图好看。

## 这些语言，各自做什么

| 语言 | 用途 | 原因 |
| --- | --- | --- |
| **Go** | 小而一直开着的二进制 | 编译快、不要运行时、毫秒打开。Mangoamp 就是。 |
| **Python** | 改完马上看 | Python on Trails 每次请求都读项目。改了模板就重载。 |
| **Rust** | 我信任的构建 | Rush 编成一个二进制。发布前跑 `cargo test` 和 `clippy`。 |

### Go

Go 是从 Mangoamp 进来的。我想要一个整天开着也不吃内存的电台播放器。我因为
一个不对的理由喜欢上这门语言：它一点花招都没有，这正是优点。错误写明白，没有
藏起来的异常，没有框架魔法。

### Python on Trails

Python 是我写得最快的地方。`trails serve` 在 4000 端口，保存文件，按 F5。写
文字或试布局时，我不想等编译。你正在读的博客就是用它做的。

### Rust on Rush

Rust 是给要长久用的东西。同一个框架也有 Rust 版，同样的约定，指南在 CI 里用
它构建。流程是：

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

前三个过了，我就相信最后那个生成的东西。

## 环境的其余部分

桌面配置放在 Nix：`kde-nix` 给 KDE，`swayhome-nix` 给带 Sway 的 NixOS。
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles) 能在 Debian
GNOME 上不用 `sudo` 装好 Tokyo Night 桌面，给不是我自己的机器用。

除此之外：终端、`git` 和一个编辑器。我不堆十个工具。活动部件越少，周五坏的东西
越少。

## 让心安静的音乐

我工作时听音乐。这不是生活方式的偏好，是需要。我是自闭症者，持续的声音帮我把
脑子静下来，把注意力放在一件事上。对我来说，安静就是内心的噪音。

所以才有 Mangoamp。lofi、ambient、synthwave、chiptune。没有广告、没有登录、
没有算法替我决定。一个频道列表和一个播放键。对的音乐不改变我做什么；它让我
做得下去。

## 一天的样子

1. 打开终端和 Mangoamp。
2. 选一个频道。
3. 读 issue，打开项目。
4. `serve`、改、测试。
5. 提交前 `cargo test`。
6. 写刚做完的事的文档。

没有会议。会有我自己打断自己，因为一个想法拉出下一个。环境故意很无聊：它存在
是为了让我不用想它。

想抄什么的话，仓库都在 [GitHub](https://github.com/floatingskies)。主题我会换。
流程不换。
