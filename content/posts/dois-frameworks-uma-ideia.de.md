---
title: "Zwei Frameworks, eine Idee: Trails und Rush"
date: "2026-12-12"
leitura: 7
tags: [python, rust, statische seiten, software-design]
summary: "Ich schrieb dasselbe Framework zweimal, in Python und in Rust. Geändert hat sich die Sprache. Gleich geblieben ist die Idee, dass eine Seite keine Konfiguration braucht, um zu existieren."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Jedes persönliche Projekt beginnt mit einem Ärger. Meiner war, Menschen zu sehen,
die vier Werkzeuge, zwei Konfigurationsdateien und einen Plugin-Ordner
installieren, um eine Seite mit drei Absätzen zu veröffentlichen.

Also schrieb ich zwei Frameworks. Nicht weil die Welt zwei mehr brauchte, sondern
weil ich verstehen musste, was bleibt, wenn man alles wegnimmt. Das Ergebnis sind
**Trails** in Python und **Rush** in Rust. Gleiches Design, andere Sprachen, null
Abhängigkeit zwischen ihnen.

## Die Regel, die für beide gilt

Eine Seite ist ein Ordner mit Konventionen:

```
config/routes.toml     Routen, Titel, base_url
app/controllers/       eine Datei pro Route: welche View, welche Daten
app/models/            Definition einer Sammlung
app/views/             Layout, Partials, Seiten
content/               Markdown mit Front Matter
public/                Assets, unverändert kopiert
dist/                  Ausgabe des Builds
```

`init` schreibt das. `serve` zeigt es. `build` exportiert es. Drei Befehle und ein
Verzeichnisbaum. Wer Rails benutzt hat, erkennt den Geruch: Der Dateiname ist die
Konfiguration.

## Was ein statischer Generator lösen muss

Es ist nicht HTML zu erzeugen. Das macht jede Schleife. Schwer ist, was bricht,
wenn die Seite `localhost` verlässt:

1. **Unterpfad.** `user.github.io/repo/` ist nicht `/`. Jeder Link, jedes CSS und
   Bild braucht ein Präfix. Das von Hand in jedes Template zu schreiben ist die
   Nummer eins unter den kaputten Seiten nach dem Deploy.
2. **Gleichheit von Vorschau und Build.** Wenn der lokale Server eine Route löst
   und der Build eine andere schreibt, testest du das eine und veröffentlichst
   das andere.
3. **Saubere URL.** `/posts/hello` muss ohne `.html` und ohne schlauen Server
   funktionieren. Die langweilige Lösung: `dist/posts/hello/index.html`.
4. **Fehlerseite.** Eine statische Seite hat keine Wildcard-Route. Ohne
   `404.html` im Wurzelverzeichnis sieht der Besucher den generischen Bildschirm
   des Anbieters.

Beide Frameworks lösen die vier gleich. Ein `url()` setzt die `base_url` ein.
`serve` und `build` nutzen denselben Renderer. Jede Route wird ein Ordner mit
`index.html`. Und `build` schreibt immer `404.html`.

## Was anders ist

Nur die Sprache, und was sie erzwingt.

In Python ist `trails` ein kleines Paket: `jinja2`, `markdown`, `pyyaml`. Der
Server ist der `http.server` der Standardbibliothek. Installation ist
`pip install -e .`.

In Rust ist `rush` ein einziges Programm: `minijinja`, `pulldown-cmark`,
`tiny_http`, `toml`, `serde`. Installation ist `cargo install --path .`. Es gibt
keine Laufzeitumgebung zum Mitnehmen.

Der Rest ist konzeptionelle Kopie: gleiche Controller-Felder, gleiches
Modellformat, gleiche Build-Warnungen. Das war Absicht. Wer eines lernt, liest das
andere.

## Was ich beim zweifachen Schreiben lernte

**Erstens:** Doppeln ist manchmal die richtige Entscheidung. Ich versuchte mir
einen gemeinsamen Kern vorzustellen, und er wurde eine Kompatibilitätsschicht,
die keine der beiden Sprachen wollte. Jedes Framework blieb eigenständig, mit
eigenem Gerüst und eigenen Tests.

**Zweitens:** Eine Warnung ist mehr wert als ein Fehler. Eine als `dynamic_only`
markierte Route kann keine Datei werden. Statt den Build scheitern zu lassen,
warnt das Framework, dass der statische Host mit dem 404 antwortet. Wegen einer
Suchseite alles zu einem Fehler zu machen ist unfreundlich.

**Drittens:** `base_url` ist das Problem, das am häufigsten auftaucht und am
seltensten dokumentiert wird. Es hat auf diesem Blog einen eigenen Beitrag.

## Was draußen blieb

Mit Absicht: Paginierung, automatische Tags, RSS, Entwürfe, Suche. All das ist mit
einem Modell und einer View möglich. Nichts davon ist zum Veröffentlichen nötig.
Ein Generator, der alles versucht, wird ein CMS, und ein CMS braucht Datenbank,
Panel und Wartung.

Der Blog, den du liest, läuft auf Trails, mit sieben Beiträgen, einem
Projektkatalog und zwei Markdown-Sammlungen. Der ganze Build dauert unter einer
Sekunde.

Wenn das Ziel ist, Text zu veröffentlichen, reicht das.
