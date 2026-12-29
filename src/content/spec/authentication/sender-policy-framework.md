---
title: Sender Policy Framework (SPF)
category: authentication
summary: Publish one bounded SPF policy that authorizes legitimate envelope senders without exceeding DNS lookup limits or permitting the world.
status: required
order: 1
updated: "2026-12-29"
relatedSlugs: [dkim-signatures, dmarc-policy, authentication-results]
sources:
  - title: RFC 7208 — Sender Policy Framework
    url: https://www.rfc-editor.org/rfc/rfc7208
    publisher: IETF
  - title: "RFC 9989 §7.1 — DMARC issues specific to SPF"
    url: https://www.rfc-editor.org/rfc/rfc9989.html#section-7.1
    publisher: IETF
  - title: "SubdoMailing: hijacked major-brand subdomains"
    url: https://guard.io/labs/subdomailing-thousands-of-hijacked-major-brand-subdomains-found-bombarding-users-with-millions
    publisher: Guardio Labs
---

## What it is

SPF lets a domain publish which hosts may send SMTP mail using that domain in the envelope sender or HELO identity.

## Why it matters

Receivers use SPF as one authentication signal and as one path to DMARC alignment. A broken record can make legitimate mail fail before content is considered.

## How to implement

Publish exactly one TXT policy per domain. Authorize only current senders, limit evaluation to ten DNS-causing terms across nested `include` and `redirect` paths, and finish with a deliberate `~all` or `-all`.

### Choose the ending

- **`~all`** suits domains that send mail. A receiver can reject an SPF `fail` before it sees the message, so with `-all` a forwarded message can be lost even though its aligned DKIM signature would have passed DMARC. Those rejections never appear in DMARC aggregate reports either.
- **`-all`** suits domains that send no mail: `v=spf1 -all`.
- **`+all`** authorises every host on the internet. Never publish it. A record with no `all` and no `redirect` ends as neutral, which protects little.

A softfail does not weaken DMARC. A message that fails both SPF and DKIM still fails DMARC and gets your DMARC policy.

### Avoid terms that break

- Do not publish `ptr`. RFC 7208 says it should not be used: it is slow and unreliable.
- RFC 7208 says receivers should limit lookups that return no answer, called void lookups, to two, and the limit may be configurable. A third void lookup can produce `permerror`, even when you are well under the limit of ten, so stay within two.
- An `include` of a domain that has no SPF record produces `permerror` for your whole record when evaluation reaches it.

### Remove senders you no longer use

Every `include`, `a` or `mx` that names another domain lets its owner authorise hosts to send as you. If that domain lapses, whoever registers it next inherits the permission. The same applies to a subdomain with a CNAME to a lapsed domain, because it takes on that domain's SPF record. In 2024 Guardio Labs reported more than 8,000 domains abused for spam in these two ways, many belonging to well-known organisations.

When you leave a provider, remove its SPF term, DKIM records, bounce domain and tracking CNAMEs. Review the full list at least yearly.

## Common mistakes

- Publishing multiple SPF records.
- Adding broad providers that do not send for the domain.
- Leaving a former provider's `include` or CNAME in place.
- Assuming SPF authenticates the visible `From` address by itself.

## Verification

Resolve the record from public DNS, count evaluated DNS-causing terms, and inspect `Authentication-Results` on messages from every sending source. Test paths with ten and eleven DNS-causing terms. The latter must return `permerror`. Check that every name in the record resolves, belongs to a provider you still use and is not up for registration.
