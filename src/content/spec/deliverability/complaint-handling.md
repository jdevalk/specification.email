---
title: Spam complaint handling
category: deliverability
summary: Subscribe to available feedback loops, connect complaints to recipients safely, suppress them promptly, and monitor complaint rates by message stream.
status: required
order: 3
updated: "2026-12-13"
relatedSlugs: [list-hygiene, one-click-unsubscribe, role-mailboxes]
sources:
  - title: "Email sender guidelines FAQ"
    url: https://support.google.com/mail/answer/14229414
    publisher: Google
  - title: "Sender requirements FAQ"
    url: https://senders.yahooinc.com/faqs/
    publisher: Yahoo
  - title: RFC 6449 — Complaint Feedback Loop Operational Recommendations
    url: https://www.rfc-editor.org/rfc/rfc6449
    publisher: IETF
---

## What it is

Some mailbox providers report when a recipient marks a message as spam. Complaint handling converts those reports into suppression and operational insight.

## Why it matters

Mailing a complainer again ignores an explicit negative signal and increases the chance that all mail from the stream is filtered.

## How to implement

Check [bulk sender requirements](/spec/deliverability/bulk-senders/) for provider-specific thresholds. Track aggregate spam rates even when a provider does not identify individual recipients. Register authenticated domains for available feedback loops. When a report identifies a subscriber, match it privately to the recipient and suppress further marketing from that stream immediately. Segment metrics by source, campaign and acquisition path.

## Common mistakes

- Treating complaints as a dashboard metric but not a suppression event.
- Logging entire message bodies unnecessarily.
- Averaging transactional and marketing streams together.

## Verification

Inject a synthetic complaint into the processing path and confirm the address is excluded from the affected marketing stream across sending applications. Verify an aggregate report cannot suppress an individual recipient.
