---
title: Inline CSS and safe fallbacks
category: rendering
summary: Inline critical presentation, keep selectors simple, and design fallbacks for clients that remove style blocks or ignore unsupported properties.
status: recommended
order: 2
updated: "2026-12-29"
relatedSlugs: [table-layout, responsive-layout, message-size]
sources:
  - title: CSS support in email clients
    url: https://www.caniemail.com/features/
    publisher: Can I Email
  - title: "CSS support in HTML emails"
    url: https://developers.google.com/workspace/gmail/design/css
    publisher: Google
  - title: "Email client support for @font-face"
    url: https://www.caniemail.com/features/css-at-font-face/
    publisher: Can I email
---

## What it is

Inlining copies essential CSS declarations onto each element because some clients strip, scope, or incompletely support embedded styles.

## Why it matters

A message that depends on one style block can degrade into unreadable content when the block is removed.

## How to implement

Inline typography, spacing, colors, and table rules that are essential to comprehension. Use a build tool to inline consistently, then retain media queries and supported progressive rules in a style block.

### Gmail style blocks

A browser skips a declaration it does not understand. Gmail can discard far more:

- A syntax error discards the entire style block. Gmail counts range queries such as `(width >= 500px)`, selectors such as `:is()` and colours such as `oklch()` as errors. Write `(min-width: 500px)` and `rgb(255, 0, 0)`.
- All style blocks together may hold 16,384 characters. The block that passes the limit is dropped, with every block after it.
- Blocks inside `<body>` are removed. Put them in `<head>`.
- Accounts from other providers in the Gmail app get inline styles only, without media queries.
- Replies, forwards, printed copies and the full view of a clipped message lose style blocks.

Keep blocks small and put riskier rules in a separate, later one, so that an error costs only that block.

### Web fonts

Treat a web font as optional. Gmail removes `@font-face`, and Can I email found it unsupported in 31 of 41 client and platform pairs (Can I email’s current tally, checked December 2026). List widely installed fallbacks in the inline `font-family`, ending in a generic family. Check that buttons and columns still fit in the fallback font. In classic Outlook, an element styled with a web font ignores the rest of the stack and falls back to Times New Roman; set `mso-generic-font-family` and `mso-font-alt` so it falls back to your chosen font instead.

## Common mistakes

- Assuming one invalid rule costs only that rule.
- Inlining before template rendering, leaving dynamic elements unstyled.
- Relying on shorthand properties with uneven support.
- Letting an inliner overwrite dark-mode or responsive declarations.

## Verification

Inspect delivered HTML to confirm critical declarations are present. Remove all style blocks and confirm the message remains legible and actionable. Count the characters in the delivered style blocks. Open the message in the Gmail app with a Google Account and with another provider’s account, then forward it and check the quoted copy.
