---
title: Internet message format
category: foundations
summary: Every message must use the standard header and body structure, valid line endings, and legal field syntax before it enters SMTP.
status: required
order: 1
updated: "2026-12-25"
relatedSlugs: [header-fields, mime-multipart]
sources:
  - title: "RFC 6532 — Internationalized email headers"
    url: https://www.rfc-editor.org/rfc/rfc6532.html
    publisher: IETF
  - title: RFC 5322 — Internet Message Format
    url: https://www.rfc-editor.org/rfc/rfc5322
    publisher: IETF
  - title: "RFC 5321 §2.3.8 — SMTP lines"
    url: https://www.rfc-editor.org/rfc/rfc5321.html#section-2.3.8
    publisher: IETF
  - title: "VU#302671 — SMTP end-of-data uncertainty can be abused to spoof emails and bypass policies"
    url: https://kb.cert.org/vuls/id/302671
    publisher: CERT Coordination Center
  - title: "SMTP Smuggling"
    url: https://www.postfix.org/smtp-smuggling.html
    publisher: Postfix
---

## What it is

An email is a sequence of header fields, a blank line, and an optional body. RFC 5322 defines the grammar, line length limits, folding rules, and address syntax used after SMTP transport.

## Why it matters

Malformed source may be rewritten, rejected, or interpreted differently by relays, filters, and clients. Authentication signatures also depend on predictable bytes.

## How to implement

Generate messages with a maintained mail library. Aim for at most 78 characters per line. Excluding CRLF, limit each line to 998 characters for ASCII mail or 998 octets for internationalized mail. Use CRLF line endings on the wire, keep each field syntactically valid, and never construct address fields by joining untrusted strings.

### Enforce line endings on mail servers

Only the pair CRLF ends a line in SMTP. A line feed or carriage return on its own is "bare" and must not be sent. RFC 5321 also says servers must not accept a bare line feed as a line ending, or as part of the marker that ends a message.

Many servers accepted them anyway for compatibility. In December 2023 researchers showed the consequence, known as SMTP smuggling: when two servers disagree about where a message ends, text inside one message can be read as a second one. That second message can carry another customer's address and still pass SPF and DMARC, because it arrives from an authorised server.

If you operate mail servers:

- **Update.** Postfix, Exim and Sendmail were all affected, and fixes are available. Include gateways, filtering appliances and backup MX hosts.
- **Receiving:** accept only the standard end-of-message marker. For bare line feeds elsewhere, either reject the message or convert them to CRLF. Rejecting follows RFC 5321. Converting is a compromise that keeps mail from non-compliant software arriving.
- **Relaying:** never pass on bare line endings. Convert or reject them before the message leaves your server.
- **Exceptions:** limit them to named internal devices, not to the internet.

If you only send through a provider, produce CRLF and ask the provider how it handles the rest.

## Common mistakes

- Turning on compatibility with bare line feeds for all clients because one old device needs it.
- Omitting the blank line between headers and body.
- Using a display name as though it were an address.
- Folding a field at an arbitrary byte boundary.

## Verification

Test UTF-8 lines of 998 and 999 octets. Fold or encode oversized content without splitting a character. Inspect the raw delivered source and parse it with an independent standards-aware parser. The parser should report no invalid fields or truncated body. On servers you run, check the version against the vendor's advisory and confirm that the bare line feed setting is active on every internet-facing host.
