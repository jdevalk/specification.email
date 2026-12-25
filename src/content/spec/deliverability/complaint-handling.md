---
title: Spam complaint handling
category: deliverability
summary: Subscribe to available feedback loops, connect complaints to recipients safely, suppress them promptly, and monitor complaint rates by message stream.
status: required
order: 3
updated: "2026-12-29"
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
  - title: "RFC 5965 — An Extensible Format for Email Feedback Reports"
    url: https://www.rfc-editor.org/rfc/rfc5965
    publisher: IETF
  - title: "Complaint Feedback Loop"
    url: https://senders.yahooinc.com/complaint-feedback-loop/
    publisher: Yahoo
  - title: "Feedback Loop"
    url: https://support.google.com/mail/answer/6254652
    publisher: Google
  - title: "Postmaster information for iCloud Mail"
    url: https://support.apple.com/en-us/102322
    publisher: Apple
---

## What it is

Some mailbox providers report when a recipient marks a message as spam. Complaint handling converts those reports into suppression and operational insight.

## Why it matters

Mailing a complainer again ignores an explicit negative signal and increases the chance that all mail from the stream is filtered.

## How to implement

Check [bulk sender requirements](/spec/deliverability/bulk-senders/) for provider-specific thresholds. Track aggregate spam rates even when a provider does not identify individual recipients. Register authenticated domains for available feedback loops. When a report identifies a subscriber, match it privately to the recipient and suppress further marketing from that stream immediately. Segment metrics by source, campaign and acquisition path.

### Know what each provider sends

- **Yahoo** reports individual complaints for domains enrolled in its Complaint Feedback Loop. The mail must be DKIM-signed.
- **Gmail** gives aggregate rates only, in Postmaster Tools. Add a `Feedback-ID` header to see them per campaign; that works for large-volume senders whose DKIM domain is verified in Postmaster Tools, above Google’s volume thresholds, and only covers @gmail.com addresses. You cannot trace them to a person.
- **Microsoft** reports individual complaints through the Junk Mail Reporting Program (JMRP), which you enrol in per sending IP range. SNDS is the separate reputation dashboard; it does not carry complaints.
- **iCloud Mail** has no feedback loop.

### Read the report format

Individual reports usually arrive as email in the Abuse Reporting Format (ARF, RFC 5965). Each one is a `multipart/report` message with three parts:

1. Text for a human reader.
2. `message/feedback-report`, with fields such as `Feedback-Type: abuse`.
3. The original message, or only its headers.

RFC 5965 tells you to work from the third part first. The fields in the second are claims by the reporter and may be wrong.

### Make reports traceable

Providers may remove the recipient's address from the report, so do not depend on finding it. Put an opaque recipient token in every message, in the local part of `Message-ID` or in the envelope sender (Return-Path), and look it up when a report arrives. The token must still leave each `Message-ID` unique per message, as RFC 5322 requires. A database key works. An address, or an unsalted hash of one, does not: it exposes the person.

### Check before acting

Reports can be forged to make you suppress someone. Confirm that the report passes authentication for a provider you enrolled with, and that the token matches a message you sent, before you change anything automatically. Send reports that fail either check to a person.

## Common mistakes

- Treating complaints as a dashboard metric but not a suppression event.
- Logging entire message bodies unnecessarily.
- Parsing only the recipient address and dropping reports where it was removed.
- Averaging transactional and marketing streams together.

## Verification

Inject a synthetic complaint into the processing path and confirm the address is excluded from the affected marketing stream across sending applications. Repeat it with the recipient address removed, and with a report from a domain you never enrolled with. The first must still suppress and the second must not. Verify an aggregate report cannot suppress an individual recipient.
