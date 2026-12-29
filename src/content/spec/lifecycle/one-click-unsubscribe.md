---
title: One-click list unsubscribe
category: lifecycle
summary: Provide signed one-click headers and a visible body link for bulk subscription mail. Honor requests without login, redirects or confirmation.
status: required
order: 1
updated: "2026-12-29"
relatedSlugs: [bulk-senders, consent-provenance, list-headers, message-size]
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
  - title: "Email sender guidelines FAQ"
    url: https://support.google.com/mail/answer/14229414
    publisher: Google
  - title: "16 CFR 316.5 — Prohibition on charging a fee or imposing other requirements on recipients who wish to opt out"
    url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-316/section-316.5
    publisher: US Federal Trade Commission
  - title: "RFC 2369 — The Use of URLs as Meta-Syntax for Core Mail List Commands and their Transport through Message Header Fields"
    url: https://www.rfc-editor.org/rfc/rfc2369
    publisher: IETF
---

## What it is

RFC 8058 defines a POST-based one-click mechanism using `List-Unsubscribe` and `List-Unsubscribe-Post`, protected by a valid DKIM signature.

## Why it matters

Mailbox interfaces can offer a trusted unsubscribe action without following message-body links, reducing complaints and friction.

## How to implement

Provide an HTTPS URI in `List-Unsubscribe`, add `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, include both fields in DKIM signing, and process the POST without login, cookies, redirects or user interaction. Use an opaque, verifiable token scoped to one recipient and list. Accept `multipart/form-data` and `application/x-www-form-urlencoded`. A GET from a link preview must leave the subscription intact.

You can list a `mailto:` address beside the HTTPS URI for clients that cannot send the POST. RFC 2369 recommends one. If you publish it, process the mail it receives. On its own it does not meet Google’s one-click requirement.

Include a visible unsubscribe link in the message body as well. Suppress immediately where possible. Google’s subscription guidance specifies 48 hours and Yahoo allows two days. See [bulk sender requirements](/spec/deliverability/bulk-senders/) for scope.

### Preference centres

A preference centre lets people choose which lists to stay on. Google and Yahoo both allow the link in the message body to open one. It cannot replace the header: the header URL must unsubscribe on POST without further interaction. RFC 8058 allows that POST to go to the same URL that serves the preference page on GET, but a header URL that only opens a landing or preference page, even if one more click would unsubscribe, does not follow it.

- Show each list and let people leave one or all of them. [US law](https://www.law.cornell.edu/uscode/text/15/7704) accepts such a menu for commercial mail only if it includes an option to stop everything from that sender.
- Make “unsubscribe from all” as easy to find as the other choices.
- Ask for no login. US rules allow no more than the email address, the choices and a visit to one page.
- Never turn a list back on because someone saved the page. Subscribing again needs its own clear choice.
- Update the same suppression records as the one-click endpoint, so both routes agree.

## Common mistakes

- Pointing `List-Unsubscribe` at the preference centre.
- Redirecting the POST to a login page.
- Using the same token for unrelated subscription scopes.
- Forgetting to sign the list headers.

## Verification

Fetch the URL with GET first and verify the subscription remains active. POST `List-Unsubscribe=One-Click` twice without a session. Test both encodings and confirm repeated requests keep the intended list suppressed. Check the body link separately. In a preference centre, unsubscribe from all without signing in, reopen the page, save it unchanged and confirm no list is restored. If you publish a `mailto:` address, send a request to it.
