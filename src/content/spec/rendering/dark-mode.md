---
title: Dark mode and automatic color changes
category: rendering
summary: Keep text, logos and controls legible when clients invert colors or ignore dark mode styles.
status: recommended
order: 4
updated: "2026-12-13"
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
---

## What it is

Mail clients may replace the message background, transform selected colors or honor a sender’s dark palette.

## Why it matters

A transparent logo can disappear against a changed background even when the text around it remains legible.

## How to implement

Set foreground and background colors together. Give transparent marks a contrasting outline or backing where needed. Use `prefers-color-scheme` for enhancements while keeping the default palette readable on its own.

## Common mistakes

- Relying on one media query across all clients.
- Testing the page background while overlooking nested buttons.

## Verification

Send to clients that honor and ignore the media query. Switch each between light and dark modes. Measure [rendered contrast](/spec/accessibility/color-and-contrast/) and inspect logos, links and buttons in each version.
