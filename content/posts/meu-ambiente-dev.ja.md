---
title: "私の開発環境：Mint 27、Go、二つのフレームワーク"
date: "2026-12-13"
leitura: 6
tags: [linux, mint, go, python, rust, 環境]
summary: "私の機械で動くもの。Linux Mint 27、小さなバイナリのための Go、すぐ直せる Python、ビルドを信じるための Rust。そして本当に使っているテーマ。"
---

プログラムをする人には環境があります。私の環境は見た目より個性的でなく、見た
目よりはっきり決まっています。この記事はその肖像です。

## システム：Linux Mint 27

私は **Linux Mint 27 "Adrien"** の Cinnamon 6.8 で作業しています。目新しさ
のためではなく、予測しやすさのためです。一日中デスクトップを使うので、軽く
て、毎週直さなくても期待どおりに動く必要があります。この版で Wayland は実験
的ではなくなり、デスクトップは子どもの頃から知っているものです。

だからといって一つの場所に留まるわけではありません。試すのが好きなので
ディストロを試しますし、壊れるインストールで午後を使うのは、マニュアルを読む
より学びになります。[distro-journal](https://github.com/floatingskies/distro-journal)
はそのためです。どれで何が動いたかを記録し、間違いを繰り返さないため。

よく使うテーマは、どれも Omarchy と GTK 向けです。

| テーマ | 理由 |
| --- | --- |
| **Breath of the Wild** | Hyrule の夜、羊皮紙の文字、Sheikah のシアン。明け方に目が楽。 |
| **Adventure Time** | Ooo のインディゴ、温かいクリーム、Jake の黄色。一番明るい。 |
| **Floatiki Aero** | すりガラス、teal の背景、aqua のアクセント。Hyprland の Frutiger Aero。 |

三つとも `colors.toml` から作られ、端末、Neovim、VS Code、btop、シェルを
動かします。テーマはスクリーンショットがきれいなときではなく、一日の気分が
変わるときに替えます。

## 言語と、それぞれの役目

| 言語 | 使い道 | 理由 |
| --- | --- | --- |
| **Go** | 小さくて常に点いているバイナリ | コンパイルが速く、runtime なし、ミリ秒で開く。Mangoamp がそれ。 |
| **Python** | 直してすぐ見る | Python on Trails はリクエストごとに読む。テンプレートを変えれば再読み込み。 |
| **Rust** | 信じられるビルド | Rush は一つのバイナリになる。公開前に `cargo test` と `clippy`。 |

### Go

Go は Mangoamp の扉から入りました。一日中メモリを食わずに開いているラジオが
欲しかったのです。間違った理由で好きになりました。この言語には面白さがなく、
それが長所です。明示的なエラー、隠れた例外なし、フレームワークの魔法なし。

### Python on Trails

Python は一番速く書ける場所です。`trails serve` をポート 4000 で、ファイルを
保存して F5。文章を書いたり配置を試したりするとき、コンパイルは待ちたくあり
ません。読んでいるブログはこれで作っています。

### Rust on Rush

Rust は長く続くもののためです。同じフレームワークが Rust にもあり、同じ約束
事で動き、ガイドは CI でそれを使って作られます。流れは：

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

最初の三つが通れば、最後が出すものを信じます。

## 環境の残り

デスクトップの設定は Nix に。KDE は `kde-nix`、Sway の NixOS は
`swayhome-nix`。[omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles)
は Debian GNOME に Tokyo Night のデスクトップを `sudo` なしで入れます。自分の
ものではない機械のために。

それ以外は端末、`git`、エディター。十の道具を積み重ねることはしません。
動く部品が少ないほど、金曜に壊れるものも減ります。

## 落ち着くための音楽

私は音楽を聴きながら作業します。生活の好みではなく、必要です。私は自閉症で、
一定の音は頭を静め、一つのことに集中させてくれます。私にとって静けさは内側の
騒音です。

だから Mangoamp があります。lofi、ambient、synthwave、chiptune。広告なし、
ログインなし、アルゴリズムが決めない。局の一覧と再生ボタン。正しい音楽は私
のすることを変えません。させてくれます。

## 一日の姿

1. 端末と Mangoamp を開く。
2. 局を選ぶ。
3. issue を読み、プロジェクトを開く。
4. `serve`、編集、テスト。
5. コミット前に `cargo test`。
6. 今やったことの文書を書く。

会議はありません。アイデアが次を引っ張るので、自分で自分を止めます。環境は
わざと退屈です。環境のことを考えなくていいためにあります。

何かコピーしたければ、リポジトリは
[GitHub](https://github.com/floatingskies) にあります。テーマは替えます。流れは
替えません。
