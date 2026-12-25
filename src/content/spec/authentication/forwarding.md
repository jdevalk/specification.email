---
title: Forwarding, mailing lists and ARC
category: authentication
summary: Check authentication after forwarding and list edits. Preserve valid signatures and assess the trustworthiness of any ARC chain.
status: recommended
order: 8
updated: "2026-12-29"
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
  - title: "Reclassifying ARC as Historic (closed working group draft)"
    url: https://datatracker.ietf.org/doc/draft-ietf-dmarc-arc-to-historic/
    publisher: IETF
  - title: "Postmaster information for iCloud Mail"
    url: https://support.apple.com/en-us/102322
    publisher: Apple
---

## What it is

A forwarder relays a message to another address. A mailing list may also edit it. Authenticated Received Chain (ARC) lets intermediaries sign a record of earlier authentication results.

## Why it matters

The forwarder’s IP may fail the original sender’s SPF check. Adding a footer or changing a signed subject can also break DKIM, leaving no aligned identifier for DMARC.

## How to implement

Preserve signed headers and body content where possible. If you edit messages, as a mailing list does, sign the outgoing version with your own domain's DKIM key. That signature does not align with the author's `From`, so mailing list software usually also changes `From` to an address at the list's own domain.

### Where ARC stands

Do not treat ARC as the fix for broken authentication. RFC 8617 has been Experimental since 2019, and RFC 9989 (May 2026) says none of the methods for keeping `From` unmodified through a list, ARC included, has become widely used.

A DMARC working group draft proposed marking RFC 8617 Historic. The group closed the draft on 3 December 2026. Its recorded consensus is that the step is premature and will likely be taken up later alongside DKIM2, the proposed successor to DKIM. ARC is therefore neither retired nor on the way to becoming a standard.

- **Forwarding to iCloud Mail:** Apple's bulk mail requirements still ask for ARC headers on forwarded mail.
- **Sealing:** if you seal, authenticate the incoming message before editing it, then seal the outgoing version.
- **Receiving:** a valid chain proves who sealed the message, not that the sealer is honest or what it changed. Use it only for sealers you have decided to trust.
- **New deployments:** add ARC only when a destination you forward to asks for it.

## Common mistakes

- Treating a valid ARC chain as a DMARC pass.
- Relying on ARC to rescue mail whose signature you broke. Few receivers will act on it.
- Testing only direct mail before enforcing a domain policy.

## Verification

Send one message directly, through an alias and through a list that adds a footer. Compare SPF, DKIM and DMARC at each destination. Where ARC is present, check chain validity and the identity of each sealer separately.
