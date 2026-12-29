---
title: DMARC alignment and policy
category: authentication
summary: Publish DMARC, align SPF or DKIM with the visible From domain, monitor reports and choose a policy that accounts for forwarding and mailing lists.
status: required
order: 3
updated: "2026-12-13"
relatedSlugs:
  [sender-policy-framework, dkim-signatures, non-sending-domains, authentication-results]
sources:
  - title: "RFC 9989 — DMARC alignment and policy"
    url: https://www.rfc-editor.org/rfc/rfc9989.html
    publisher: IETF
  - title: "RFC 9990 — DMARC aggregate reporting"
    url: https://www.rfc-editor.org/rfc/rfc9990.html
    publisher: IETF
  - title: "RFC 9991 — DMARC failure reporting"
    url: https://www.rfc-editor.org/rfc/rfc9991.html
    publisher: IETF
  - title: "RFC 7489 §6.3 — How legacy receivers handle unknown tags"
    url: https://www.rfc-editor.org/rfc/rfc7489.html#section-6.3
    publisher: IETF
---

## What it is

DMARC binds the domain people see in `From` to an authenticated SPF or DKIM domain, then publishes handling and reporting preferences.

## Why it matters

Alignment makes authentication meaningful to recipients and gives domain owners visibility into legitimate and abusive use.

## How to implement

Publish a TXT record at `_dmarc.example.com` for the domain `example.com`. Start with `p=none` and an aggregate reporting address, for example `v=DMARC1; p=none; rua=mailto:dmarc@example.com`. Inventory legitimate senders and test subdomains. RFC 9989 uses a DNS tree walk for policy discovery. Compare inherited policies with what older receivers find using public suffix lists.

The `pct` tag is obsolete. Test mode (`t=y`) asks receivers that support it to apply a policy one level below the published policy.

**Older receivers may enforce the full policy immediately.** Receivers following RFC 7489 ignore unknown tags such as `t=y`. With `p=reject; t=y`, they may reject messages that fail DMARC during testing. Keep `p=none` until you are ready for receivers to enforce a stricter policy.

For domains whose users may post to [mailing lists](/spec/authentication/forwarding/), RFC 9989 advises against `p=reject`. If considering it anyway, compare at least a month of aggregate reports at `p=none` with an equally long period at `p=quarantine`. Domains publishing `p=reject` must apply valid DKIM signatures. SPF alone is insufficient because forwarding can change the sending IP.

Keep aggregate reports separate from optional failure reports (`ruf`), which can contain personal data. Restrict access and retention. Check [bulk sender requirements](/spec/deliverability/bulk-senders/) for each destination.

## Common mistakes

- Expecting `p=none` to request blocking.
- Enforcing before forgotten senders are aligned.
- Reading pass rates without separating legitimate sources from abuse.

## Verification

Inspect `Authentication-Results` for `dmarc=pass` and confirm the passing identifier aligns with `From`. Compare direct delivery, an alias and a list that changes the subject. Confirm the report parser accepts RFC 9990 and legacy aggregate reports.
