---
title: "Linux Mint 27：伝統的なデスクトップ、Wayland、4つのテーマ"
date: "2026-12-15"
leitura: 6
tags: [linux, mint, テーマ, wayland]
summary: "CachyOS をやめて Linux Mint 27「Adrien」に移りました。まだベータ版です。本物の Wayland を備えた Cinnamon 6.8、毎週手直ししなくていい伝統的なデスクトップ、そして別のシステムをもとにした4つの新しいテーマです。"
---

CachyOS をやめました。今のシステムは **Linux Mint 27「Adrien」** で、まだ
ベータ版です。流行で変えたのではなく、毎週手直ししなくていいデスクトップが
欲しかったからです。Cinnamon 6.8 が、足りなかったものをやっと埋めてくれました。

## Mint 27 とは

Linux Mint 27 は11月末からベータ版で、Ubuntu 26.04 LTS とカーネル 7.0 の上に
載っています。中心は Cinnamon 6.8 で、Xfce 版と MATE 版もあります。2031年まで
の長期サポート版で、安定版はクリスマス前後を予定しています。

ベータはベータです。Mint のチーム自身が、別のマシンか仮想マシンで試すよう
勧めていて、リスクは分かっています。それでも、すでに動いている部分は十分に
よくて、ここにいたいと思えます。

## 伝統的なデスクトップ、現代風、そして Wayland

Mint はいつも伝統的なデスクトップの家でした。下のパネル、アプリケーションメ
ニュー、ウィンドウリスト、デスクトップのアイコン。パソコンの使い方を新しく
作り直したりしません。違うのは、それが今の技術と一緒に動くことです。

Cinnamon 6.8 では **Wayland セッションが実験的ではなくなりました**。3D アクセ
ラレーション、HiDPI 画面での小数スケーリング、キーボード配列、入力メソッド
（IBus と Fcitx5）、指に追従する1対1のタッチジェスチャー。新しいロック画面と
スクリーンセーバーがあり、モニターごとに違う壁紙も使えます。X11 はまだ既定の
セッションで、それは正直な選択です。安定性が必要なら X11、未来が欲しければ
ログインで Wayland を選びます。

求めていた組み合わせです。全体を理解できるデスクトップ、人のための見た目、
そして面倒のない Wayland。

## 4つのテーマ、4つのシステム

移行を機に、止まっていたプロジェクトを終わらせました。**Cinnamon 6.8 用の
4つのテーマ**で、それぞれ別のオペレーティングシステムをもとにしています。壁紙
ではなく本物のテーマです。ウィンドウ、パネル、ボタン、メニュー、GTK 3.24、
GTK 4（ライトとダーク）、libadwaita 1.5・1.7・1.9 を変えます。

| テーマ | 元になったもの | 特徴 |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | 細いストライプ、青いジェルボタン、グミのボタン、ガラスのウィンドウ |
| **OS X Yosemite** | OS X 10.10 | フラットで軽やか、半透明のバー、#2975E9 の青 |
| **Unity 7** | Ubuntu | 暗いパネル、左のランチャー、Ubuntu のオレンジ |
| **Windows Vista** | Windows Vista | Aero ガラス、石油色の縁、光るボタン |

インストールは簡単です。リリースの zip を `~/.themes` に展開するか、リポジトリ
をそのままそこに clone します。あとは設定 → テーマで選ぶだけ。Mint 27 の
Cinnamon 6.8 なら、4つとも正しく表示されます。

## 例を見る

4つのライブ例を並べたページを作りました。タブを押すと、パネル、ウィンドウ、
ボタンが CSS だけで組み上がった例を見られます。画像も JavaScript も使いません。

- 例：[floatingskies.github.io/float-on-trails/temas](https://floatingskies.github.io/float-on-trails/temas)
- コード：[OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)、
  [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)、
  [Unity 7](https://github.com/floatingskies/Unity-7)、
  [Windows Vista](https://github.com/floatingskies/Windows-Vista)

ブログも衣替えしました。このページは Aqua に着想を得た見た目で、ストライプ、
ジェルボタン、青いバーを使っています。Leopard テーマと同じ考え方をウェブに
持ち込んだものです。

## これから

Mint 27 に残ります。デスクトップは予測しやすく、Wayland は動き、テーマは自分の
ものです。年末に安定版が出たら、ここにあるものを変えずに更新します。

4つのシステム、4つのテーマ、1つのデスクトップ。
