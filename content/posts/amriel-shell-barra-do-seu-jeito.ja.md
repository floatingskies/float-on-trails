---
title: "Amriel shell 1.6: バーを自分のやり方で"
date: "2026-12-15"
leitura: 5
tags: [linux, design, プロジェクト]
summary: "ドラッグ＆ドロップのウィジェット棚、2ページのメニュー、ヘルスチェック、新しいウィジェット。Amriel shell は 1.6.1 になりました。"
---

[Amriel shell](https://github.com/floatingskies/amriel-shell) はスタイルの
練習として始まりました。3枚の参照画像、Noctalia を使う Niri デスクトップ、
そしてシェルの中で全部を描く Luau のプラグインです。ここ数週間で毎日使う
ものになり、バージョン 1.6.1 には話したい変更があります。

## ウィジェット棚

バーには **Start**、**Center**、**End** の3つのゾーンがあります。それぞれが
ウィジェットを持ち、棚（`Mod+Alt+Space`）はタブで1ゾーンずつ表示し、数を
出します。

一番良いのはドラッグ＆ドロップです。行のつまみをつかんで別の2行の間に
落とすと位置が決まり、3つのゾーンボタンのどれかに落とすと一度で移動します。
キーボードとクリックの人向けに矢印も残り、ボタンで次のゾーンへ移せます。

**Add a widget** を押すと、まだバーに無いウィジェットの一覧が開きます。行を
クリックすると、そのウィジェットが今のゾーンに入ります。**Reset widgets**
は Amriel の標準配置に戻しますが、2回目のクリックを求めます。間違えても
バーは消えません。変更はすぐ `bar.main.start`、`bar.main.center`、
`bar.main.end` に保存され、再起動なしでバーに出ます。

## 2ページのメニュー

`Mod+Space` のメニューはボタンの壁になっていました。今は小さな2ページです。
**Quick actions** は毎日の項目（ウィジェット、設定、キー、アプリ、キャプチャ、
セッション）、**Controls** はスイッチ、ウィンドウ操作、ヘルスチェックです。
アプリの全一覧は「Browse all apps」から1クリックです。

## 新しいウィジェット

棚には仲間も増えました。

- **Focus timer**: 進行バー付きの 25/5 ポモドーロ。時間はプラグインの再読み込み
  とシェルの再起動を越えて残り、シェルが閉じている間に終わった回も知らせます。
- **Updates**: Omarchy のモジュールのように、保留中の更新を数えます。クリックで
  更新、右クリックで再確認。
- **Net speed**: 小さなグラフ付きのダウンロードとアップロード速度。
- **Daily spark**: 毎日変わる短い一言。
- **Media**: MPRIS（`playerctl` または `gdbus`）、MPD（`mpc`）、どれも答えなければ
  Noctalia の操作から現在の曲を読みます。バーから消えずに「No media」と出ます。

## Amriel Doctor

`amriel-doctor` はシェルの健康診断です。Niri と Noctalia の設定、プラグインの
ファイルと有効状態、overview の背景レイヤー、メディアの道具、毎日のコマンドを
調べます。項目ごとに `ok`、`warn`、`fail` を出し、重大な問題ではエラーで終わり
ます。メニュー、設定パネル、ランチャーの `/am doctor` から開けます。

## インストールと安全

1行インストーラーがまた動きます。`main` ブランチを見ていましたが、リポジトリは
`master` を使っています。Arch と CachyOS のパッケージもあり、`makepkg -si` と
`amriel-install` で入ります。

`amriel-blur` と `amriel-corners` はぼかしと角を変え、今はまず一時ファイルに
書きます。新しいファイルに `niri validate` を実行し、失敗したら古い設定を残して
理由を画面に出します。壊れたプリセットで Niri が無効な設定になることはもう
ありません。

## 一番好きなところ

キーバインドのパネルです。`niri/config.kdl` を読み、各バインドを普通の言葉に
訳し、キーをチップで見せます。`Mod+Shift+V` から「Float or tile the window」に
なると、1日1回ファイルを見る手間が減ります。

Amriel shell は今も小さなプロジェクトです。dotfiles、1つのプラグイン、いくつかの
スクリプト。それは意図しています。試すなら、リポジトリは
[github.com/floatingskies/amriel-shell](https://github.com/floatingskies/amriel-shell)
にあり、インストーラーが残りをします。
