---
title: "Float Suite and software that does not ask for an account"
date: "2026-12-04"
leitura: 6
tags: [web, privacy, tools, javascript]
summary: "A toolbox that runs in the browser and sends nothing to a server. On local-first, workspace profiles and what I learned using AI help without outsourcing the architecture."
---

[Float Suite](https://floatingskies.github.io/float-suite/) started as an
exercise: I wanted to test plain HTML, CSS and JavaScript, with no framework, no
build and no dependency. It became a large program, with issues from people I
do not know asking for changes.

Today it is a toolbox for creative and academic work: text, image, notes,
math and beats. What you type stays in the browser. No login, no cloud, no ads,
no tracker.

## The decision that defines the project

Every conversion tool on the web wants an account. Send a file to an unknown
server, wait, download it and still see an ad — for a task the browser itself
can do. I did not want that in my daily use, so I did not put it in my program.

What it costs:

- Without an account, there is no "your files in the cloud". There is an open
  tab.
- Backup is the user's job. The app warns, it does not solve it.
- Without a server, there is no analytics. I do not know how many people use it.

What it gains:

- It works offline after the first load.
- It opens on old machines.
- Nobody has to trust me to store a document.

## Workspace profiles

The part I am proudest of is the one almost nobody sees: each app has a
**Workspace profile** button, also on `Ctrl+Shift+P`. You pick the program you
already know and the interface changes.

| App | Profiles |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

The profile changes layout tokens, visible panels and shortcuts. It does not
change the document. That is the difference between customisation and mess: the
person changes the tool to fit their habit, not the content.

## Architecture, short version

The 5.x base is documented in `docs/architecture-5x.md`. What matters:

- **Shared tokens** — colour, space and type in one place.
- **Command registry and action bus** — every button calls the same layer, so
  shortcut, menu and palette do the same thing.
- **Workspace preferences** — the profile is data, not code.
- **Layout hooks** — the preset adapts the screen without duplicating HTML.

None of this is my invention. It is the minimum so a large program does not turn
into spaghetti. The difference is that I write it in a file before writing the
code.

## AI use, honestly

I used language model help in parts of Float Suite. The README says so and I say
it again. The tool helps write repetitive CSS and remember API details. It does
not decide architecture, does not test in the user's browser and does not know
why the Photopea profile needs one fewer panel.

The real risk is not using AI. It is not understanding what ended up in the
file. If I cannot explain a function, it goes out or gets rewritten.

## What is open

- Improve large file import without freezing the tab.
- Finish print mode.
- Answer the pending issues. People are waiting.

The code is at
[floatingskies/float-suite](https://github.com/floatingskies/float-suite). It is
HTML, CSS and JavaScript. No `npm install`. Open the file and it works.
