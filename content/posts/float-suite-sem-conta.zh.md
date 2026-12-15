---
title: "Float Suite 和不要求账号的软件"
date: "2026-12-04"
leitura: 6
tags: [web, 隐私, 工具, javascript]
summary: "一个在浏览器里运行、不向服务器发送任何东西的工具箱。关于本地优先、工作区配置，以及使用 AI 帮助但不外包架构的经验。"
---

[Float Suite](https://floatingskies.github.io/float-suite/) 起初是练习：我想试
纯粹的 HTML、CSS 和 JavaScript，不要框架、不要构建、不要依赖。它变成了一个大
程序，还有我不认识的人开 issue 提改进。

现在是给创作和学术用的工具箱：文字、图片、笔记、计算和节拍。你输入的东西留
在浏览器里。没有登录、没有云、没有广告、没有追踪。

## 决定项目的选择

网上的转换工具都想要账号。把文件发到陌生服务器、等待、下载，还要看广告——而
浏览器自己就能做这件事。我的日常不想这样，所以没把它放进我的程序。

代价：

- 没有账号，就没有“云端的文件”。只有一个打开的标签页。
- 备份是使用者的责任。应用会提醒，不解决。
- 没有服务器，就没有统计。我不知道有多少人在用。

好处：

- 第一次加载后能离线工作。
- 在旧机器上能打开。
- 没人需要相信我来保存文档。

## 工作区配置

我最自豪的是几乎没人看见的部分：每个应用都有 **Workspace profile** 按钮，
`Ctrl+Shift+P` 也能打开。选一个你熟悉的程序，界面就变。

| 应用 | 配置 |
| --- | --- |
| Inkling | Photoshop、Photopea、Paint.NET、Illustrator、Inkscape |
| Thesis | Word、Google Docs、LibreOffice Writer |
| Notebase | Notion、Obsidian |
| MangoLoops | FL Studio |

配置会改布局变量、显示的面板和快捷键。不改文档。这是自定义和混乱的区别：人让
工具适应自己的习惯，而不是改内容。

## 架构，简短版

5.x 的基础写在 `docs/architecture-5x.md`。重要的是：

- **共享变量**——颜色、间距和字体放在一处。
- **命令登记和动作总线**——每个按钮调同一层，所以快捷键、菜单和面板做同样的
  事。
- **工作区偏好**——配置是数据，不是代码。
- **布局钩子**——预设改屏幕，不重复 HTML。

这些都不是我发明的。它只是让大程序不变成一团乱线的最低要求。区别是，我在写
代码前先把它写进文件。

## AI 使用，诚实说

Float Suite 的部分用了语言模型的帮助。README 里写了，我这里再说一次。它帮写
重复的 CSS，帮记 API 细节。它不决定架构，不在使用者的浏览器里测试，也不知道
为什么 Photopea 配置要少一个面板。

真正的风险不是用 AI，而是不理解文件里留下了什么。解释不了的函数就删掉或重写。

## 还在做的

- 改进大文件导入，不让标签页卡住。
- 完成打印模式。
- 回复还开着的 issue。有人在等。

代码在 [floatingskies/float-suite](https://github.com/floatingskies/float-suite)。
HTML、CSS 和 JavaScript。不用 `npm install`。打开文件就能用。
