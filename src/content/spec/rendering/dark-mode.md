---
title: Dark mode and automatic color changes
category: rendering
summary: Keep text, logos and controls legible when clients invert colors or ignore dark mode styles.
status: recommended
order: 4
updated: "2026-12-29"
relatedSlugs: [color-and-contrast, inline-css, image-blocking]
sources:
  - title: "Email client support for prefers-color-scheme"
    url: https://www.caniemail.com/features/css-at-media-prefers-color-scheme/
    publisher: Can I email
  - title: "Dark mode in Outlook on the web"
    url: https://support.microsoft.com/en-us/outlook/dark-mode-in-outlook-com-and-outlook-on-the-web
    publisher: Microsoft
  - title: "WCAG 2.2 — Contrast minimum"
    url: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
    publisher: W3C
  - title: "CSS support in HTML emails"
    url: https://developers.google.com/workspace/gmail/design/css
    publisher: Google
  - title: "Gmail app dark mode update"
    url: https://emailmarkup.org/en/blog/2026/gmail-app-dark-mode-update/
    publisher: Email Markup Consortium
---

## What it is

Mail clients may replace the message background, transform selected colors or honor a sender’s dark palette. A `prefers-color-scheme` block covers only the last case: Can I email found it unsupported in 25 of 43 client and platform pairs, including every Gmail one (Can I email’s current tally, checked December 2026).

## Why it matters

A transparent logo can disappear against a changed background even when the text around it remains legible.

## How to implement

Set foreground and background colors together. Give transparent marks a contrasting outline or backing where needed. Use `prefers-color-scheme` for enhancements while keeping the default palette readable on its own.

### Gmail

Gmail removes `prefers-color-scheme` queries and the `color-scheme` property. In dark theme, its Android and iOS apps darken light backgrounds and lighten dark text themselves. Gmail on the web shows the message on a light background by default. Your default palette therefore has to survive a conversion you do not control.

If the conversion damages a message, add `<meta name="color-scheme" content="light only">` to the head, in lowercase. The Gmail apps then leave the message light for Google Accounts, but not for other accounts added to the app. Do not put it in every template: the reader chose a dark theme. Other clients read the tag too. Apple Mail on the desktop then ignores your own dark styles unless the CSS also sets `color-scheme: light dark` on `:root`.

## Common mistakes

- Expecting Gmail to apply a dark palette from a media query.
- Relying on one media query across all clients.
- Testing the page background while overlooking nested buttons.

## Verification

Send to clients that honor and ignore the media query. Switch each between light and dark modes. Include the Gmail app on Android and iOS, with a Google Account and with another provider’s account. Measure [rendered contrast](/spec/accessibility/color-and-contrast/) and inspect logos, links and buttons in each version.
