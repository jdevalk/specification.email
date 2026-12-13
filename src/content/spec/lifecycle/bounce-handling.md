---
title: Delivery status and bounce handling
category: lifecycle
summary: Classify SMTP and delivery-status failures, stop permanent retries, back off temporary failures, and connect outcomes to the correct recipient.
status: required
order: 2
updated: "2026-12-13"
relatedSlugs: [list-hygiene, retry-expiry]
sources:
  - title: "High-volume sender requirements"
    url: https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730
    publisher: Microsoft
  - title: RFC 3463 — Enhanced Mail System Status Codes
    url: https://www.rfc-editor.org/rfc/rfc3463
    publisher: IETF
  - title: RFC 3464 — Delivery Status Notifications
    url: https://www.rfc-editor.org/rfc/rfc3464
    publisher: IETF
---

## What it is

Bounces and delivery-status notifications describe failed or delayed recipients with SMTP replies and structured enhanced status codes.

## Why it matters

A permanent refusal stops retries of that delivery. The reason determines whether the address remains usable. Temporary failures need bounded retry. Treating both alike either wastes capacity or drops recoverable mail.

## How to implement

Parse machine-readable status data, preserve the original recipient correlation, distinguish 4.x.x from 5.x.x outcomes, and apply policy by failure class using structured codes.

Suppress a confirmed nonexistent mailbox (`5.1.1`). A policy refusal (`5.7.1`) or sender authentication failure such as Outlook’s `5.7.515` calls for investigation of the sending path. Keep the address eligible after the issue is resolved.

## Common mistakes

- Matching only English diagnostic phrases.
- Suppressing an address after one ambiguous timeout.
- Sending bounces to an unverified visible From address.

## Verification

Replay fixtures for user unknown, mailbox full, policy block, DNS failure, timeout, and delayed delivery. Compare the suppression store after a `5.1.1` and a `5.7.1` in isolated tests. Only the unknown mailbox should be suppressed.
