---
title: "壊れたリンクのない Pages：base_url の問題"
date: "2026-11-20"
leitura: 6
tags: [deploy, github pages, gitlab pages, web]
summary: "ローカルでは動くのに、配布すると壊れて、誰も理由を知らない。たいていは同じ細部です。サイトはルートに住んでいません。"
---

これは静的サイトで最もよくある不具合で、説明が一番面倒なものです。

> 「ローカルでは動く。GitHub Pages だと CSS が消える。」

キャッシュではありません。Jekyll でもありません。パスです。

## サイトが本当に住む場所

| 場所 | 公開 URL | 基準パス |
| --- | --- | --- |
| ローカル表示 | `http://127.0.0.1:4000/` | `/` |
| GitHub、プロジェクト | `https://user.github.io/repo/` | `/repo` |
| GitLab、プロジェクト | `https://user.gitlab.io/repo/` | `/repo` |
| GitHub、ユーザーサイト | `https://user.github.io/` | `/` |
| 独自ドメイン | `https://mysite.com/` | `/` |

HTML が `href="/assets/style.css"` と言えば、ブラウザは
`https://user.github.io/assets/style.css` を要求します。ファイルは
`https://user.github.io/repo/assets/style.css` にあります。404 です。見た目は
崩れ、リンクはすべて間違った場所へ行きます。

## 間違った直し方

間違った直し方は、接頭辞を手で書くことです。

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

ローカルで動かすまで、リポジトリ名を変えるまで、独自ドメインに移るまでは動きます。
そのとき 20 ファイルを直して 3 つを間違えます。

## 正しい直し方

関数 1 つ、設定値 1 つ。

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">プロフィール</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

`url()` が接頭辞を付けます。テンプレートはサイトの住所を知りませんし、知る必要も
ありません。

私のジェネレーターで入れた規則：

- 接頭辞は必ず先頭スラッシュ付き、末尾スラッシュなし。`repo/` も `repo` も
  `/repo` になります。
- 外部リンク（`https://`、`mailto:`、`#anchor`）はそのまま通します。
- `?query` と `#hash` は残ります。
- 二重スラッシュはまとめます。

## CI で、ファイルを編集せずに

プロジェクトのリポジトリもユーザーサイトも同じコードを使います。だから `base_url`
の値は環境から取ります。

```bash
# GitHub Actions
REPO="${GITHUB_REPOSITORY#*/}"
OWNER="${GITHUB_REPOSITORY%/*}"
if [ "$REPO" = "${OWNER}.github.io" ]; then BASE="/"; else BASE="/$REPO"; fi
build --base-url "$BASE"
```

```bash
# GitLab CI
if [ "$CI_PROJECT_NAME" = "${CI_PROJECT_ROOT_NAMESPACE}.gitlab.io" ]; then
  BASE="/"
else
  BASE="/$CI_PROJECT_NAME"
fi
build --base-url "$BASE"
```

ワークフロー 1 つで全リポジトリを賄えます。接頭辞の変更を忘れる人がいません。

## 表示はどうする

ビルドが `/repo` を使うなら、表示もそれを再現する必要があります。

```bash
trails serve --base-url /repo
```

サーバーは `/` を `/repo/` に送り、`/repo/about` を `/about` として解決します。
`/about` だけでも受けます。ノートの古いリンクが壊れるべきではないからです。接頭辞は
区切り全体でしか一致しません。`/repo-old` は `/repo` ではありません。

## 公開前の確認

1. 行き先に対して `base_url` が正しい。
2. 内部の `href`/`src` はすべて `url()` を通る。
3. ビルドをサーバーから開く。`file://` では開かない。
4. 無いルートで自分の `404.html` が出る。
5. コレクションのページ（`/posts/something`）が `.html` なしで開く。
6. CSS と画像が接頭辞付きで読み込まれる。

6 項目。5 分。これで「なぜスタイルが消えた？」が減ります。
