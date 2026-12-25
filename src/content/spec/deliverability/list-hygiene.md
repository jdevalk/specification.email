---
title: Recipient list hygiene
category: deliverability
summary: Confirm subscriptions, suppress invalid addresses and complaints, and set a clear inactivity policy for campaigns.
status: required
order: 2
updated: "2026-12-13"
relatedSlugs: [bounce-handling, complaint-handling, address-verification]
sources:
  - title: "Email subscription guidelines"
    url: https://support.google.com/mail/answer/15263077
    publisher: Google
  - title: "RFC 3463 — Enhanced mail system status codes"
    url: https://www.rfc-editor.org/rfc/rfc3463.html
    publisher: IETF
  - title: Gmail email sender guidelines
    url: https://support.google.com/mail/answer/81126
    publisher: Google
---

## What it is

List hygiene keeps the recipient set current, permissioned, and reachable. It combines acquisition controls, suppression, bounce processing, and inactivity policy.

## Why it matters

Repeated sends to invalid or unwilling recipients create complaints and negative reputation signals that affect wanted mail too.

## How to implement

Record consent and confirm subscriptions. Suppress complaints and confirmed invalid mailboxes immediately. Classify [bounce reasons](/spec/lifecycle/bounce-handling/) before removing an address. Define an inactivity period using signals beyond opens, which image proxies can distort. Check [bulk sender requirements](/spec/deliverability/bulk-senders/) for list identity and confirmation rules.

## Common mistakes

- Buying or scraping addresses.
- Re-importing suppressed recipients from another system.
- Retrying permanent failures as though they were temporary.

## Verification

Trace sample recipients from acquisition through suppression. Confirm every send path applies the same central suppression data before queueing.
