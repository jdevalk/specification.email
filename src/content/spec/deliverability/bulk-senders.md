---
title: Bulk sender requirements by mailbox provider
category: deliverability
summary: Check volume, authentication, complaints and unsubscribe behavior for each destination and message type.
status: required
order: 4
updated: "2026-12-13"
relatedSlugs:
  [complaint-handling, one-click-unsubscribe, list-hygiene, dmarc-policy, stream-separation]
sources:
  - title: "Email sender guidelines"
    url: https://support.google.com/mail/answer/81126
    publisher: Google
  - title: "Email sender guidelines FAQ"
    url: https://support.google.com/mail/answer/14229414
    publisher: Google
  - title: "Email subscription guidelines"
    url: https://support.google.com/mail/answer/15263077
    publisher: Google
  - title: "Sender best practices"
    url: https://senders.yahooinc.com/best-practices/
    publisher: Yahoo
  - title: "Sender requirements FAQ"
    url: https://senders.yahooinc.com/faqs/
    publisher: Yahoo
  - title: "High-volume sender requirements"
    url: https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730
    publisher: Microsoft
  - title: "Postmaster information for iCloud Mail"
    url: https://support.apple.com/en-us/102322
    publisher: Apple
---

## What it is

Mailbox providers set conditions for accepting high volumes of mail. The comparison below covers personal accounts and was reviewed on 13 December 2026.

## Why it matters

A sender can pass DMARC and still miss a provider’s DKIM, complaint or subscription requirements.

## How to implement

Track each destination separately. Separate marketing and transactional streams, authenticate every sending domain and test [one-click unsubscribe](/spec/lifecycle/one-click-unsubscribe/) on subscription mail.

### Personal Gmail

Count messages across the primary domain and its subdomains over 24 hours. Plan for bulk rules as volume approaches 5,000. Once classified as bulk, a sender stays in that class. Set up SPF and DKIM, publish DMARC with at least `p=none` and align SPF or DKIM for direct mail. Use TLS and matching forward and reverse DNS. Aim for a daily Postmaster Tools spam rate below 0.1% and avoid reaching 0.3%.

Confirm subscriptions. Use separate From addresses for subscription and transactional mail. Identify each list with a human-readable `List-ID` or a distinct From address. Include both one-click headers and a visible body link in bulk marketing and subscription mail. Honor requests within 48 hours.

### Yahoo

Yahoo classifies significant volume as bulk without publishing a fixed cutoff. Implement SPF and DKIM. Publish at least `p=none` and pass DMARC through an aligned SPF or DKIM result. Keep complaints below 0.3% using Yahoo’s own figures. Offer a working List-Unsubscribe header and a visible body link for promotional mail and honor requests within two days.

### Outlook.com, Hotmail and Live

For domains sending over 5,000 messages a day, both SPF and DKIM must pass. Publish at least `p=none` and align at least one of those identifiers with From. Treat `550 5.7.515` as a sender authentication failure.

### iCloud Mail

Send to people who explicitly subscribed, offer immediate unsubscribe and use consistent sending domains and IPs. Separate marketing from transactional streams. Follow Apple’s bulk guidance independently of other providers’ volume thresholds.

## Common mistakes

- Averaging complaint rates across providers.
- Counting subdomains separately for Gmail.
- Suppressing a recipient because the sender failed authentication.

## Verification

For each destination, record daily volume, inspect authentication results on a delivered sample and check complaint data where available. Unsubscribe a test subscriber and verify the next campaign excludes them while a requested receipt still arrives.
