---
title: Encrypted mail submission and access
category: authentication
summary: Require TLS and authentication wherever people or applications send mail through your server or read it, preferring implicit TLS on ports 465, 993 and 995.
status: required
order: 11
updated: "2026-12-29"
relatedSlugs: [starttls, sender-policy-framework]
sources:
  - title: "RFC 8314 — Cleartext Considered Obsolete: Use of Transport Layer Security (TLS) for Email Submission and Access"
    url: https://www.rfc-editor.org/rfc/rfc8314.html
    publisher: IETF
  - title: "RFC 8997 — Deprecation of TLS 1.1 for Email Submission and Access"
    url: https://www.rfc-editor.org/rfc/rfc8997.html
    publisher: IETF
  - title: "RFC 6409 — Message Submission for Mail"
    url: https://www.rfc-editor.org/rfc/rfc6409.html
    publisher: IETF
  - title: RFC 7208 — Sender Policy Framework
    url: https://www.rfc-editor.org/rfc/rfc7208
    publisher: IETF
---

## What it is

Submission is the first hop: a mail client, website or application hands a message to your server. Access is the last one: a client collects mail over IMAP or POP. Both normally carry a password.

This is separate from [STARTTLS on MX hosts](/spec/authentication/starttls/), which covers delivery between servers on port 25. Encrypting one says nothing about the other.

TLS can start in two ways. With implicit TLS, the connection is encrypted from the first byte. With STARTTLS, it begins in plaintext and is upgraded.

## Why it matters

Anyone on the network path can read a password sent in plaintext, then read the mailbox or send mail that passes your SPF and DKIM.

## How to implement

- **Submission (SMTP):** 465 for implicit TLS, 587 for STARTTLS.
- **IMAP:** 993 for implicit TLS, 143 for STARTTLS.
- **POP3:** 995 for implicit TLS, 110 for STARTTLS.

Offer implicit TLS for each service you run, and point new clients to it. RFC 8314 also asks servers to support STARTTLS on 587 during a transition period. The two are equally secure when both client and server refuse to continue without TLS.

- Require TLS 1.2 or later. RFC 8314 originally allowed 1.1, and RFC 8997 removed it.
- Use a certificate that is valid for the hostname clients connect to.
- Do not offer or accept `AUTH` before TLS is active. Refuse a plaintext login the same way whether or not the password was right.
- Refuse to accept a message on the submission ports from an unauthenticated session.
- Configure clients and applications to validate the certificate and to fail if TLS is unavailable. An "if available" setting sends the password in plaintext when an attacker removes the upgrade.

### Limit who can send as whom

Once logged in, a user should only be able to use addresses they are entitled to. SPF cannot check this, because it authorises servers, not people. RFC 7208 leaves it to the mail service to restrict each authenticated user to their own addresses.

Give each application its own credential, so that one can be revoked without breaking the rest.

## Common mistakes

- Avoiding port 465 as "the deprecated SSL port". An early registration was revoked, but RFC 8314 assigned 465 to submission over TLS.
- Turning off certificate checks in an application to clear a hostname error.
- Leaving plaintext IMAP or POP open for one old device, with no end date.
- Letting any authenticated account send as any address in the domain.

## Verification

Connect with `openssl s_client -connect mail.example.com:465 -verify_hostname mail.example.com -verify_return_error`, then repeat for 993 and 995. For port 587, use the same command with `-starttls smtp`. Each must complete with a verified certificate and TLS 1.2 or later.

Open a plain connection to 587, send `EHLO`, and confirm `AUTH` is absent. Try `MAIL FROM` without logging in and expect a refusal, normally `530`. Log in as one user and try to send as another.
