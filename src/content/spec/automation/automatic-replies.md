---
title: Automatic replies and loop prevention
category: automation
summary: Prevent automated responders from replying to each other or repeatedly notifying the same sender.
status: required
order: 4
updated: "2026-12-13"
relatedSlugs: [header-fields, bounce-handling]
sources:
  - title: "RFC 3834 — Recommendations for automatic responses to electronic mail"
    url: https://www.rfc-editor.org/rfc/rfc3834.html
    publisher: IETF
---

## What it is

A vacation responder or ticket system sends a reply without a person reviewing the incoming message.

## Why it matters

Two responders can keep a conversation going indefinitely. A forged return address can also send unwanted replies to a third party.

## How to implement

For vacation replies, skip messages with a null envelope sender or an `Auto-Submitted` value other than `no`. Avoid replies to list traffic. Use the original envelope return address, mark the response `Auto-Submitted: auto-replied` and limit repeat replies per sender over a defined period.

## Common mistakes

- Replying to a delivery failure notice.
- Starting a new rate limit for every Message-ID.

## Verification

Deliver two ordinary messages from one sender during the limit period. Expect one marked reply. Repeat with a null return path and with `Auto-Submitted: auto-replied` from fresh test senders. Expect no replies.
