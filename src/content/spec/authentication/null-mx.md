---
title: Null MX for domains that receive no mail
category: authentication
summary: Publish a single Null MX record for a domain that intentionally accepts no email.
status: recommended
order: 9
updated: "2026-12-25"
relatedSlugs: [sender-policy-framework, dmarc-policy, non-sending-domains]
sources:
  - title: "RFC 7505 — Null MX"
    url: https://www.rfc-editor.org/rfc/rfc7505.html
    publisher: IETF
  - title: "RFC 5321 — Simple Mail Transfer Protocol"
    url: https://www.rfc-editor.org/rfc/rfc5321.html
    publisher: IETF
---

## What it is

A Null MX record explicitly tells sending servers that the domain accepts no mail.

## Why it matters

When MX records are absent, senders can try the domain’s A or AAAA addresses. A website may then receive repeated SMTP connection attempts.

## How to implement

Check that no mailboxes, aliases, replies or bounce addresses depend on the domain. Publish `example.com. IN MX 0 .` as its only MX record. The final dot is the exchange target. Use a mail-capable domain for From and envelope sender addresses. Null MX does not stop others sending as the domain, so also follow [Domains that never send mail](/spec/authentication/non-sending-domains/).

## Common mistakes

- Combining Null MX with a backup mail server.
- Assuming Null MX prevents others from forging the domain.

## Verification

Query public DNS for the exact domain. Expect one MX answer with preference zero and target `.`. Verify that subdomains intended to receive mail still resolve to their own mail servers.
