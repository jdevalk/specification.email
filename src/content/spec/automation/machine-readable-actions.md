---
title: Machine-readable email actions
category: automation
summary: Add structured actions only as progressive enhancement, bind them to visible content, and keep the ordinary website workflow complete.
status: optional
order: 2
updated: "2026-12-29"
relatedSlugs: [calendar-invitations, safe-links]
sources:
  - title: Schema.org EmailMessage
    url: https://schema.org/EmailMessage
    publisher: Schema.org
  - title: Email markup overview
    url: https://developers.google.com/workspace/gmail/markup/overview
    publisher: Google
  - title: "Build email annotations for the Promotions tab"
    url: https://developers.google.com/workspace/gmail/promotab/build-email-annotations
    publisher: Google
  - title: "Best practices"
    url: https://developers.google.com/workspace/gmail/promotab/best-practices
    publisher: Google
---

## What it is

Some mailbox providers recognize JSON-LD or microdata describing reservations, orders, confirmations, and actions associated with a message.

## Why it matters

Structured data can expose useful actions in a mailbox UI, but support is provider-specific and often requires sender registration.

## How to implement

Describe the same entity and action the recipient can see, use canonical HTTPS destinations, meet provider authentication requirements, and keep the normal message and website fully functional.

### Gmail Promotions annotations

Senders of promotional mail can describe an offer or product images for Gmail’s Promotions tab. They appear only in personal Gmail accounts, and Gmail decides whether to show them. Google’s guide does not mention registration, but ESP documentation (Klaviyo, and Batch in July 2026) says image annotations require Google allowlisting, requested via p-Promo-Outreach@google.com, and that product carousels and image cards do not display to EU inboxes. Plan on the allowlist step, and do not rely on annotations for European recipients.

The `DiscountOffer` and `PromotionCard` types look like Schema.org vocabulary but are Gmail’s own extensions, so do not expect other clients to read them. Keep every annotation true to the message:

- Mark up only an offer, price or code that the message itself shows.
- `availabilityStarts` and `availabilityEnds` are optional. When you give them, include a time and a UTC offset, such as `2027-01-31T23:59:59+01:00`, and make them match the visible terms. Gmail treats an expired offer as old.
- Leave out properties you cannot fill with a real value.

## Common mistakes

- Reusing a template that still carries last campaign’s code or end date.
- Marking up an action not present in the message.
- Treating provider approval as a web standard.
- Putting secrets in visible structured data.

## Verification

Validate the markup, send through the provider's approved production path, and confirm unsupported clients simply ignore it without losing function. For Promotions annotations, use Google’s preview tool, then compare the code, price and end date with the visible message.
