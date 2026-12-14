---
title: "新しいプロジェクトと最近取り組んでいること"
date: "2026-12-14"
leitura: 5
tags: [personal, projects, lua, linux]
summary: "Niri 用のシェル、Lua での 3 つ目のフレームワーク、より安定した Float Suite、大きくなった Mangoamp。"
---

前回の振り返りから止まっていません。半分だけのものを完成させ、新しいものを
2 つ始め、既存のものを直すのに多くの時間を使いました。

## Amriel shell

[Amriel shell](https://github.com/floatingskies/amriel-shell) は Niri と
Noctalia 用の dotfiles です。一番楽しかったのは Luau のプラグインです。
メニュー、設定パネル、キーバインド一覧を Noctalia の中で描画し、追加の GTK
アプリは要りません。ライトとダーク、パレット、4 方向のドック、ブラーと角の
プリセット、BR-ABNT2 キーボードを備えています。

## Lua on Moonstone

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) に 3 つ目の
仲間が加わりました:
[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone)。
Lua 5.4 で動く依存なしのスクリプトです。`config/routes.toml` を読み、
Markdown と front matter を理解し、継承とブロックのあるテンプレートを描画し、
`base_url` を解決し、sitemap、フィード、`404.html` を書き出します。コマンドは
`init`、`generate`、`serve`、`build` です。

各フレームワークは個別のリポジトリになりました:
[rust-on-rush](https://github.com/floatingskies/rust-on-rush)、
[python-on-trails](https://github.com/floatingskies/python-on-trails)、
[lua-on-moonstone](https://github.com/floatingskies/lua-on-moonstone)。

## Float Suite と Mangoamp

[Float Suite](https://github.com/floatingskies/float-suite) は 5.4.1 になり、
MangoLoops、ワークスペースプロファイル、バグ修正が入りました。「3 つのツール」
という古い文言、余分な CSS の閉じ括弧、古いバージョン表示、古い lockfile を
直しました。

[Mangoamp](https://github.com/floatingskies/mangoamp) は 14 局から 44 局に
増え、プレイリスト、7 つのテーマ、壁紙から作るパレットがあります。

リポジトリはすべて
[GitHub](https://github.com/floatingskies) にあります。
