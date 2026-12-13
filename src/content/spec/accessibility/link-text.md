---
title: Accessible link purpose
category: accessibility
summary: Make each link’s purpose clear from its label or programmatically associated context.
status: required
order: 4
updated: "2026-12-13"
relatedSlugs: [semantic-structure, safe-links, image-alt-text]
sources:
  - title: "WCAG 2.2 — Link purpose in context"
    url: https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
    publisher: W3C
---

## What it is

Link purpose tells a reader where a link goes or what it helps them do. A linked image can provide that label through its alternative text.

## Why it matters

A reader moving through several order cards may hear “View” three times and have no way to choose the right order.

## How to implement

Prefer specific labels such as “View order 1042”. If the label is short, keep the identifying text in the same paragraph or list item. Give image-only links an accessible name that describes the destination.

## Common mistakes

- Relying on proximity in a separate layout cell.
- Using a title attribute as the only description.

## Verification

Review the links in a screen reader’s link list. For ambiguous labels, navigate in reading order and confirm the associated context identifies the destination. Repeat with images hidden.
