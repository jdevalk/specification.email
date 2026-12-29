---
title: Image blocking and fallbacks
category: rendering
summary: Keep the message and its primary action usable when remote images or background artwork fail to load.
status: required
order: 5
updated: "2026-12-13"
relatedSlugs:
  [
    image-alt-text,
    mime-multipart,
    inline-css,
    motion-and-animation,
    image-formats,
    dangerous-content,
  ]
sources:
  - title: "Automatic picture downloads in classic Outlook"
    url: https://support.microsoft.com/en-us/outlook/block-or-unblock-automatic-picture-downloads-in-classic-outlook-email-messages
    publisher: Microsoft
  - title: "WCAG 2.2 — Non-text content"
    url: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
    publisher: W3C
  - title: "Email client support for the video element"
    url: https://www.caniemail.com/features/html-video/
    publisher: Can I email
  - title: "Email client support for local anchors"
    url: https://www.caniemail.com/features/html-anchor-links/
    publisher: Can I email
  - title: "Email client support for the form element"
    url: https://www.caniemail.com/features/html-form/
    publisher: Can I email
---

## What it is

Clients can withhold image requests until the reader chooses to download pictures. Remote assets can also disappear after delivery.

## Why it matters

An invitation built as a single poster may lose the date, venue and registration link at once.

## How to implement

Write essential details and action labels as HTML text. Give informative images a useful alternative and decorative images empty alt text. Set a solid background behind text over artwork. Keep links usable when the client hides image placeholders.

### Video, forms and jump links

These fail more often than images do. Can I email’s 2019 tests cover 41 client and platform pairs:

- `<video>` did not work in 31, including Gmail and Yahoo. Show a still image with alt text and link it to the page that plays the video. Say “Watch the video” in live text beside it.
- `<form>` did not work in 20. **An unsupported form does not always disappear.** On Outlook.com it is displayed, but the answers are not submitted. Link to a form on the web, as [dangerous content](/spec/security/dangerous-content/) also advises.
- Links to another part of the same message did not work in 16, including Gmail on iOS. If a newsletter opens with a contents list, link each entry to its web page instead.

The tests are old and support may have improved, but a link to a web page works in every case.

## Common mistakes

- Embedding a discount code only in an image.
- Placing white text over a photograph with a white fallback background.
- Embedding a survey whose answers may never arrive.

## Verification

Block remote downloads before opening the message. Then test a missing image URL. Read the key details and complete the primary task in both cases without enabling images. Follow every video, survey and contents link in Gmail and Outlook on a phone and a computer.
