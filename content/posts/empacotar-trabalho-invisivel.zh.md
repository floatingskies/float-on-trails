---
title: "打包是没人看见的工作"
date: "2026-11-30"
leitura: 6
tags: [linux, debian, 打包, 分发]
summary: "Arcana Linux、Floatfin 和 dotfiles：项目里不出现在截图上的部分，却决定它能否装到别人的机器上。"
---

软件项目有一个没人谈的阶段：让它能装上。这个阶段把"看做了什么"和"看你能用什么"
分开。

今年我花了很多时间在那里。

## Arcana Linux

Arcana 是给老的 64 位 PC 的桌面：Debian sid 加上为 `x86-64-v2` 重建的 PikaOS
软件包。

这个细节就是整个项目。PikaOS 为 `x86-64-v3` 编译，需要 AVX2、FMA 和 BMI。Intel
Sandy Bridge 没有。程序启动就死在 `SIGILL`，对只想打开浏览器的人来说这是最难懂
的错误。

所以 Arcana 把每个包重建为 v2，安装前检查 CPU，碰到磁盘之前就停下。它用
Calamares，UEFI 和 BIOS 的 GRUB，有自己的身份：名字、标志、颜色、壁纸。PikaOS
的包连同它的许可证留在那里。

第一次登录后，`arcana-welcome` 更新、安装软件、配置 Flathub 并显示帮助。一次。
就这些。

每次 push 之前：

```bash
v2/ci/preflight.sh
```

脚本检查品牌、配方、壁纸和我忘掉的一堆东西。检查脚本不是官僚，是记忆。

## Floatfin

Floatfin 是另一端：Fedora 原子镜像，Budgie 和 MacBook 版本，狐狸标志和叫 `float`
的命令行。想法和 Arcana 一样，基础不同：更新不会坏的系统，有不是只换个主题的身份。

原子镜像改变逻辑。你不是原地修系统，而是生成另一个镜像。对别人的机器很好，对开发
的人很烦。我接受了这个交易。

## Dotfiles 和 NixOS

我也把桌面配置放在 Nix 里：`kde-nix`、`swayhome-nix` 和 `omadeb-dotfiles`，最后
一个在 Debian GNOME 上装 Tokyo Night 桌面，不用 `sudo`。

Nix 解决可复现，也收学习曲线的费。从零写配置很容易。解释为什么能跑才是工作。

## 打包教了什么

- **用户不读日志。** 安装失败时，消息要说该做什么，而不是行在哪。
- **依赖是契约。** 更新一个库可能弄坏你永远不会见的人的机器。
- **在老硬件上测试是必须的。** 模拟器不会给出真正的 `SIGILL`。
- **文档是包的一部分。** 没有安装页面，对刚到的人来说项目不存在。

关于 glibc、ABI 和 CPU，我从构建日志里学到的比任何课都多。不漂亮，但有用。

## 一个看法

发行版不是有名字的壁纸。它是关于什么会坏、为谁坏、用什么错误信息的决定。只换主题
就叫发行版的人在做一个主题——这也没问题，但是另一份工作。

看不见的工作是我想继续做的。做好了没人会注意。这正是重点。

仓库：
[Arcana](https://github.com/floatingskies/arcana-linux)、
[Floatfin](https://github.com/floatingskies/floatfin)、
[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles)。
