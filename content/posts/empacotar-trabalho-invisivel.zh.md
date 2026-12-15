---
title: "打包是没人看见的工作"
date: "2026-11-30"
leitura: 5
tags: [linux, fedora, 打包, 分发]
summary: "Floatblue、dotfiles 和原子镜像：项目里不会出现在截图中的部分，却决定它能不能装在别人机器上。"
---

软件里有一个几乎没人谈的步骤：让它能装上。这个步骤把“看我做了什么”和“看你
能用什么”分开。我今年大部分时间都在做它。

## Float Labs 和 Floatblue

[Float Labs](https://github.com/float-labs-devel) 是这项工作所在的实验室。
现在在用的是 **Floatblue**：用 BlueBuild 做的 Fedora Atomic 镜像，带 Bluefin
DX 上的 GNOME、实验室的 GTK4 应用和系统命令行 `yogurt`。Kifloat（KDE
Plasma）和 CoreFloat（服务器）在计划中。

原子镜像改变了逻辑。你不是就地修系统，而是生成另一个镜像。对别人的机器来说
这很好：更新出错，回退就行。对开发者来说更难：测试不在构建结束，而在真机
上结束。我接受了这个交易。

实验室没有公司、没有赞助、没有广告。只有一个维护者和出现的人给的硬件报告。
网站是 [float-labs-devel.github.io](https://float-labs-devel.github.io/)。

## Dotfiles 和 Nix

我也用 Nix 保存桌面配置：`kde-nix`、`swayhome-nix`，以及
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles)。它能在
Debian GNOME 上不用 `sudo` 装好 Tokyo Night 桌面，给不是我自己的机器用。

Nix 解决了可复现，也要付出学习曲线。从头写配置很容易；解释它为什么能工作
才是工作。

## 打包教我的事

- **用户不看日志。** 安装失败时，消息要说什么该做，而不是行号在哪。
- **依赖就是约定。** 更新一个库，可能弄坏你永远不会见到的某个人的机器。
- **老硬件是必须的。** 模拟器不会给出真正的错误；3 到 4 GB 的机器会。
- **文档是包的一部分。** 没有安装页面，对刚来的人来说项目就不存在。

关于内核、驱动和原子更新，我从构建日志学到的比任何课都多。不漂亮，但有用。

## 一个看法

发行版不是有名字的壁纸。它是关于什么会坏、为谁坏、用什么错误消息的决定的
集合。只换主题就把它叫发行版，那是在做主题——这也成立，但是另一份工作。

看不见的工作是我还想继续做的。做得好时，没人会注意。这正是重点。
