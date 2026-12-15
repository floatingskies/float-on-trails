---
title: "Android without noise: Quiet and NoteFlow"
date: "2026-07-23"
leitura: 4
tags: [android, kotlin, privacy]
summary: "A whitelist call blocker and a pocket notebook. Two apps that exist because the phone should serve me, not the other way around."
---

My phone became a noisy place. Robocalls, spam, scams, an unknown number at
seven in the evening. The market answer is an app that asks for every
permission, shows ads and sends your contacts to a server.

I did the opposite.

## Quiet

**Quiet** blocks unwanted calls with a whitelist: if the number is not in the
allowed contacts, the call ends, with no ring and no notification.

What matters is the model. It is not a blocklist you keep feeding; it is a
permission list. Silence is the default, and only what matters gets through.
Three reasons for that:

- **Scams change numbers.** A blocklist chases them; a whitelist does not.
- **An unknown number is rarely urgent.** Someone who needs you uses another
  channel.
- **Fewer decisions.** There is no "should I block this?". It is already
  blocked.

Quiet is free, with no ads, no paywall and no tracking. It is a Kotlin app, open
source, with the APK in the [GitHub](https://github.com/floatingskies/quiet)
releases.

The cost is honest: a call from a new number is blocked. That is the feature,
not the bug. Anyone who needs to answer every number is not the audience.

## NoteFlow

**NoteFlow** is a notes, sketch and journal app, also in Kotlin. It exists
because opening an app that asks for an account to write two lines is absurd.

Writing on a phone should be like writing on paper: open, write, close. No
forced sync, no subscription, no "upgrade to export".

## What both have in common

- **Local first.** The data stays on the device.
- **No account.** No sign-up, no login, no profile.
- **One job.** Quiet blocks; NoteFlow writes. No "super app".
- **Open code.** You can read it, build it and change it.

## What Android taught me

Permission is design. Every permission an app asks for is a promise to the
person using it. An app that asks for contacts, phone, storage and location to
work does not deserve trust.

I also learned that the system is hostile to small apps: an SDK update breaks
things, the vendor kills background processes, the store charges a fee.
Publishing the APK straight on GitHub solves distribution and gives control
back.

## The default I want

Software should disappear when it is not in use. Quiet does not show up.
NoteFlow opens when I call it.

That is all I ask from a phone app.
