---
title: "给 Arch 和 Hyprland 的四个 TUI：软件包、服务、快捷键和快照"
date: "2026-12-14"
leitura: 7
tags: [go, 终端, linux, arch, 工具]
summary: "四个小的 Go 程序，做我在终端里本来就会做的事：看软件包、看服务、记快捷键、处理快照。"
---

今天一整天我写了四个程序。它们在不同领域做同一件事：把我在终端里本来就会做、但
要背命令的任务，变成能走来走去的列表。

它们是 **packages**、**services**、**keybinds** 和 **snapshots**。这篇文章讲这
四个。

## 四个的共同点

在差别之前，设计是一样的：

- **Go 加 Bubble Tea、Lip Gloss 和 Bubbles。** 一个二进制，毫秒就开。
- **只用 16 色 ANSI。** 程序没有自己的主题，继承终端的。Tokyo Night、
  Catppuccin、Gruvbox、Nord、Pywal，用什么就是什么。
- **同一套按键语法。** `j`/`k` 和方向键移动，`g`/`G` 到开头和结尾，`/` 筛选，
  `R` 重新加载，`Esc` 清除，`q` 退出。
- **改变系统的操作都有确认**，用 `y`/`n`。
- **系统操作走 `pkexec` 或 `sudo`。** 终端让出来输密码，然后马上回来。
- **README 里有现成的 Hyprland 规则**和 Waybar 模块。

学会一个，就学会了四个。

## packages

`packages` 用 `pacman` 列出已装的包，并显示选中包的完整信息。

- `a` 全部，`e` 显式安装的（`-Qe`），`o` 孤包（`-Qdt`），`m` 外来的，也就是
  AUR 的（`-Qm`）。
- `d` 删除选中的包。
- `c` 删孤包并用 `paccache` 清缓存。
- `u` 用 pacman-contrib 的 `checkupdates` 查更新。

这是我手动最多的任务：`pacman -Qdt` 找孤包，`paccache -r` 清理，
`pacman -Qi` 回忆包是哪来的。

## services

`services` 列出 `systemd` 的系统和服务 unit，并在程序里显示选中 unit 的
journal。

失败的 unit 出现在顶部，红色。用户 unit 名字前有 `@`。

- `s`、`x`、`r` 做 start、stop、restart。
- `e` 开关开机启动。
- `J`/`K` 滚动 journal。

用处很简单：有东西停了，我想看日志，又不想开另一个终端再打一次
`journalctl -u`。

## keybinds

`keybinds` 用 `hyprctl binds -j` 读 Hyprland 的可用快捷键，和
`~/.config/hypr/hyprland.conf` 的注释对上，显示成可搜索的表。

`Enter` 用 `hyprctl dispatch` 执行选中的快捷键。

它解决用 Hyprland 的人都知道的事：记住哪个组合开什么，不用打开配置文件去找。

有一个诚实的限制：Hyprland 0.5x 把一部分快捷键报告成带索引参数的 callbacks。它们
出现在表里，但 `Enter` 只显示提醒，不执行。我宁愿提醒，也不装作成功。

## snapshots

`snapshots` 是给 Btrfs 的。它检测 `snapper` 或 `timeshift`，列出快照，可以创建、
删除和看回滚说明。

- `n` 创建快照，会问描述。
- `d` 删除选中的。
- `i` 显示安全的回滚说明。

如果 `snapper` 和 `timeshift` 都没有，屏幕说明该装什么，而不是显示空列表。

## 为什么是 TUI 不是窗口

因为任务本来就在终端里。看 unit 日志的图形应用会是又一个要管的窗口、又一个要配的
主题、又一次更新。

TUI 继承终端主题，一个 Hyprland 键就开：

```ini
bind = SUPER SHIFT, P, exec, foot -a packages -e packages
```

Waybar 也有一个点一下就开的模块。

代价是键盘的学习曲线。得到的是毫秒打开、除了终端什么都不要的程序。

## 安装

四个仓库还是私有的，所以命令用认证过的 GitHub CLI：

```sh
gh api repos/floatingskies/packages/contents/install.sh \
  -H "Accept: application/vnd.github.raw" | sh
```

脚本会下载、用 Go 1.24.2 或更新版本构建，装到 `~/.local/bin`。也可以自己构建：

```sh
make build
make install PREFIX=$HOME/.local
```

依赖：packages 要 `pacman`，services 要 `systemctl` 和 `journalctl`，keybinds 要
`hyprctl`，snapshots 要 `snapper` 或 `timeshift`。

仓库公开之后，直接 `curl` `install.sh` 也能用。

## 第四个教会我的

**抄结构是容易的部分。** 四个来自同一个骨架：列表、详情、筛选、操作、确认。真正
的工作是理解每个领域的命令，以及什么时候要密码。

**终端的主题就是设计。** 16 色，没有自己的字体，在任何环境里看起来都一样。这比
独家的外观更值钱。

**小工具能做完。** 四个在同一天完成，带 README、快捷键和集成。这是小范围的好处。

**限制放在屏幕上，不是 README 里。** keybinds 不能执行时会提醒。snapshots 缺依赖
时会解释。人不被留在黑暗里。
