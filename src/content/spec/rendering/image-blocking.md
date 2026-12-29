---
title: Image blocking and fallbacks
category: rendering
summary: Keep the message and its primary action usable when remote images or background artwork fail to load.
status: required
order: 5
updated: "2026-12-13"
relatedSlugs:
  [image-alt-text, mime-multipart, inline-css, motion-and-animation, image-formats]
sources:
  - title: "Automatic picture downloads in classic Outlook"
    url: https://support.microsoft.com/en-us/outlook/block-or-unblock-automatic-picture-downloads-in-classic-outlook-email-messages
    publisher: Microsoft
  - title: "WCAG 2.2 — Non-text content"
    url: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
    publisher: W3C
---

## What it is

Clients can withhold image requests until the reader chooses to download pictures. Remote assets can also disappear after delivery.

## Why it matters

An invitation built as a single poster may lose the date, venue and registration link at once.

## How to implement

Write essential details and action labels as HTML text. Give informative images a useful alternative and decorative images empty alt text. Set a solid background behind text over artwork. Keep links usable when the client hides image placeholders.

## Common mistakes

- Embedding a discount code only in an image.
- Placing white text over a photograph with a white fallback background.

## Verification

Block remote downloads before opening the message. Then test a missing image URL. Read the key details and complete the primary task in both cases without enabling images.
