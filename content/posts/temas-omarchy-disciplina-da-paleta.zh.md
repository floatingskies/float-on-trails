---
title: "Omarchy 主题：配色的纪律"
date: "2026-12-08"
leitura: 5
tags: [linux, 设计, omarchy, 主题]
summary: "八套已发布主题和一条适用于所有的规则：强调色决定其余一切。关于配色、对比度、壁纸和分发。"
---

发布一套主题很容易。发布八套在系统更新后还能用的，是另一回事。这篇文章讲截
图里看不见的部分。

## 今天有的

- **Quatre** — 被 Quatre 的青柠绿照亮的 Tokyo Night。
- **Jellypine Night** — Tokyo Night、Rosé Pine 和 Jellybeans 放进一个配色。
- **MangoPi** — 浅色、Material Design 2、芒果色。
- **Aqua Ink** — 浅色、Aqua 的光和漫画墨水。
- **Breath of the Wild** — Hyrule 的夜和 Sheikah 的青。
- **Adventure Time** — 深色，基于 Gogh 已经整理过的配色。
- **Tokyo Night ++** — 基础版本，调了对比度。
- **Omakase** — Golden Tails 壁纸上的 macOS Sequoia 颜色。

每套都有 `preview.png`、写下来的配色和安装命令。全部从一份 `colors.toml`
生成，不是十个手改的文件。

## 单色规则

好看的主题和好用的主题之间的区别，是强调色的纪律。主题有十种颜色，但只有
一种决定焦点：链接、光标、选中的标签、按钮。其余给上下文。

两种颜色抢眼睛，界面就吵。没有一种抢，界面就死。正确的是一种很少出现、但总
在正确位置的颜色。

然后是无聊的规则：

- **对比度。** 背景上的文字要达到能读的标准，不是“在我的好显示器上看得见”。
- **带温度的灰色。** 蓝色上的纯灰看起来脏。Quatre 和 Jellypine 的背景不是
  同一种黑。
- **应用之间一致。** 主题不只是终端：还有 Neovim、VS Code、btop、shell、启动
  画面。全部来自 `colors.toml`，否则第三周就坏。

## 壁纸不是装饰

我把壁纸当作主题的一部分。Breath of the Wild 有八张，每种游戏气氛一张。
Aqua Ink 有四张会动的。Adventure Time 有一对在白天和夜晚之间切换。

同时，好看但对比度差的壁纸会毁掉主题。如果终端文字在图上消失，主题就错了。

## 角色和许可

好几套主题提到角色：Quatre、Link、Jake 和 Finn。我用的是颜色和引用，不是别人
的美术。壁纸是为主题做的，许可清楚，角色名字是灵感，不是官方产品。这不是无
聊的法律细节：它让主题能继续公开。

## 分发就是主题

```bash
omarchy theme install https://github.com/floatingskies/omarchy-jellypine-night-theme
omarchy theme set "Jellypine Night"
omarchy theme update
```

没有这条路，主题就是从视频里复制、再也不会更新的文件夹。有了它，主题进入人
们的生活。其余是结果。

## 我还想要的

- 一个索引，列出所有主题和实际大小的预览。
- CI 里自动检查对比度。
- 一套真正在 GTK 应用里也能用的浅色主题，不只是终端。

在那之前，仓库都在 [GitHub](https://github.com/floatingskies)。
