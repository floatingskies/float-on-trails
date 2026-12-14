---
title: "Quiet grew: call blocking with real rules"
date: "2026-12-09"
leitura: 6
tags: [android, kotlin, privacy, tools]
summary: "The app stopped being only an allowlist. It gained night mode, pause, area code blocking, a searchable history and CSV export."
---

In July I wrote about [Quiet](https://github.com/floatingskies/quiet), an Android
app that blocks calls with an allowlist. The idea is the same: if the number is
not approved, the call does not ring.

What changed is that the allowlist alone was too harsh. Sometimes you wait for a
call from a new number. Sometimes you want silence only at night. Sometimes you
want to block a whole area code, not each number.

So the app grew. This post is about that.

## What came in

- **Scheduled night mode.** You pick the hours and the app blocks everything at
  night, with interval validation.
- **Temporary pause** for 1, 8 or 24 hours, with automatic resume.
- **Blocking by area code or prefix.** You can bar a whole region.
- **Private and international call blocking**, each with its own option.
- **A blocklist** that wins over the trusted list.
- **Emergency bypass.** 190, 192, 193, 197, 112 and 911 can pass, if you turn the
  option on.
- **Frequent caller.** Three attempts or more and the app flags the number.
- **Searchable local history**, with filters by period, and **CSV export**.
- **JSON backup and restore**, without replacing contacts you already have.
- **Contact import** in one tap.
- Light, dark or system theme, and a Material Design 3 interface.

## The allowlist is still the center

None of this changes the main rule. Silence is the default; what matters gets
through.

The new options exist for the exception case, not to become an app of endless
settings. Whoever just wants silence installs it, imports contacts and forgets.

One choice I kept: an empty list blocks everything. It is scary, and it is right.
If you did not build the list, the app does not invent one.

## The honest cost

The app is still shipped as a debug APK. That means:

- It is not in a store.
- Builds from different CI runs can have different signatures, so you may need
  to uninstall before updating.
- There is no sync between devices. The list stays on the phone.

For what the app does, I prefer it this way. A call blocker with an account and a
cloud would be a blocker keeping your contacts somewhere else.

## Project page

Quiet got a page at
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet). It has a
description, screenshots and the link to the latest APK.

Publishing the APK straight on GitHub solved distribution, but without a page
the project looked abandoned. Now there is a place to send when someone asks
what it is.

## What comes next

- Test night mode with the system alarm on different devices.
- Improve importing numbers with strange formatting.
- Publish a signed build so updates do not need an uninstall.

The code is at [floatingskies/quiet](https://github.com/floatingskies/quiet). It
is Kotlin, with no ads, no paywall and no tracking.
