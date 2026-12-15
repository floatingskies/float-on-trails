---
title: "Pages ohne kaputte Links: das base_url-Problem"
date: "2026-11-20"
leitura: 5
tags: [deploy, github pages, gitlab pages, web]
summary: "Die Seite läuft lokal, bricht beim Deploy und niemand weiß warum. Fast immer ist es dasselbe Detail: Die Seite wohnt nicht im Wurzelverzeichnis."
---

Es gibt einen Fehler, der bei fast jeder statischen Seite beim ersten Deploy
auftaucht:

> "Lokal funktioniert es. Auf GitHub Pages fehlt das CSS."

Es ist kein Cache, kein Jekyll, kein Browser. Es ist der Pfad.

## Wo die Seite wirklich wohnt

| Wo | Öffentliche URL | Basispfad |
| --- | --- | --- |
| Lokale Vorschau | `http://127.0.0.1:4000/` | `/` |
| GitHub, Projekt | `https://nutzer.github.io/repo/` | `/repo` |
| GitLab, Projekt | `https://nutzer.gitlab.io/repo/` | `/repo` |
| GitHub, Nutzerseite | `https://nutzer.github.io/` | `/` |
| Eigene Domain | `https://meineseite.com/` | `/` |

Steht im HTML `href="/assets/style.css"`, verlangt der Browser
`https://nutzer.github.io/assets/style.css`. Die Datei liegt aber unter
`https://nutzer.github.io/repo/assets/style.css`. Fehler 404: Die Seite öffnet
ohne Stil, und alle Links führen an den falschen Ort.

## Die falsche Lösung

Die Versuchung ist, das Präfix von Hand zu schreiben:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

Das geht gut, bis du die Seite zum ersten Mal lokal startest, das Repository
umbenennst oder auf eine eigene Domain wechselst. Dann bearbeitest du zwanzig
Dateien und vergisst drei.

## Die richtige Lösung

Eine Funktion und eine Einstellung:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/ueber') }}">Über</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

Das Template weiß nicht, wo die Seite wohnt, und muss es auch nicht wissen.
`url()` setzt das Präfix. In meinen Generatoren folgt es vier Regeln:

- Das Präfix beginnt immer mit einem Schrägstrich und endet nie mit einem:
  `repo/` und `repo` werden zu `/repo`.
- Externe Links (`https://`, `mailto:`, `#anker`) bleiben unverändert.
- `?query` und `#hash` überleben.
- Doppelte Schrägstriche werden zu einem.

## In der CI, ohne Dateien zu ändern

Projekt-Repository und Nutzerseite laufen mit demselben Code. Also muss
`base_url` aus der Umgebung kommen:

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

So dient ein Workflow für alle Repositories, und niemand vergisst das Präfix.

## Die Vorschau muss es nachmachen

Wenn der Build `/repo` benutzt, muss der lokale Server dasselbe tun:

```bash
trails serve --base-url /repo
```

Der Server schickt `/` nach `/repo/` und löst `/repo/ueber` als `/ueber` auf. Er
akzeptiert auch `/ueber` pur, denn ein alter Link in deinen Notizen soll nicht
brechen. Und das Präfix passt nur auf ein ganzes Segment: `/repo-alt` ist nicht
`/repo`.

## Checkliste vor dem Veröffentlichen

1. Das `base_url` passt zum Ziel.
2. Jedes interne `href` und `src` läuft über `url()`.
3. Der Build wurde über einen Server geöffnet, nicht über `file://`.
4. Eine fehlende Route zeigt deine `404.html`.
5. Eine Sammlungsseite (`/posts/etwas`) öffnet ohne `.html`.
6. CSS und Bilder laden mit dem Präfix.

Sechs Punkte, fünf Minuten. Das verhindert die Frage "Warum hat die Seite keinen
Stil?".
