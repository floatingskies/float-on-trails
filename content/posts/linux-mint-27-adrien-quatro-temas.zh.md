---
title: "Linux Mint 27：回家"
date: "2026-12-15"
leitura: 9
tags: [linux, mint, 主题, wayland, 个人]
summary: "我和 Mint 22 折腾了一年半。还在测试版的 Mint 27 还给了我一台我愿意用的电脑：传统、现代、有 Wayland，还有四套新主题。"
---

我离开了 CachyOS。现在的系统是 **Linux Mint 27 \"Adrien\"**，还在测试版。
这次换系统不是因为好奇：一年半以来 Mint 22 一直让我头疼，而 Cinnamon 6.8
终于补上了我缺的东西。

## 一年半的 Mint 22

问题不止一个。是很多小问题，每周都会冒出来。更新把东西弄坏，桌面卡顿，我修好
的细节两天后又回来。我喜欢 Mint，但我已经修烦了。

所以我开始试别的东西。CachyOS 快而现代，Niri 教了我很多关于我想怎么用电脑的
事。但我想要一个不用每天搭的桌面。我想回到家，看到一切都在原来的位置。

## Mint 27 是什么

Linux Mint 27 从十一月底开始测试，基于 Ubuntu 26.04 LTS 和内核 7.0。重点是
Cinnamon 6.8，也有 Xfce 和 MATE 版本。这是长期支持版本，支持到 2031 年，稳定
版定在圣诞节前后。

测试版就是测试版。Mint 团队自己也请大家在备用机或虚拟机上测试，我知道风险。
但已经能用的部分已经好到让我想留下。

## 传统、现代、有 Wayland 的桌面

Mint 一直是传统桌面的地方：底部面板、应用菜单、窗口列表、桌面图标。不会重新
发明你用电脑的方式。

在 Cinnamon 6.8 里，**Wayland 会话不再是实验性的**。3D 加速、HiDPI 屏幕的
分数缩放、键盘布局、输入法（IBus 和 Fcitx5）、跟着手指走的触摸手势。还有新的
锁屏和屏保，每个显示器可以有不同的壁纸。X11 仍是默认会话，这是个诚实的选择：
要稳定就留在 X11，想要未来就在登录时选 Wayland。

这就是我找的组合：一个我从头到尾都懂的桌面，为普通人做的外观，还有不折腾的
Wayland。最重要的是，一台重新感觉像新的电脑。它快，能胜任我做的事，也能按
我喜欢的方式改。自定义又变得有趣了，不再是修理的活儿。

## 家的味道

这里面有一部分是记忆。

我三岁开始用电脑，系统是 Windows 7。它是我整个童年的系统。任务栏、Aero
按钮、我老换来换去的壁纸、只为了看一眼就打开的“开始”菜单。Windows 7 我用了
很多年，直到不得不说再见的那天。它老了，世界往前走了，但记忆留下了。

路上也有 Ubuntu。14.04 和 16.04 的 Unity 是我和 Linux 最早的真正接触，我对
它们有好的记忆：左边的栏、图标、站在不一样的东西面前的感觉。

Mint 27 让人想起它们两个，又没有照抄任何一个。它像 Windows 7 那样熟悉，好看
但不张扬，还有我小时候学会的那套桌面逻辑。这不是空洞的怀旧：这是一个我知道
东西在哪里的地方。

我出生于 2008 年 6 月 26 日。2026 年我 18 岁，正站在一个新的开始。很多事变了，
而变化需要稳固的地面。Mint 27 是其中的一部分。Windows 7 和 Unity 的 Ubuntu
的好记忆没有留在过去：它们就是我现在想用电脑的方式，在我搭建人生下一阶段
的时候。

## 四套主题，四种系统

我借这次换系统，做完了一个停下的项目：**四套给 Cinnamon 6.8 的主题**，每套
基于一个不同的操作系统。它们是真正的主题，不是壁纸。会改变窗口、面板、按钮、
菜单、GTK 3.24、GTK 4（浅色和深色）和 libadwaita 1.5、1.7、1.9。

| 主题 | 来源 | 特点 |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | 细条纹、蓝色凝胶按钮、糖果圆点和玻璃窗口 |
| **OS X Yosemite** | OS X 10.10 | 扁平轻巧、半透明栏和 #2975E9 蓝色 |
| **Unity 7** | Ubuntu | 深色面板、左侧启动器和 Ubuntu 橙色 |
| **Windows Vista** | Windows Vista | Aero 玻璃、深青色边框和发亮的按钮 |

安装很简单：下载发布版 zip 解压到 `~/.themes`，或者直接把仓库克隆到那里。
然后在“设置 → 主题”里选择。因为 Mint 27 用的就是 Cinnamon 6.8，四套主题都能
正常显示。

四套主题的代码都在 GitHub 上：

- [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)
- [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)
- [Unity 7](https://github.com/floatingskies/Unity-7)
- [Windows Vista](https://github.com/floatingskies/Windows-Vista)

博客也换了新装：这个页面现在使用受 Aqua 启发的样式，有细条纹、凝胶按钮和蓝色
栏。它和 Leopard 主题是同一个想法，只是搬到了网页上。

## 这阵子做的东西

换系统没有让项目停下来。

[Amriel shell](https://github.com/floatingskies/amriel-shell) 是一个用 dotfiles
搭的 Niri 加 Noctalia 桌面，带一个 Luau 插件，把菜单、设置和快捷键画在栏里。

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) 多了第三个
成员：[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone)。
“网站就是有约定的文件夹”这个想法，现在有 Rust、Python 和 Lua 三个版本。这个
博客用 Python on Trails 生成。

[Float Suite](https://github.com/floatingskies/float-suite) 到了 5.4.1，加入
MangoLoops：一个带步进音序器、钢琴卷帘、播放列表和混音器的节奏工作室。全都
没有账号、没有云、没有服务器。

我还写了 Arch 和 Hyprland 的四个 TUI（packages、services、keybinds 和
snapshots），改进了 Quiet 的规则，也发布了一组 Omarchy 主题。

## Mangoamp：终端电台长大了

[Mangoamp](https://github.com/floatingskies/mangoamp) 起初是终端里的小电台
播放器。现在的版本（v0.3.1）大得多。

- **44 个电台**，SomaFM 的 30 个作为摇滚、民谣、金属、爵士、波萨诺瓦、
  vaporwave 和氛围音乐加入。
- **真正的播放列表**，Winamp 风格：Mangoamp 记下电台报出的曲名，保存电台和
  时间，列表以 `playlist.json` 留在磁盘上。
- **改音量、暂停不用重启流**，因为按键现在通过控制套接字和 `mpv` 说话。
- **七套主题**，其中一套用 CIE Lab 里的 k-means 从壁纸取色。它来自
  [narayanls](https://github.com/narayanls) 的 PR #1，是我项目里第一个来自别人
  的 pull request。
- **TRACK 窗口**、JSON 自定义电台、`--doctor`，以及会检查校验和的安装器。

代码在 [floatingskies/mangoamp](https://github.com/floatingskies/mangoamp)。
如果你在用，觉得少了什么，就开个 issue。

## Float Labs

**Float Labs** 是我在 GitHub 上的组织
[float-labs-devel](https://github.com/float-labs-devel)。这是一个独立实验室，
用来做应用和工具，没有公司、没有赞助、没有广告。

现在在用的是 **Floatblue**：用 BlueBuild 做的 Fedora Atomic 镜像，带 Bluefin
DX 上的 GNOME、实验室的 GTK4 应用（笔记、日历、时钟、计算器、新闻、外观、控制
中心和网页应用），以及系统命令行 `yogurt`。Kifloat（KDE Plasma）和 CoreFloat
（服务器）在计划中。实验室里还有 Float Suite 和其他公开作品。

网站是 [float-labs-devel.github.io](https://float-labs-devel.github.io/)。
一切都在 GitHub 上公开，我会在 issue 里回答。

## 我的决定

Mint 27 留下了。桌面可预测，Wayland 能用，主题是我的，电脑又重新感觉像新的。
年底稳定版发布后，我会直接更新，不改动这里已有的东西。

四种系统，四套主题，一个桌面。还有一段要继续搭建的新生活。
