---
title: Required message header fields
category: foundations
summary: Each message needs a valid Date, From, and globally unique Message-ID, with recipient and subject fields that match its purpose.
status: required
order: 2
updated: "2026-12-29"
relatedSlugs:
  [
    message-format,
    header-injection,
    dkim-signatures,
    subject-and-preview-text,
    sender-identification,
  ]
sources:
  - title: RFC 5322 — Originator and destination fields
    url: https://www.rfc-editor.org/rfc/rfc5322#section-3.6
    publisher: IETF
  - title: "Email sender guidelines"
    url: https://support.google.com/mail/answer/81126
    publisher: Google
  - title: RFC 6376 — DomainKeys Identified Mail Signatures
    url: https://www.rfc-editor.org/rfc/rfc6376
    publisher: IETF
---

## What it is

Header fields identify the author, creation time, recipients, subject, and message instance. `Date` and `From` are required by the Internet Message Format; a stable, unique `Message-ID` supports threading and diagnostics. RFC 5322 says `Message-ID` should be present rather than must, but Gmail's sender guidelines ask for one on every message.

## Why it matters

Missing or contradictory identity fields look suspicious to filters and confuse recipients. Duplicate message identifiers can collapse unrelated messages into one thread.

## How to implement

Set one valid `From`, an accurate `Date`, and a new `Message-ID` for each logical message. Use `Reply-To` only when replies should go elsewhere. Keep the visible identity consistent with the authenticated domain.

### Send each field once

A message may contain at most one `From`, `Sender`, `Reply-To`, `To`, `Cc`, `Bcc`, `Subject`, `Date`, `Message-ID`, `In-Reply-To` and `References` (RFC 5322 §3.6). Put several recipients in one `To` field, separated by commas. Receivers disagree about which copy of a duplicate to show or check, so duplicates look like an attack. [DKIM](/spec/authentication/dkim-signatures/) can protect signed messages against added copies, but only if the signer oversigns: listing a field once more in `h=` than it occurs, such as `h=from:from:`, so an added copy breaks the signature.

### Say who the message is from

- `From` names the author. Gmail’s sender guidelines say it should hold one address. Do not put a mailbox there that does not belong to the author, such as a customer's address on a contact form notification. Use your own address and put theirs in `Reply-To`.
- If someone else transmits the message for the author, name them in `Sender`. A `From` with more than one address must have a `Sender`.
- Keep the display name short, recognisable and the same between messages. Do not put a different email address, a subject line or a verification symbol in it.

### Keep conversations together

A reply should carry `In-Reply-To` with the `Message-ID` it answers, and `References` with the earlier identifiers of the conversation. For a series of notifications about one ticket or order, give each message its own `Message-ID` and point `In-Reply-To` and `References` at the first one. Clients choose how to group messages, so test the result. Start a subject with `Re:` only on a real reply.

## Common mistakes

- Reusing one `Message-ID` for a whole thread instead of referring to it.
- Reusing a `Message-ID` across retries that contain different content.
- Putting a recipient list in visible `To` when it should be private.
- Using a no-reply address when replies are an expected support path.

## Verification

View raw source in two mailbox providers. Confirm the fields parse, that each occurs once, represent the intended identities, and produce the expected reply and thread behaviour.
