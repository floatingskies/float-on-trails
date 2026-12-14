---
title: "Mangoamp：在终端里成熟的电台"
date: "2026-12-11"
leitura: 5
tags: [go, 终端, 音乐, 工具]
summary: "一个整天开着的 Go 电台播放器。关于文字界面、直播频道，以及只做一件事的程序的全部乐趣。"
---

Mangoamp 来自一点小恼火：我想边写边听电台，不想开浏览器，不想登录，也不想为一个
128 kbps 的流开一个吃内存的窗口。

第一版有两个画面和一个 bug：我关掉程序，声音还在放。现在的版本有 14 个直播频道、
一个 **ON AIR** 画面、一个跳动的频谱和一个显示当前曲目的滚动条。

## 它做什么

- 带类型的频道列表：lofi、ambient、synthwave、chiptune、Amiga、NCS、house、
  dubstep、drum and bass、trap、phonk、pop。
- 声音交给 `mpv` 或 `ffplay`。Mangoamp 不带解码器。
- 曲名用另一个连接读取，所以暂停声音时滚动条还在动。
- 搜索、调音量、静音和选台的按键。
- 会适应的布局：宽终端并排，中等终端上方一条，窄终端紧凑列表。

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## 为什么是 Go，为什么是终端

我想要一个毫秒就能开、不需要运行时的单一二进制。Go 解决这个。界面用了 Bubble Tea
和 Lip Gloss，这是今天做 TUI 最不疼的方式。

终端不是怀旧。它是我工作时已经开着的界面。它不抢焦点，没有通知，不会在一句话中间
自己更新。Mangoamp 是一个发出好听声音的文字窗口。正是我想要的。

## 我学到的

**串流很脆。** 一半的工作是处理掉线的连接、变码率的流和返回错误的频道。放出电台
容易。一直放下去才是服务。

**一件事做好就够。** 我试过加收藏、历史和下载。都不符合"一直开着"。我全砍了。
程序变小了，也变好了。

**界面状态不能依赖声音。** 把声音进程和界面分开，是救了这个项目的决定。`mpv` 可以
重启而画面不倒。

## 接下来

- 保存音量和最后一个频道。
- 让人用文本文件建立频道列表。
- 给 Arch、Debian 和 Nix 打包。今天是 `go build` 加祈祷。

如果你用终端并喜欢电台，仓库是
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp)。如果某个
频道在你那里放不出来，开个 issue。
