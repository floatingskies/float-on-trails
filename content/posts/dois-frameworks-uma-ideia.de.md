---
title: "Zwei Frameworks, eine Idee: Trails und Rush"
date: "2026-12-12"
leitura: 6
tags: [python, rust, statische seiten, software-design]
summary: "Ich habe dasselbe Framework zweimal geschrieben, in Python und in Rust. Geändert hat sich die Sprache. Gleich geblieben ist die Idee, dass eine Seite keine Konfiguration braucht, um zu existieren."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Jedes persönliche Projekt beginnt mit einem Ärger. Meiner war: Leute installieren
vier Werkzeuge, zwei Konfigurationsdateien und einen Plugin-Ordner, um eine Seite
mit drei Absätzen zu veröffentlichen.

Also schrieb ich zwei Frameworks. Nicht weil die Welt zwei neue brauchte, sondern
weil ich verstehen wollte, was übrig bleibt, wenn man alles wegnimmt. Das Ergebnis
sind **Trails** in Python und **Rush** in Rust: gleiches Design, verschiedene
Sprachen, null Abhängigkeit voneinander.

## Die Regel, die für beide gilt

Eine Seite ist ein Ordner mit Konventionen:

```
config/routes.toml     Routen, Titel, base_url
app/controllers/       eine Datei pro Route: welche View, welche Daten
app/models/            Definition einer Sammlung
app/views/             Layout, Partials, Seiten
content/               Markdown mit Front Matter
public/                Assets, unverändert kopiert
dist/                  Build-Ausgabe
```

`init` schreibt das. `serve` zeigt es. `build` exportiert es. Drei Befehle und ein
Verzeichnisbaum. Wer Rails benutzt hat, kennt den Geruch: Der Dateiname ist die
Konfiguration.

## Was ein statischer Generator lösen muss

HTML zu erzeugen ist es nicht; das macht jede Schleife. Schwer ist, was bricht,
wenn die Seite `localhost` verlässt:

1. **Unterpfad.** `nutzer.github.io/repo/` ist nicht `/`. Jeder Link, jedes CSS
   und Bild braucht ein Präfix. Das in jedem Template von Hand zu schreiben ist
   die Nummer eins der Seiten, die nach dem Deploy brechen.
2. **Gleichheit von Vorschau und Build.** Löst der lokale Server eine Route
   anders auf als der Build, testest du das eine und veröffentlichst das andere.
3. **Saubere URL.** `/posts/hello` muss ohne `.html` und ohne klugen Server
   funktionieren. Die Lösung ist langweilig: `dist/posts/hello/index.html`.
4. **Fehlerseite.** Eine statische Seite hat keine Platzhalterroute. Ohne
   `404.html` im Wurzelverzeichnis sieht der Besucher die allgemeine Seite des
   Anbieters.

Beide Frameworks lösen alle vier gleich. Ein `url()` setzt `base_url`. `serve` und
`build` nutzen denselben Renderer. Jede Route wird ein Ordner mit `index.html`.
Und `build` schreibt immer `404.html`.

## Was anders ist

Nur die Sprache, und was sie verlangt.

In Python ist `trails` ein kleines Paket: `jinja2`, `markdown`, `pyyaml`. Der
Server ist `http.server` aus der Standardbibliothek. Installation ist
`pip install -e .`.

In Rust ist `rush` ein einzelnes Binary: `minijinja`, `pulldown-cmark`,
`tiny_http`, `toml`, `serde`. Installation ist `cargo install --path .`. Es gibt
keine Runtime zum Mitnehmen.

Der Rest ist eine konzeptuelle Kopie: dieselben Controller-Felder, dasselbe
Modellformat, dieselben Build-Warnungen. Das war Absicht. Wer eines lernt, kann
das andere lesen.

## Was ich beim zweimal Schreiben gelernt habe

**Duplizieren ist manchmal richtig.** Ich stellte mir einen gemeinsamen Kern vor,
und er wurde eine Kompatibilitätsschicht, die keine der beiden Sprachen wollte.
Jedes Framework blieb eigenständig, mit eigenem Scaffold und Tests.

**Eine Warnung ist mehr wert als ein Fehler.** Eine Route mit `dynamic_only` kann
keine Datei werden. Statt den Build scheitern zu lassen, warnt das Framework, dass
der statische Host mit 404 antwortet. Alles wegen einer Suchseite scheitern zu
lassen ist feindlich.

**`base_url` ist das Problem, das am häufigsten auftritt und am seltensten
dokumentiert wird.** So sehr, dass es einen eigenen Beitrag auf diesem Blog hat.

## Was weggelassen wurde

Absichtlich: Pagination, automatische Tags, RSS, Entwürfe, Suche. Alles davon ist
mit einem Modell und einer View möglich. Nichts davon ist zum Veröffentlichen
nötig. Ein Generator, der alles versucht, wird ein CMS, und ein CMS braucht
Datenbank, Panel und Wartung.

Der Blog, den du liest, läuft auf Trails, mit 21 Beiträgen, einem Projektkatalog
und zwei Markdown-Sammlungen, in sechs Sprachen. Der ganze Build dauert weniger
als eine Sekunde. Wenn das Ziel ist, Text zu veröffentlichen, reicht das.
