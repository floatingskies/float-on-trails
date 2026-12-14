---
title: "Pages ohne kaputte Links: das base_url-Problem"
date: "2026-11-20"
leitura: 6
tags: [deploy, github pages, gitlab pages, web]
summary: "Die Seite läuft lokal, bricht beim Deploy und niemand weiß warum. Fast immer ist es dasselbe Detail: Die Seite wohnt nicht im Wurzelverzeichnis."
---

Das ist der häufigste Fehler bei statischen Seiten, und der mühsamste zu erklären:

> "Lokal läuft es. Auf GitHub Pages fehlt das CSS."

Es ist nicht der Cache. Es ist nicht Jekyll. Es ist der Pfad.

## Wo die Seite wirklich wohnt

| Wo | Öffentliche URL | Basispfad |
| --- | --- | --- |
| Lokale Vorschau | `http://127.0.0.1:4000/` | `/` |
| GitHub, Projekt | `https://user.github.io/repo/` | `/repo` |
| GitLab, Projekt | `https://user.gitlab.io/repo/` | `/repo` |
| GitHub, Nutzerseite | `https://user.github.io/` | `/` |
| Eigene Domain | `https://mysite.com/` | `/` |

Wenn das HTML `href="/assets/style.css"` sagt, fragt der Browser
`https://user.github.io/assets/style.css`. Die Datei liegt unter
`https://user.github.io/repo/assets/style.css`. Fehler 404. Die Seite erscheint
ohne Stil und jeder Link führt an den falschen Ort.

## Die falsche Reparatur

Die falsche Reparatur ist, das Präfix von Hand zu schreiben:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

Es funktioniert, bis du lokal startest, das Repository umbenennst oder auf eine
eigene Domain wechselst. Dann bearbeitest du zwanzig Dateien und machst drei
falsch.

## Die richtige Reparatur

Eine Funktion, ein Konfigurationswert:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">Über mich</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

`url()` setzt das Präfix. Das Template weiß nicht, wo die Seite wohnt, und muss es
nicht wissen.

Regeln, die ich in meinen Generatoren umgesetzt habe:

- Präfix immer mit führendem Schrägstrich und ohne abschließenden. `repo/` und
  `repo` werden `/repo`.
- Ein externer Link (`https://`, `mailto:`, `#anker`) bleibt unberührt.
- `?query` und `#hash` überleben.
- Ein doppelter Schrägstrich wird zusammengezogen.

## In der CI, ohne Datei zu ändern

Projekt-Repository und Nutzerseite nutzen denselben Code. Also muss der Wert von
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

Ein Workflow dient allen Repositories. Niemand vergisst, das Präfix zu ändern.

## Und die Vorschau?

Wenn der Build `/repo` nutzt, muss die Vorschau das auch nachbilden:

```bash
trails serve --base-url /repo
```

Der Server schickt `/` nach `/repo/` und löst `/repo/about` als `/about` auf. Er
akzeptiert auch schlicht `/about`, weil ein alter Link in deinen Notizen nicht
brechen soll. Das Präfix passt nur auf ganze Segmente: `/repo-alt` ist nicht
`/repo`.

## Liste vor dem Veröffentlichen

1. `base_url` korrekt für das Ziel.
2. Jeder interne `href`/`src` geht durch `url()`.
3. Build von einem Server geöffnet, nicht über `file://`.
4. Eine fehlende Route zeigt deine `404.html`.
5. Eine Sammlungsseite (`/posts/etwas`) öffnet ohne `.html`.
6. CSS und Bilder laden mit dem Präfix.

Sechs Punkte. Fünf Minuten. Es erspart die Nachricht "warum hat die Seite keinen
Stil?".
