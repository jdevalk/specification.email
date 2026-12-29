---
title: Domains that never send mail
category: authentication
summary: Give every domain and subdomain that sends no mail an SPF record that authorises nobody and a DMARC policy of reject.
status: recommended
order: 10
updated: "2026-12-29"
relatedSlugs: [null-mx, sender-policy-framework, dmarc-policy]
sources:
  - title: "RFC 7208 — Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1"
    url: https://www.rfc-editor.org/rfc/rfc7208.html
    publisher: IETF
  - title: "RFC 9989 — Domain-Based Message Authentication, Reporting, and Conformance (DMARC)"
    url: https://www.rfc-editor.org/rfc/rfc9989.html
    publisher: IETF
  - title: "Protecting Parked Domains Best Common Practices (June 2022)"
    url: https://www.m3aawg.org/M3AAWG-Protecting-Parked-Domains-BCP-update-2022-06
    publisher: M3AAWG
  - title: Protect domains that do not send email
    url: https://www.gov.uk/guidance/protect-domains-that-dont-send-email
    publisher: GOV.UK
---

## What it is

Many organisations own domains that send no mail: defensive registrations, retired brands and hostnames that only serve a website. A few static DNS records tell receivers to treat any mail claiming to come from them as forged.

A domain you do not send from still needs email records. Without them, a receiver has no published statement that a message using that name is false.

## Why it matters

An unprotected domain with a familiar name is ready-made spoofing material. Locking it down is also safer than enforcing DMARC on an active domain: there is no legitimate mail to break.

## How to implement

First confirm the domain sends nothing. Check invoicing, monitoring, web forms and old suppliers, and look for the name in both `From` and bounce addresses.

Then publish:

```txt
example.com.         TXT  "v=spf1 -all"
*.example.com.       TXT  "v=spf1 -all"
_dmarc.example.com.  TXT  "v=DMARC1; p=reject"
```

The SPF record authorises no host. The DMARC policy covers the domain and its subdomains unless `sp` or `np` says otherwise. Aggregate reports are optional here. If you want them, send them to a domain that accepts mail; that domain must publish a record agreeing to receive them.

The wildcard only answers for names that do not exist. A name with any record of its own, such as `www` with an A record, needs its own SPF record. A name that is a CNAME cannot have one: it returns whatever its target publishes, so there you depend on DMARC.

If the domain also receives no mail, add a [Null MX record](/spec/authentication/null-mx/).

Publish no DKIM record by default, as M3AAWG's parked-domains guidance advises. No key is needed, because a signature cannot verify without one, and if the domain used to send, remove its old selectors. If you actively watch DMARC reports, GOV.UK's variant is an empty wildcard key, `*._domainkey.example.com. TXT "v=DKIM1; p="`, which states explicitly that every selector is revoked. Either way, no signature passes.

### When one subdomain does send

Publish that subdomain's own SPF, [DKIM](/spec/authentication/dkim-signatures/) and [DMARC](/spec/authentication/dmarc-policy/) records before setting `p=reject` on the parent. Without its own DMARC record, the subdomain inherits the parent's reject policy.

## Common mistakes

- Relying on Null MX to stop spoofing. It says the domain receives no mail and says nothing about sending.
- Publishing SPF without DMARC. SPF checks the envelope sender, not the `From` address people see.
- Assuming the wildcard SPF record covers hostnames that already exist.
- Leaving a former supplier's `include` or DKIM records on a retired domain.

## Verification

Query the SPF record at the domain, at each hostname that has its own records and at a name that does not exist. Apart from CNAMEs, each must return exactly `v=spf1 -all`. Query `_dmarc` and expect `p=reject`. Repeat this for every registered domain, taking the list from your registrar rather than from memory.
