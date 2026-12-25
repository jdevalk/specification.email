---
title: One-click list unsubscribe
category: lifecycle
summary: Provide signed one-click headers and a visible body link for bulk subscription mail. Honor requests without login, redirects or confirmation.
status: required
order: 1
updated: "2026-12-13"
relatedSlugs: [bulk-senders, consent-provenance, list-headers]
sources:
  - title: "Email sender guidelines"
    url: https://support.google.com/mail/answer/81126
    publisher: Google
  - title: "Email subscription guidelines"
    url: https://support.google.com/mail/answer/15263077
    publisher: Google
  - title: "Sender requirements FAQ"
    url: https://senders.yahooinc.com/faqs/
    publisher: Yahoo
  - title: RFC 8058 — One-Click Functionality for List Email Headers
    url: https://www.rfc-editor.org/rfc/rfc8058
    publisher: IETF
---

## What it is

RFC 8058 defines a POST-based one-click mechanism using `List-Unsubscribe` and `List-Unsubscribe-Post`, protected by a valid DKIM signature.

## Why it matters

Mailbox interfaces can offer a trusted unsubscribe action without following message-body links, reducing complaints and friction.

## How to implement

Provide an HTTPS URI in `List-Unsubscribe`, add `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, include both fields in DKIM signing, and process the POST without login, cookies, redirects or user interaction. Use an opaque, verifiable token scoped to one recipient and list. Accept `multipart/form-data` and `application/x-www-form-urlencoded`. A GET from a link preview must leave the subscription intact.

Include a visible unsubscribe link in the message body as well. Suppress immediately where possible. Google’s subscription guidance specifies 48 hours and Yahoo allows two days. See [bulk sender requirements](/spec/deliverability/bulk-senders/) for scope.

## Common mistakes

- Redirecting the POST to a login page.
- Using the same token for unrelated subscription scopes.
- Forgetting to sign the list headers.

## Verification

Fetch the URL with GET first and verify the subscription remains active. POST `List-Unsubscribe=One-Click` twice without a session. Test both encodings and confirm repeated requests keep the intended list suppressed. Check the body link separately.
