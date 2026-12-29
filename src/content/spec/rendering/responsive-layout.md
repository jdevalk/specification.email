---
title: Responsive email layout
category: rendering
summary: Messages must fit narrow screens, preserve readable type, and keep controls usable even when media queries or viewport hints are ignored.
status: required
order: 3
updated: "2026-12-29"
relatedSlugs: [table-layout, color-and-contrast]
sources:
  - title: WCAG 2.2 — Reflow
    url: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    publisher: W3C
  - title: "Understanding Success Criterion 2.5.8: Target Size (Minimum)"
    url: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    publisher: W3C
  - title: "Understanding Success Criterion 1.4.4: Resize Text"
    url: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
    publisher: W3C
  - title: "Email client support for padding"
    url: https://www.caniemail.com/features/css-padding/
    publisher: Can I email
  - title: "Understanding Success Criterion 2.5.5: Target Size (Enhanced)"
    url: https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
    publisher: W3C
  - title: "Email client support for @media"
    url: https://www.caniemail.com/features/css-at-media/
    publisher: Can I email
---

## What it is

Responsive email adapts to small viewports using fluid widths, constrained containers, stackable regions, and media queries as enhancement.

## Why it matters

Recipients should not need horizontal scrolling or zoom to read copy and activate the primary action.

## How to implement

Use a fluid outer table capped at a sensible desktop width, images with `max-width:100%`, and single-column fallback order. Media queries are an extra: in Can I email’s current tally, checked December 2026, 8 of 41 client and platform pairs ignore them and 17 support them in part.

### Touch targets

Make each button, icon link and menu link at least 24 by 24 CSS pixels. This is the WCAG AA minimum. A smaller target passes only if a 24-pixel circle centred on it touches no other target and no other small target’s circle, or if an equivalent control, a user-agent control or an essential presentation covers it. Links within a sentence are exempt. For the main action, aim for 44 by 44, the AAA size.

Build a button as a text link inside a coloured table cell. Padding on the link enlarges the clickable area, but classic Outlook applies padding to table cells only, so the button shrinks to its text there. Give the cell some padding too for looks, but cell padding does not enlarge the clickable area in classic Outlook. Measure the link and not the coloured box, because only the link is clickable.

### Text size

WCAG sets no minimum font size. It requires text to survive enlargement to 200% without losing content or function. Let rows grow with their text instead of fixing their height.

## Common mistakes

- Stacking footer or social links so closely that a thumb covers two.
- Setting fixed widths wider than common phone screens.
- Shrinking desktop columns until text becomes unusable.
- Hiding essential content in mobile CSS.

## Verification

Render from 320 CSS pixels upward with media queries disabled and enabled. No essential region should overflow or overlap. Measure the clickable area of each standalone link, and the gaps between those smaller than 24 by 24. Enlarge text to 200% and confirm nothing is cut off.
