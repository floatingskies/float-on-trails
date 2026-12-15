---
title: "我最近在做什么：2026 年 12 月"
date: "2026-12-13"
leitura: 5
tags: [个人, 项目, 总结]
summary: "框架、主题、终端电台和不要账号的工具。没人要求我做什么时，我怎样工作的画像。"
---

这周有人问我整天在做什么。短答案是“电脑的事”。长答案就是这篇文章。

我成串地做东西。不是急，是我就这样想：一个想法拉出下一个，每个小项目解决
下一个的一部分。十二月是收尾的月份：我完成了开了几个月的东西，开始的新东西
比想做的少。

## 框架

花时间最多的是
[Trails & Rush](https://github.com/floatingskies/trails-and-rush)。想法简单又
固执：网站是有约定的文件夹，不是一堆配置。同样的设计在 Python 和 Rust 里各有
一份，因为我想证明这个想法不依赖语言。后来
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone) 成了第三个
成员。

这个月指南多了六种语言、sitemap、`robots.txt` 和草稿。我也改了开发服务器：
它现在发安全头，不再假装是生产服务器。小细节，但正是它把“在我机器上能跑”
和“我信它”分开。

没人看见的部分：我在认为工作完成之前先写文档。如果一个决定不能用三段话解释
清楚，那这个决定还是错的。

## 主题

我发布了一组 Omarchy 主题：Aqua Ink、Jellypine Night、MangoPi、Quatre、
Breath of the Wild、Tokyo Night++、Adventure Time 和 Omakase。每一套都从一个
配色和一条规则开始：一个强调色、足够的对比度，全部从 `colors.toml` 生成。

主题是设计，也是分发。只存在于截图里的漂亮主题一周就死。所以每个仓库都有
安装、预览和更新命令。Linux Mint 27 的 Cinnamon 6.8 的四套主题也出来了。

## 电台

最新的项目是 [Mangoamp](https://github.com/floatingskies/mangoamp)：给终端用的
Go 电台。我写东西时它整天开着。有 ON AIR 画面、跳动的频谱和当前曲目的滚动
条。从 14 个频道开始，现在有 44 个、播放列表、七套主题和通过套接字改的音量。
做它是因为我想要不用开浏览器、不用登录、也不用为 128 kbps 装一个 300 MB 的
Electron 应用就能听的音乐。

## 工具和实验室

[Float Suite](https://floatingskies.github.io/float-suite/) 长得比我计划的大。
它成了给创作和学术用的网页工具箱：文字、图片、笔记、计算和节拍。不要账号、
不要云、不要追踪。输入的东西留在浏览器里。

打包的工作放在 [Float Labs](https://github.com/float-labs-devel)，我的 GitHub
组织。现在在用的是 Floatblue，带 GNOME、GTK4 应用和 `yogurt` 命令行的 Fedora
Atomic 镜像。这是无聊又必需的部分：让系统能装上，并在别人的机器上继续工作。

## 没做的

没做的事的诚实清单：

- 没写答应自己的分页文章。
- 没做完 Surfn 的地图编辑器。
- 没修十月坏掉的备份脚本。
- 没回完 Float Suite 的所有 issue。我会回。

我在 IFRO 的信息技术和高中一体化课程的最后一年，面授，马上毕业：我直接通过
了。之后我想继续读 ADS，系统分析与开发。面授的日程缩短了我读 issue、在凌晨
测构建的时间，我知道那段时间是暂时的。所以我写文档：没时间的下一个我需要它。

## 串起一切的线

看这张清单，模式很清楚：我做不要求许可的工具。不要账号、不要订阅、不要遥测、
中间不要服务器。软件在人自己的机器上跑，数据留在那里。

这不是对公司的十字军。这是成本的选择。每个登录都是一扇会关的门；每个服务器
都是会结束的账号。一个静态文件夹和一个小二进制，比创造它们的商业模式活得
更久。

想跟着看的话，仓库都在 [GitHub](https://github.com/floatingskies)。下一篇应该
写 Mangoamp；它值得一篇自己的文章。
