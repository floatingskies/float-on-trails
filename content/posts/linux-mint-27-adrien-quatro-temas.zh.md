---
title: "Linux Mint 27：传统桌面、Wayland 和四套主题"
date: "2026-12-15"
leitura: 6
tags: [linux, mint, 主题, wayland]
summary: "我离开了 CachyOS，换到了仍在测试版的 Linux Mint 27“Adrien”。Cinnamon 6.8 带来真正的 Wayland、不用每周修补的传统桌面，以及四套基于其他系统的新主题。"
---

我离开了 CachyOS。现在的系统是 **Linux Mint 27“Adrien”**，还在测试阶段。
这不是跟风：我想要一个不用每周修补的桌面，而 Cinnamon 6.8 终于补上了我缺少的
东西。

## Mint 27 是什么

Linux Mint 27 从十一月底开始测试，基于 Ubuntu 26.04 LTS 和内核 7.0。重点是
Cinnamon 6.8，同时也有 Xfce 和 MATE 版本。它是长期支持版本，支持到 2031 年，
稳定版计划在圣诞节前后发布。

测试版就是测试版。Mint 团队自己建议在另一台机器或虚拟机里试用，我也知道风险。
但已经能用的部分足够好，让我愿意留下来。

## 传统桌面、现代、还有 Wayland

Mint 一直是传统桌面的家：底部面板、应用菜单、窗口列表、桌面图标。不会重新
发明你使用电脑的方式。不同的是，现在它和现代技术一起工作。

在 Cinnamon 6.8 里，**Wayland 会话不再是实验性的**。3D 加速、HiDPI 屏幕上的
分数缩放、键盘布局、输入法（IBus 和 Fcitx5），以及跟随手指的一对一触摸手势。
还有新的锁屏和屏保，每台显示器可以有自己的壁纸。X11 仍是默认会话，这是一个
诚实的选择：需要稳定就用 X11，想要未来就在登录时选 Wayland。

这正是我想要的组合：一个我能完全理解的桌面，为普通人设计的界面，还有不折腾
的 Wayland。

## 四套主题，四种系统

借这次换系统，我完成了一个停下的项目：**四套 Cinnamon 6.8 主题**，每一套都
基于不同的操作系统。它们是真正的主题，不是壁纸。会改变窗口、面板、按钮、菜单、
GTK 3.24、GTK 4（浅色和深色）以及 libadwaita 1.5、1.7 和 1.9。

| 主题 | 来源 | 特点 |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | 细条纹、蓝色凝胶按钮、糖果圆点和玻璃窗口 |
| **OS X Yosemite** | OS X 10.10 | 扁平轻巧、半透明栏和 #2975E9 蓝色 |
| **Unity 7** | Ubuntu | 深色面板、左侧启动器和 Ubuntu 橙色 |
| **Windows Vista** | Windows Vista | Aero 玻璃、深青色边框和发亮的按钮 |

安装很简单：下载发布版 zip 解压到 `~/.themes`，或者直接把仓库克隆到那里。
然后在“设置 → 主题”里选择。因为 Mint 27 用的就是 Cinnamon 6.8，四套主题都能
正常显示。

## 示例

我做了一个页面，实时展示这四套主题：点击标签，就能看到只用 CSS 搭出的面板、
窗口和按钮，没有图片，也没有 JavaScript。

- 示例：[floatingskies.github.io/float-on-trails/temas](https://floatingskies.github.io/float-on-trails/temas)
- 代码：[OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)、
  [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)、
  [Unity 7](https://github.com/floatingskies/Unity-7)、
  [Windows Vista](https://github.com/floatingskies/Windows-Vista)

博客也换了新装：这个页面现在使用受 Aqua 启发的样式，有细条纹、凝胶按钮和蓝色
栏。它和 Leopard 主题是同一个想法，只是搬到了网页上。

## 我的决定

Mint 27 留下了。桌面可预测，Wayland 能用，主题是我的。年底稳定版发布后，我会
直接更新，不改动这里已有的东西。

四种系统，四套主题，一个桌面。
