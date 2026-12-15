---
title: "Linux Mint 27：家に帰る"
date: "2026-12-15"
leitura: 9
tags: [linux, mint, テーマ, wayland, 個人的]
summary: "Mint 22 と一年半も格闘しました。まだベータの Mint 27 は、使っていて気持ちのいいパソコンを返してくれました。伝統的で、現代的で、Wayland があり、4つの新しいテーマもあります。"
---

CachyOS をやめました。今のシステムは **Linux Mint 27 \"Adrien\"** で、まだ
ベータです。今回は好奇心からの乗り換えではありません。一年半のあいだ Mint 22
に頭を悩ませていたので、Cinnamon 6.8 がようやく足りないものを埋めてくれたのです。

## Mint 22 での一年半

問題は一つではありませんでした。毎週のように出てくる、小さな問題がたくさん
あったのです。アップデートで何かが壊れる、デスクトップが引っかかる、直した
細かいところが二日後に戻ってくる。Mint は好きでしたが、貼り直すのに疲れて
いました。

だから別のものも試しました。CachyOS は速くて現代的で、Niri はパソコンを
どう使いたいかをたくさん教えてくれました。でも毎日組み立てなくていい
デスクトップが欲しかったのです。家に帰ったら、すべてが場所にある。それだけ
です。

## Mint 27 とは

Linux Mint 27 は 11 月末からベータで、Ubuntu 26.04 LTS とカーネル 7.0 が
土台です。中心は Cinnamon 6.8 で、Xfce 版と MATE 版もあります。2031 年までの
長期サポートで、安定版はクリスマスあたりに予定されています。

ベータはベータです。Mint のチーム自身、別のマシンか仮想マシンで試すようにと
言っていて、リスクも分かっています。それでも、すでに動いている部分は残りたく
なるほど良いのです。

## 伝統的で、現代的で、Wayland のあるデスクトップ

Mint はいつも伝統的なデスクトップの場所でした。下のパネル、アプリのメニュー、
ウィンドウの一覧、デスクトップのアイコン。パソコンの使い方を作り直すことは
しません。

Cinnamon 6.8 では **Wayland のセッションは実験的ではなくなりました**。3D
アクセラレーション、HiDPI 画面の分数スケーリング、キーボード配列、入力
メソッド（IBus と Fcitx5）、指にそのままついてくるタッチ操作。新しい
ロック画面とスクリーンセーバー、モニターごとに違う壁紙もあります。X11 は
まだ標準のセッションで、これは正直な選択です。安定性が要る人は X11、未来を
選ぶ人はログインで Wayland を選ぶ。

探していた組み合わせはこれでした。端から端まで分かるデスクトップ、人のための
見た目、そして面倒のない Wayland。そして何より、また新しく感じるパソコン。
速くて、やることをこなして、好きなようにいじれます。カスタマイズがまた
楽しい作業になり、修理の仕事ではなくなりました。

## 家の匂い

この一部は記憶です。

パソコンを始めたのは 3 歳で、Windows 7 でした。子ども時代ずっと使っていた
システムです。タスクバー、Aero のボタン、変えて遊んだ壁紙、眺めるためだけに
開いたスタートメニュー。Windows 7 は長いあいだ使って、別れを言わなければ
ならなかった日が来ました。古くなり、世界は進みましたが、記憶は残りました。

途中には Ubuntu もありました。14.04 と 16.04 の Unity は Linux との最初の
本当の出会いで、良い記憶があります。左のバー、アイコン、違うものの前に立って
いる感覚。

Mint 27 はどちらも真似せずに、両方を思い出させます。Windows 7 がそうだった
ように親しみやすく、目立たないのにきれいで、子ども時代に覚えたのと同じ
デスクトップの理屈を持っています。空の懐かしさではありません。物の場所が
分かる場所なのです。

私は 2008 年 6 月 26 日に生まれました。2026 年で 18 歳、新しい始まりの
ところにいます。多くのことが変わり、変化にはしっかりした足場が要ります。
Mint 27 はその一部です。Windows 7 と Unity の Ubuntu の良い記憶は過去に
残ったのではありません。これから人生の次の段階を作っていくあいだ、今
パソコンを使いたい方法そのものなのです。

## 4つのテーマ、4つのシステム

乗り換えを機に、止まっていたプロジェクトを終わらせました。**Cinnamon 6.8
向けの4つのテーマ**で、それぞれ別の OS をもとにしています。壁紙ではなく本物の
テーマです。ウィンドウ、パネル、ボタン、メニュー、GTK 3.24、GTK 4（ライトと
ダーク）、libadwaita 1.5、1.7、1.9 を変えます。

| テーマ | 元 | 特徴 |
| --- | --- | --- |
| **OS X Leopard** | Mac OS X Aqua | 細いストライプ、青いジェルボタン、グミのボタン、ガラスのウィンドウ |
| **OS X Yosemite** | OS X 10.10 | フラットで軽やか、半透明のバー、#2975E9 の青 |
| **Unity 7** | Ubuntu | 暗いパネル、左のランチャー、Ubuntu のオレンジ |
| **Windows Vista** | Windows Vista | Aero ガラス、石油色の縁、光るボタン |

インストールは簡単です。リリースの zip を `~/.themes` に展開するか、リポジトリ
をそのままそこに clone します。あとは設定 → テーマで選ぶだけ。Mint 27 の
Cinnamon 6.8 なら、4つとも正しく表示されます。

4つのコードは GitHub にあります。

- [OS X Leopard](https://github.com/floatingskies/OS-X-Leopard)
- [OS X Yosemite](https://github.com/floatingskies/OS-X-Yosemite)
- [Unity 7](https://github.com/floatingskies/Unity-7)
- [Windows Vista](https://github.com/floatingskies/Windows-Vista)

ブログも衣替えしました。このページは Aqua に着想を得た見た目で、ストライプ、
ジェルボタン、青いバーを使っています。Leopard テーマと同じ考え方をウェブに
持ち込んだものです。

## そのあいだに作ったもの

システムを変えてもプロジェクトは止まりませんでした。

[Amriel shell](https://github.com/floatingskies/amriel-shell) は Niri と
Noctalia の dotfiles で、メニュー、設定、ショートカットをバーの中に描く Luau
のプラグインがあります。

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) に3つ目の
仲間が加わりました。[Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone)
です。サイトは規約のあるフォルダだという考えが、Rust、Python、Lua でそろいま
した。このブログは Python on Trails で作っています。

[Float Suite](https://github.com/floatingskies/float-suite) は 5.4.1 になり、
MangoLoops が入りました。シーケンサー、ピアノロール、プレイリスト、ミキサーの
あるビートスタジオです。どれもアカウントなし、クラウドなし、サーバーなし。

Arch と Hyprland の4つの TUI（packages、services、keybinds、snapshots）も
書き、Quiet のルールを改善し、Omarchy のテーマもいくつか公開しました。

## Mangoamp：端末のラジオが育った

[Mangoamp](https://github.com/floatingskies/mangoamp) は端末の小さなラジオ
として生まれました。今のバージョン（v0.3.1）はかなり大きくなっています。

- **44 局**。SomaFM の 30 局がロック、フォーク、メタル、ジャズ、ボサノバ、
  ヴェイパーウェイヴ、アンビエントとして加わりました。
- **本物のプレイリスト**、Winamp 風。Mangoamp は局が告げた曲名を書き留め、
  局と時刻を残し、リストは `playlist.json` としてディスクに残ります。
- **ストリームを再開せずに音量と一時停止**。キーが制御ソケットで `mpv` と
  話すようになったからです。
- **7つのテーマ**。CIE Lab の k-means で壁紙から配色を取るものもあります。
  [narayanls](https://github.com/narayanls) さんの PR #1 で来ました。私の
  プロジェクトへの、ほかの人からの初めての pull request です。
- **TRACK ウィンドウ**、JSON の自作局、`--doctor`、チェックサムを確かめる
  インストーラー。

コードは [floatingskies/mangoamp](https://github.com/floatingskies/mangoamp)
にあります。使っていて足りないものがあれば issue を開いてください。

## Float Labs

**Float Labs** は私の GitHub 組織、
[float-labs-devel](https://github.com/float-labs-devel) です。会社もスポンサー
も広告もない、アプリと道具を作るための独立したラボです。

今動いているのは **Floatblue**。BlueBuild で作った Fedora Atomic のイメージ
で、Bluefin DX 上の GNOME、ラボの GTK4 アプリ（メモ、カレンダー、時計、電卓、
ニュース、外観、コントロールセンター、ウェブアプリ）、そしてシステムの
コマンドライン `yogurt` が入っています。Kifloat（KDE Plasma）と CoreFloat
（サーバー）は計画中です。ラボには Float Suite とほかの公開した仕事もあります。

サイトは [float-labs-devel.github.io](https://float-labs-devel.github.io/)。
すべて GitHub で公開していて、issue では私が返事をします。

## これから

Mint 27 に残ります。デスクトップは予測しやすく、Wayland は動き、テーマは自分の
もので、パソコンはまた新しく感じます。年末に安定版が出たら、ここにあるものを
変えずに更新します。

4つのシステム、4つのテーマ、1つのデスクトップ。そして、これからも作り続ける
新しい人生。
