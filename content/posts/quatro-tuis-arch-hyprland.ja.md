---
title: "Arch と Hyprland のための 4 つの TUI：パッケージ、サービス、キーバインド、スナップショット"
date: "2026-12-14"
leitura: 7
tags: [go, 端末, linux, arch, 道具]
summary: "端末でしていた仕事のための小さな Go のプログラム 4 つ。パッケージを見る、サービスを見る、キーバインドを思い出す、スナップショットを扱う。"
---

今日は 4 つのプログラムを書いて過ごしました。どれも違う分野で同じことをします。
端末でしていた仕事を、暗記した命令から、歩ける一覧に変えます。

**packages**、**services**、**keybinds**、**snapshots** です。この記事はその 4 つに
ついてです。

## 4 つの共通点

違いの前に、設計は同じです。

- **Go と Bubble Tea、Lip Gloss、Bubbles。** 1 つのバイナリで、ミリ秒で開きます。
- **ANSI 16 色だけ。** 独自のテーマはありません。端末のテーマを継承します。
  Tokyo Night、Catppuccin、Gruvbox、Nord、Pywal、使っているもの何でも。
- **同じキーの文法。** `j`/`k` と矢印で移動、`g`/`G` で先頭と末尾、`/` で絞り込み、
  `R` で再読み込み、`Esc` で解除、`q` で終了。
- **システムを変える操作には確認**があり、`y`/`n` で答えます。
- **システムの操作は `pkexec` か `sudo`。** 端末はパスワードのために解放され、
  すぐ戻ります。
- **Hyprland の規則と Waybar のモジュール**が README にあります。

1 つ覚えれば 4 つ覚えたことになります。

## packages

`packages` は `pacman` で入れたものを一覧し、選んだパッケージの情報をすべて
見せます。

- `a` はすべて、`e` は明示的に入れたもの（`-Qe`）、`o` は孤立（`-Qdt`）、
  `m` は外部、つまり AUR のもの（`-Qm`）。
- `d` は選んだパッケージを消します。
- `c` は孤立を消し、`paccache` でキャッシュを片づけます。
- `u` は `pacman-contrib` の `checkupdates` で更新を調べます。

手で一番していた仕事でした。`pacman -Qdt` で孤立を探し、`paccache -r` で片づけ、
`pacman -Qi` で出どころを思い出す。

## services

`services` は `systemd` のシステムとユーザーの unit を一覧し、選んだ unit の
journal をプログラムの中で見せます。

失敗した unit は上に赤で出ます。ユーザーの unit は名前に `@` が付きます。

- `s`、`x`、`r` は start、stop、restart。
- `e` は起動時の開始を入れたり切ったりします。
- `J`/`K` は journal を転がします。

使い道は単純です。何かが動かなくなったとき、別の端末を開いて `journalctl -u` を
また打たずにログを見たい。

## keybinds

`keybinds` は Hyprland の有効なバインドを `hyprctl binds -j` で読み、
`~/.config/hypr/hyprland.conf` のコメントと合わせて、検索できる表にします。

`Enter` は選んだバインドを `hyprctl dispatch` で実行します。

Hyprland を使う人なら誰でも知っていることに役立ちます。設定ファイルを開いて
探さずに、どの組み合わせが何を開くかを思い出す。

正直な限界があります。Hyprland 0.5x は一部のバインドを索引引数付きの
コールバックとして報告します。表には出ますが、`Enter` は実行せずに知らせを
出します。動いたふりより、知らせるほうが良いです。

## snapshots

`snapshots` は Btrfs のためです。`snapper` か `timeshift` を見つけ、スナップ
ショットを一覧し、作成、削除、ロールバックの手順の表示ができます。

- `n` は説明を聞いてスナップショットを作ります。
- `d` は選んだものを消します。
- `i` は安全なロールバックの手順を出します。

`snapper` も `timeshift` もなければ、空の一覧ではなく、何を入れるかを画面が
説明します。

## なぜ窓ではなく TUI か

仕事がすでに端末にあるからです。unit のログを見るグラフィックのアプリは、管理する
窓が増え、合わせるテーマが増え、更新が増えます。

TUI は端末のテーマを継承し、Hyprland の 1 つのキーで開きます。

```ini
bind = SUPER SHIFT, P, exec, foot -a packages -e packages
```

Waybar にはクリックで開くモジュールが付きます。

代償はキーボードの学習です。得るものは、ミリ秒で開き、端末以外を求めない
プログラムです。

## 導入

4 つのリポジトリはまだ非公開なので、認証した GitHub CLI を使います。

```sh
gh api repos/floatingskies/packages/contents/install.sh \
  -H "Accept: application/vnd.github.raw" | sh
```

スクリプトは取得し、Go 1.24.2 以上でビルドし、`~/.local/bin` に入れます。
自分でビルドもできます。

```sh
make build
make install PREFIX=$HOME/.local
```

依存：packages に `pacman`、services に `systemctl` と `journalctl`、keybinds に
`hyprctl`、snapshots に `snapper` か `timeshift`。

リポジトリが公開になったら、`install.sh` を `curl` で直接使う方法も動きます。

## 4 つ目で学んだこと

**構造を写すのは簡単な部分。** 4 つは同じ骨組みから生まれました。一覧、詳細、
絞り込み、操作、確認。本当の仕事は、各分野の命令と、いつパスワードを求めるかを
理解することでした。

**端末のテーマがデザイン。** 16 色で独自のフォントがなければ、どの環境でも同じ
見た目になります。それは専用の見た目より価値があります。

**小さな道具は終わる。** 4 つは同じ日に、README、キー、連携まで終わりました。
範囲が小さい利点です。

**限界は README ではなく画面に。** keybinds は実行できないときに知らせます。
snapshots は依存が足りないときに説明します。人は暗闇に残りません。
