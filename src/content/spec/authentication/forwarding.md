---
title: Forwarding, mailing lists and ARC
category: authentication
summary: Check authentication after forwarding and list edits. Preserve valid signatures and assess the trustworthiness of any ARC chain.
status: recommended
order: 8
updated: "2026-12-13"
relatedSlugs:
  [dmarc-policy, dkim-signatures, sender-policy-framework, authentication-results]
sources:
  - title: "RFC 9989 — DMARC interoperability"
    url: https://www.rfc-editor.org/rfc/rfc9989.html
    publisher: IETF
  - title: "RFC 8617 — Authenticated Received Chain"
    url: https://www.rfc-editor.org/rfc/rfc8617.html
    publisher: IETF
  - title: "RFC 7960 — DMARC and indirect email flows"
    url: https://www.rfc-editor.org/rfc/rfc7960.html
    publisher: IETF
---

## What it is

A forwarder relays a message to another address. A mailing list may also edit it. Authenticated Received Chain (ARC) lets intermediaries sign a record of earlier authentication results.

## Why it matters

The forwarder’s IP may fail the original sender’s SPF check. Adding a footer or changing a signed subject can also break DKIM, leaving no aligned identifier for DMARC.

## How to implement

Preserve signed headers and body content where possible. If you operate an intermediary that uses ARC, authenticate the incoming message before editing it and seal the outgoing version. ARC is experimental. A receiving system must decide which sealers it trusts before relying on their claims.

## Common mistakes

- Treating a valid ARC chain as a DMARC pass.
- Testing only direct mail before enforcing a domain policy.

## Verification

Send one message directly, through an alias and through a list that adds a footer. Compare SPF, DKIM and DMARC at each destination. Where ARC is present, check chain validity and the identity of each sealer separately.
