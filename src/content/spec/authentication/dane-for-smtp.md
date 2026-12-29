---
title: DANE for SMTP
category: authentication
summary: Publish DNSSEC-signed TLSA records for your MX hosts so sending servers can verify their certificates without trusting the CA system alone.
status: recommended
order: 7
updated: "2026-12-29"
relatedSlugs: [starttls, mta-sts, tls-reporting]
sources:
  - title: RFC 7672 — SMTP Security via Opportunistic DANE TLS
    url: https://www.rfc-editor.org/rfc/rfc7672
    publisher: IETF
  - title: RFC 6698 — The DNS-Based Authentication of Named Entities (DANE) TLSA Protocol
    url: https://www.rfc-editor.org/rfc/rfc6698
    publisher: IETF
  - title: RFC 7671 — Updates and Operational Guidance for DANE
    url: https://www.rfc-editor.org/rfc/rfc7671
    publisher: IETF
  - title: "RFC 4033 — DNS Security Introduction and Requirements"
    url: https://www.rfc-editor.org/rfc/rfc4033
    publisher: IETF
---

## What it is

DANE publishes the expected certificate or public key of each MX host as a TLSA record at `_25._tcp.mx.example.com`. Because the record is signed with DNSSEC, a sending server can trust it and must use TLS with a matching certificate.

## Why it matters

It closes the same downgrade gap as MTA-STS, but through DNS instead of a web server, and it does not depend on a sender trusting every public CA. Several mailbox providers and governments validate it by default.

## How to implement

Each MX host must already offer [STARTTLS](/spec/authentication/starttls/). Sign both the domain and the MX host's zone with DNSSEC. Publish a `3 1 1` TLSA record (SHA-256 of the server's public key) for each MX, or `2 1 1` for the issuing CA. Before a key or certificate changes, publish the new record next to the old one and wait at least the record's TTL before switching.

### Sign the mail domain itself

Two DNS zones are involved, and they are often run by different parties. The MX record for `example.com` is in your zone. The address and TLSA records for `mx.provider.example` are in your provider's.

A provider with signed TLSA records protects the connection to its own servers. It cannot protect the step before that. If `example.com` is unsigned, an attacker who can forge DNS answers can send mail to a different MX host, and DANE never gets to check the right one. RFC 7672 says DANE can authenticate delivery to the intended domain only when the MX lookup is itself validated.

Sign your own domain even if you do not run a mail server and even if your provider has no TLSA records yet. The website specification rates DNSSEC optional for the web, where certificate transparency and CAA do the work; for mail it is load-bearing, because DANE validation of the MX host starts from your signed MX record. DNSSEC also lets receivers that validate detect forged SPF, DKIM and DMARC answers. It does not encrypt anything.

Signing adds a way to fail. If signatures expire or the DS record at your registrar no longer matches your keys, senders that validate defer your mail and eventually bounce it; senders that do not validate may still deliver. Publish the DS record at your registrar and keep it matching your keys. Use a DNS host that re-signs automatically. The [DNSSEC page](https://specification.website/spec/security/dnssec/) of the website specification covers setup.

## Common mistakes

- Publishing TLSA records in a zone that is not DNSSEC-signed, so nobody can use them.
- Assuming a provider with DANE covers you while your own domain is unsigned.
- Rotating the key before the new TLSA record is published, which makes compliant senders stop delivering.
- Pinning a `3 1 1` record to a certificate whose key changes on every automatic renewal.
- Forgetting MX hosts run by another provider, who must publish their own records.

## Verification

Query the TLSA records with a validating resolver, check that the DNSSEC chain is intact for both the mail domain's MX record and each MX host, and compare the hash with each MX's certificate after STARTTLS. Read TLS reports for `tlsa-invalid` or `dnssec-invalid` failures.
