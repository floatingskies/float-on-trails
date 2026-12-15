---
title: "Mangoamp：终端里成熟的电台"
date: "2026-12-11"
leitura: 5
tags: [go, 终端, 音乐, 工具]
summary: "一个整天开着的 Go 电台播放器。关于文字界面、直播频道，以及一个只做一件事的程序带来的快乐。"
---

[Mangoamp](https://github.com/floatingskies/mangoamp) 来自一点小烦：我想边写
东西边听电台，不开浏览器、不登录，也不用一个窗口吃掉内存去放 128 kbps 的
流。

第一版有两个画面和一个 bug：关掉程序后声音还在响。现在它有 44 个直播频道、
**ON AIR** 画面、跳动的频谱和显示当前曲目的滚动条。

## 它做什么

- 带风格的频道列表，从 lofi、ambient 到 house、drum and bass 和 chiptune。
- 声音交给 `mpv` 或 `ffplay`。Mangoamp 不带解码器。
- 曲名通过另一条连接读取，所以暂停时滚动条还在动。
- 搜索、音量、静音和选台的按键。
- 会变化的布局：宽终端并排，中等终端顶部一条，窄终端紧凑列表。

```
╭─ THE ORCHARD · 14 ─────────────────────╮ ╭─ ON AIR ──────────────────────────────╮
│● 01 Lofi                        chill  │ │● LIVE                          128 kbps│
│  02 Meditative                ambient  │ │● LOFI                                 │
│  03 Synthwave                   retro  │ │NOW PLAYING                            │
│  04 EDM                         dance  │ │Ketsa - Lofi Hip Hop Mix 4             │
╰────────────────────────────────────────╯ ╰────────────────────────────────────────╯
 space tune/pause  s stop  j/k move  / find  f pick  -/+ vol  m mute  ? keys  q quit
```

## 为什么用 Go，为什么用终端

我想要一个打开只要毫秒、不要运行时的二进制。Go 能做到。界面用了 Bubble Tea
和 Lip Gloss，是今天做 TUI 最不痛苦的方式。

终端不是怀旧。它是我工作时本来就开着的界面。它不抢焦点、没有通知、不会在
句子中间自己刷新。Mangoamp 是一扇发出好听声音的文字窗口。这正是我想要的。

## 我学到的

**流媒体很脆弱。** 一半的工作是处理断线、变化的码率和返回错误的电台。放电台
容易，让它一直响才是服务。

**做好一件事就够了。** 我试过收藏、历史和下载。它们都不适合“一直开着”。第一
版全删了；后来播放列表回来了，因为它解决了一个真问题。

**界面状态不能依赖声音。** 把音频进程和界面分开，是救了项目的决定。`mpv`
可以重启，而屏幕不会跟着倒。

## 后来

程序长大了：磁盘上的播放列表、七套主题、通过套接字改音量和暂停、JSON 自定义
电台和 `--doctor`。这个博客有写那个阶段的文章，仓库在
[floatingskies/mangoamp](https://github.com/floatingskies/mangoamp)。如果你所在
地区有电台放不了，开个 issue。
