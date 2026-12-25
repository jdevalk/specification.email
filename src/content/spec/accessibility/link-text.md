---
title: Accessible link purpose
category: accessibility
summary: Make each link’s purpose clear from its label or programmatically associated context.
status: required
order: 4
updated: "2026-12-25"
relatedSlugs: [semantic-structure, safe-links, image-alt-text]
sources:
  - title: "WCAG 2.2 — Link purpose in context"
    url: https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
    publisher: W3C
  - title: "Accessibility Report 2026"
    url: https://emailmarkup.org/en/reports/accessibility/2026/
    publisher: Email Markup Consortium
  - title: "Email client support for aria-label"
    url: https://www.caniemail.com/features/html-aria-label/
    publisher: Can I email
---

## What it is

Link purpose tells a reader where a link goes or what it helps them do. A linked image can provide that label through its alternative text.

## Why it matters

A reader moving through several order cards may hear “View” three times and have no way to choose the right order. The Email Markup Consortium found links with no readable text in 71.23% of 376,348 emails. A main cause it saw was linked images without alternative text.

## How to implement

Prefer specific labels such as “View order 1042”. If the label is short, keep the identifying text in the same paragraph or list item. Give image-only links an accessible name that describes the destination.

Put the label in the link’s text or the image’s `alt`. On a web page, `aria-label` can name a link. In email it is unreliable: Can I email found it unsupported in 17 of 41 client and platform pairs, including Yahoo Mail (tested in February 2019).

## Common mistakes

- Relying on proximity in a separate layout cell.
- Using a `title` or `aria-label` attribute as the only description.
- Giving a linked image empty alt text, as if it were decoration.

## Verification

Review the links in a screen reader’s link list. For ambiguous labels, navigate in reading order and confirm the associated context identifies the destination. Repeat with images hidden.
