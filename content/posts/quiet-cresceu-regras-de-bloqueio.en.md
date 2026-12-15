---
title: "Quiet grew: call blocking with real rules"
date: "2026-12-09"
leitura: 5
tags: [android, kotlin, privacy, tools]
summary: "The app is no longer just a whitelist. It gained night mode, pause, area-code blocking, searchable history and CSV export."
---

In July I wrote about [Quiet](https://github.com/floatingskies/quiet), an
Android app that blocks calls with a whitelist. The idea is the same: if the
number is not allowed, the phone does not ring.

What changed was the rest. A whitelist alone was too harsh. Sometimes you are
waiting for a call from a new number; sometimes you want silence only at night;
sometimes you want to block a whole area code, not each number. So the app
grew.

## What is new

- **Scheduled night mode**, with time range validation.
- **Temporary pause** for 1, 8 or 24 hours, with automatic resume.
- **Blocking by area code or prefix**, to stop a whole region.
- **Blocking of private and international calls**, each with its own switch.
- **A blocked list** that wins over the trusted list.
- **Emergency exception.** 190, 192, 193, 197, 112 and 911 get through if you
  turn it on.
- **Frequent caller.** Three tries or more and the app flags the number.
- **Searchable local history**, with date filters, and **CSV export**.
- **Backup and restore in JSON**, without overwriting existing contacts.
- **One-tap contact import.**
- Light, dark or system theme, with a Material Design 3 interface.

## The whitelist stays at the centre

None of this changes the main rule: silence is the default, and only what
matters gets through. The new options exist for the exception, not to turn the
app into an endless settings screen. If you only want silence, install it,
import your contacts and forget it.

One choice I kept: an empty list blocks everything. It is scary, and it is
right. If you did not build the list, the app does not invent one.

## The honest cost

Quiet is still shipped as a debug APK. That means:

- It is not in a store.
- Builds from different CI runs may have different signatures, so you may need
  to uninstall before updating.
- There is no sync between devices. The list stays on the phone.

For what the app does, I prefer it this way. A call blocker with an account and
a cloud would be a blocker storing your contacts somewhere else.

## Project page

Quiet got a page at
[floatingskies.github.io/quiet](https://floatingskies.github.io/quiet), with a
description, screenshots and the link to the latest APK. Publishing the APK on
GitHub solved distribution; the page solved the question of what the project
was.

## What comes next

- Test night mode against the system alarm on different phones.
- Improve importing numbers with odd formatting.
- Ship a signed build so updates do not need an uninstall.

The code is at [floatingskies/quiet](https://github.com/floatingskies/quiet).
It is Kotlin, with no ads, no paywall and no tracking.
