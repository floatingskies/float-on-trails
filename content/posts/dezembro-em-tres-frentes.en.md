---
title: "What I have been doing: December 2026"
date: "2026-12-13"
leitura: 6
tags: [personal, projects, review]
summary: "Frameworks, themes, terminal radio and tools without an account. A picture of how I work when nobody asks for anything."
---

Someone asked me this week what I do all day. The short answer is "computer
things". The long answer is this post.

I build in series. It is not haste, it is how I think: one idea pulls the next,
and each small project solves a piece of the next one. December was a month of
closing: I finished things that had been open for months and started less than
I wanted.

## The two frameworks

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) took the most
time. The idea is simple and stubborn: a site is a folder with conventions, not
a stack of configuration. The same design exists twice, in Python and in Rust,
because I wanted to prove the idea did not depend on the language.

This month the guide got six languages, a sitemap, `robots.txt` and drafts. I
also changed the dev server: it now sends security headers and does not try to
look like a production server. A small detail, but the kind that separates "it
works on my machine" from "I trust this".

The part nobody sees: I write the documentation before I call the work done. If
I cannot explain a decision in three paragraphs, the decision is still wrong.

## The themes

I published a family of themes for Omarchy. Aqua Ink, Jellypine Night, MangoPi,
Quatre, Breath of the Wild, Tokyo Night++, Adventure Time, Omakase. Each one
starts from a palette and a rule: one accent color, enough contrast, and
everything generated from a `colors.toml`.

A theme is design, but it is also distribution. A beautiful theme that only
exists in a screenshot dies in a week. That is why each repository has an
install command, a preview and an update.

## The radio

[Mangoamp](https://github.com/floatingskies/mangoamp) is the newest project: a
radio player for the terminal, in Go, with 14 live stations. It stays open all
day while I write. It has an "ON AIR" screen, a dancing spectrum and a ticker
with the current track.

I made it because I wanted music without opening a browser, without a login and
without a 300 MB electron app to play a 128 kbps stream.

## The tools

[Float Suite](https://arikcnovais.github.io/float-suite/) grew past what I
planned. It became a web toolbox for creative and academic people: text, image,
notes, math. No account, no cloud, no tracker. What you type stays in the
browser.

And [Arcana Linux](https://floatingskies.github.io/arcana-linux/) keeps going:
PikaOS packages rebuilt for `x86-64-v2`, so an old machine does not die with
`SIGILL`. That is the project that taught me the most about the boring and
necessary part: packaging.

## What stayed out

An honest list of what I did not do:

- I did not write the pagination post I promised myself.
- I did not finish the Surfn map editor.
- I did not fix the backup script that broke in October.
- I did not answer every Float Suite issue. I will.

I am in the integrated high school with IT at IFRO, in person, and I am already
finishing: I passed straight through. After that I want to continue in ADS,
Systems Analysis and Development. The in-person class routine shortens my time
to read issues and test builds at dawn, and I know that time is temporary. That
is why I document: the next me, without time, will need it.

## The thread that ties it together

Looking at the list, the pattern is clear: I build tools that do not ask for
permission. No account, no subscription, no telemetry, no server in the middle.
The software runs on the person's machine and the data stays there.

This is not a crusade against companies. It is a choice about cost. Every login
is a door that can close. Every server is an account that can end. A folder of
static files and one small binary last longer than the business model that
created them.

If you want to follow along, the repositories are all on
[GitHub](https://github.com/floatingskies). The next post should be about
Mangoamp; it deserves a text of its own.
