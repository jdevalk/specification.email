---
title: Meaningful reading order
category: accessibility
summary: Keep headings, descriptions and actions in a meaningful sequence when columns stack or a screen reader reads the message.
status: required
order: 5
updated: "2026-12-13"
relatedSlugs: [semantic-structure, table-layout, language-direction]
sources:
  - title: "WCAG 2.2 — Meaningful sequence"
    url: https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html
    publisher: W3C
---

## What it is

Reading order is the sequence in which a recipient encounters content when the visual layout is unavailable.

## Why it matters

A row of product names followed by a row of prices can separate each product from its price when the layout collapses.

## How to implement

Group each item’s heading, details and action together in the HTML. Build columns around those groups. Keep instructions before the action they explain and check the intended order in right-to-left messages.

## Common mistakes

- Reordering steps only with CSS.
- Putting all the buttons in a separate table row below several offers.

## Verification

Read the delivered message with a screen reader, then disable styles and stack columns on a narrow screen. Each price and action should still belong unambiguously to its offer.
