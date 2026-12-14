---
title: "Omarchy 主题：配色的纪律"
date: "2026-12-08"
leitura: 6
tags: [linux, 设计, omarchy, 主题]
summary: "发布了八个主题，一条对所有主题有效的规则：强调色决定其余。关于配色、对比度、壁纸和分发。"
---

发布一个主题容易。发布八个在系统更新之后还能用的主题是另一回事。这篇文章写的是
截图上不出现的部分。

## 今天有的

- **Quatre** — 被 Quatre 的柠檬绿照亮的 Tokyo Night。
- **Jellypine Night** — Tokyo Night、Rosé Pine 和 Jellybeans 同在一套配色里。
- **MangoPi** — 亮色，Material Design 2，芒果。
- **Aqua Ink** — 亮色，Aqua 的光和漫画的墨。
- **Breath of the Wild** — 海拉鲁的夜和希卡青色。
- **Adventure Time** — 暗色，基于 Gogh 已经整理过的配色。
- **Tokyo Night ++** — 基础，加上对比度调整。
- **Omakase** — Golden Tails 壁纸上的 macOS Sequoia 颜色。

每个都有 `preview.png`、写下来的配色和安装命令。全部由一个 `colors.toml` 生成，
不是十个手工编辑的文件。

## 单色的规则

漂亮主题和可用主题的区别，是强调色的纪律。一个主题有十种颜色，但只有一种决定焦点：
链接、光标、选中的标签、按钮。其他是为语境存在的。

如果两种颜色争视线，界面就吵。如果都不争，就死了。正确的点是一种出现得少、而且
总在对的地方的颜色。

然后是无聊的规则：

- **对比度。** 背景上的文字要在阅读上过关，不是"我的好显示器能看见"。
- **有温度的灰。** 蓝上的纯灰看起来脏。Quatre 和 Jellypine 的背景不是同一种黑。
- **应用之间一致。** 主题不只是终端，还有 Neovim、VS Code、btop、shell、启动画面。
  全部来自 `colors.toml`，否则第三周就坏。

## 壁纸不是装饰

我把壁纸当作主题的一部分。Breath of the Wild 有八张，每个游戏心情一张。Aqua Ink
有四张动态的。Adventure Time 是一对，白天夜里切换。

同时：对比度差的漂亮壁纸毁掉主题。如果终端文字在图上消失，主题就是错的。

## 关于角色和许可

几个主题提到角色：Quatre、Link、Jake 和 Finn。我用颜色和参照，不用第三方的画。
壁纸是为主题做的，许可写清楚，角色名作为灵感出现，不是官方产品。这不是无聊的法律
细节：它让主题能一直发布。

## 分发就是主题

解决一切的命令：

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
```

更新时：

```bash
omarchy theme update
```

没有这条路，主题就是有人从视频里复制、再不更新的文件夹。有它，主题进入那个人的
生活。其余是结果。

## 我还想要的

- 一个包含所有主题和原尺寸预览的索引。
- CI 里的自动对比度检查。
- 一个在 GTK 应用里也真正能用的亮色主题，不只是终端。

同时，仓库在
[GitHub](https://github.com/floatingskies)。
