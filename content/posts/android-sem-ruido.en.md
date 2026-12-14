---
title: "Android without noise: Quiet and NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privacy]
summary: "A call blocker with an allowlist and a pocket notebook. Two apps that exist because the phone should serve me, not the other way around."
---

My phone became a loud place. Robot calls, spam, scams, unknown numbers at 7 pm.
The market answer is to install an app that asks for every permission, shows
an ad and sends your contacts to a server.

I did the opposite.

## Quiet

**Quiet** blocks unwanted calls with an allowlist: if the number is not in the
approved contacts, the call ends, with no alert and no notification.

The important part is the model. It is not a blocklist you feed forever. It is
a permission list. Silence is the default; what matters gets through.

Why an allowlist:

- **Scams change numbers.** A blocklist chases them. An allowlist does not.
- **An unknown number is rarely urgent.** People who need you use another
  channel.
- **Fewer decisions.** There is no "should I block this?". It is already
  blocked.

The project is free, with no ads, no paywall and no data tracking. It is a
Kotlin app, open source, with the APK published in the releases.

The honest cost: a call from a new number is blocked. That is the feature, not
the defect. Someone who must take calls from any number is not the audience.

## NoteFlow

**NoteFlow** is an app for notes, sketches and a journal. Also in Kotlin. It
exists because opening an app that asks for an account to write two lines is
absurd.

Writing on a phone should be like writing on paper: open, write, close. No
forced sync, no subscription, no "upgrade to export".

## What both share

- **Local first.** The data stays on the device.
- **No account.** No sign-up, no login, no profile.
- **One job.** Quiet blocks. NoteFlow writes. No "super app".
- **Open source.** You can read it, compile it and change it.

## What Android taught me

Permission is design. Every permission the app asks for is a promise you make
to the user. An app that asks for contacts, phone, storage and location to work
simply does not deserve trust.

I also learned that the system is hostile to small apps: an SDK update breaks
the build, the maker kills background processes, the store charges a fee.
Publishing an APK straight on GitHub solves distribution and gives control back.

## The pattern I want

Software should disappear when it is not in use. Quiet does not show up.
NoteFlow opens when I call it.

That is all I ask from a phone app.
