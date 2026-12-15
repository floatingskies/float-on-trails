---
title: "What I have been doing: December 2026"
date: "2026-12-13"
leitura: 5
tags: [personal, projects, review]
summary: "Frameworks, themes, terminal radio and tools without accounts. A picture of how I work when nobody asks for anything."
---

Someone asked me this week what I do all day. The short answer is "computer
things". The long answer is this post.

I build in series. It is not haste, it is how I think: one idea pulls the next,
and each small project solves a piece of the next one. December was a month of
closing: I finished things that had been open for months and started less than I
wanted.

## The frameworks

[Trails & Rush](https://github.com/floatingskies/trails-and-rush) is the project
that took the most time. The idea is simple and stubborn: a site is a folder with
conventions, not a pile of configuration. The same design exists twice, in Python
and in Rust, because I wanted to prove the idea did not depend on the language.
Then came [Lua on Moonstone](https://github.com/floatingskies/lua-on-moonstone),
the third member.

This month the guide gained six languages, a sitemap, `robots.txt` and drafts. I
also changed the dev server: it now sends security headers and does not try to
look like a production server. A small detail, but it is the kind that separates
"works on my machine" from "I trust this".

The part nobody sees: I write the documentation before considering the work
done. If I cannot explain a decision in three paragraphs, the decision is still
wrong.

## The themes

I published a family of themes for Omarchy: Aqua Ink, Jellypine Night, MangoPi,
Quatre, Breath of the Wild, Tokyo Night++, Adventure Time and Omakase. Each
starts from a palette and a rule: one accent colour, enough contrast, and
everything generated from `colors.toml`.

A theme is design, but also distribution. A pretty theme that only exists in a
screenshot dies in a week. That is why each repository has an install, preview
and update command. The four themes for Cinnamon 6.8 on Linux Mint 27 came out
too.

## The radio

[Mangoamp](https://github.com/floatingskies/mangoamp) is the newest project: a
radio player for the terminal, in Go. It stays open all day while I write. It has
an ON AIR screen, a dancing spectrum and a ticker with the current track. It
started with 14 stations and today has 44, a playlist, seven themes and volume
over a socket. I made it because I wanted music without opening a browser,
without a login and without a 300 MB electron app to play a 128 kbps stream.

## The tools and the lab

[Float Suite](https://floatingskies.github.io/float-suite/) grew beyond what I
planned. It became a web toolbox for creative and academic work: text, image,
notes, math and beats. No account, no cloud, no tracker. What you type stays in
the browser.

And the packaging work lives at [Float Labs](https://github.com/float-labs-devel),
my organisation on GitHub. The project shipping today is Floatblue, a Fedora
Atomic image with GNOME, GTK4 apps and the `yogurt` CLI. It is the boring and
necessary part: making the system install and keep working on someone else's
machine.

## What was left out

An honest list of what I did not do:

- I did not write the pagination post I promised myself.
- I did not finish the Surfn map editor.
- I did not fix the backup script that broke in October.
- I did not answer every Float Suite issue. I will.

I am in the final year of the integrated high school with IT at IFRO, in person,
and I am already graduating: I passed straight through. After that I want to
continue in ADS, Systems Analysis and Development. The in-person class routine
shortens my time to read issues and test builds at dawn, and I know that time is
temporary. So I document: the next me, without time, will need it.

## The thread that ties it together

Looking at the list, the pattern is clear: I build tools that do not ask for
permission. No account, no subscription, no telemetry, no server in the middle.
The software runs on the person's machine and the data stays there.

It is not a crusade against companies. It is a cost choice. Every login is a door
that can close; every server is an account that can end. A folder of static files
and a small binary last longer than the business model that created them.

If you want to follow along, the repositories are on
[GitHub](https://github.com/floatingskies). The next post should be about
Mangoamp; it deserves a text of its own.
