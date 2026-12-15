---
title: "壊れたリンクのない Pages：base_url の問題"
date: "2026-11-20"
leitura: 5
tags: [deploy, github pages, gitlab pages, web]
summary: "ローカルでは動くのに、公開すると壊れる。理由が分からない。ほとんどは同じ細かい点です。サイトはルートには住んでいません。"
---

静的サイトを初めて公開するとき、ほとんど必ず出会う不具合があります。

> 「ローカルでは動く。GitHub Pages では CSS が消える。」

キャッシュでも Jekyll でもブラウザでもありません。パスの問題です。

## サイトが本当に住んでいる場所

| 場所 | 公開 URL | ベースのパス |
| --- | --- | --- |
| ローカルのプレビュー | `http://127.0.0.1:4000/` | `/` |
| GitHub、プロジェクト | `https://ユーザー.github.io/repo/` | `/repo` |
| GitLab、プロジェクト | `https://ユーザー.gitlab.io/repo/` | `/repo` |
| GitHub、ユーザーサイト | `https://ユーザー.github.io/` | `/` |
| 独自ドメイン | `https://mysite.com/` | `/` |

HTML に `href="/assets/style.css"` とあると、ブラウザは
`https://ユーザー.github.io/assets/style.css` を求めます。ファイルは
`https://ユーザー.github.io/repo/assets/style.css` にあります。404 になり、
ページはスタイルなしで開き、リンクはすべて間違った場所へ向かいます。

## 間違った直し方

手で接頭辞を書きたくなります。

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

これはローカルで開く最初の日、リポジトリの名前を変えた日、独自ドメインに
移した日までしか持ちません。そのとき二十個のファイルを直して、三つを
間違えます。

## 正しい直し方

関数一つと設定値一つです。

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/about') }}">About</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

テンプレートはサイトがどこに住むか知りませんし、知る必要もありません。
`url()` が接頭辞を付けます。私の生成器では四つの決まりがあります。

- 接頭辞は必ず `/` で始まり、`/` で終わらない。`repo/` と `repo` は `/repo`
  になる。
- 外部リンク（`https://`、`mailto:`、`#アンカー`）はそのまま通す。
- `?query` と `#hash` は残す。
- 重なった `/` は一つにする。

## CI で、ファイルを触らずに

プロジェクトのリポジトリもユーザーサイトも同じコードで動きます。だから
`base_url` は環境から来る必要があります。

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

これで一つの workflow がすべてのリポジトリに使え、接頭辞の変更を忘れません。

## プレビューも同じにする

ビルドが `/repo` を使うなら、ローカルのサーバーも同じにする必要があります。

```bash
trails serve --base-url /repo
```

サーバーは `/` を `/repo/` に送り、`/repo/about` を `/about` として解決します。
`/about` だけでも受け付けます。メモの古いリンクが壊れてはいけないからです。
接頭辞はセグメント全体でしか一致しません。`/repo-old` は `/repo` ではありま
せん。

## 公開前のチェックリスト

1. 行き先に合った `base_url` になっている。
2. 内部の `href` と `src` はすべて `url()` を通る。
3. ビルドは `file://` ではなくサーバーから開いた。
4. ないルートは自分の `404.html` を表示する。
5. コレクションのページ（`/posts/something`）は `.html` なしで開く。
6. CSS と画像が接頭辞付きで読み込まれる。

六項目、五分。これが「なぜスタイルがないの？」という質問を防ぎます。
