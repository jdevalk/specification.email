---
title: Robust email layout tables
category: rendering
summary: Use a simple presentation-table scaffold where client support requires it, without leaking table semantics into the reading experience.
status: recommended
order: 1
updated: "2026-12-29"
relatedSlugs: [inline-css, responsive-layout]
sources:
  - title: Tables in HTML email
    url: https://www.caniemail.com/features/html-table/
    publisher: Can I Email
  - title: "MC1594989 - Microsoft Outlook for Windows: Extended support timeline and migration updates"
    url: https://mc.merill.net/message/MC1594989
    publisher: Microsoft 365 Message Center Archive
  - title: "Word 2007 HTML and CSS Rendering Capabilities in Outlook 2007 (Part 1 of 2)"
    url: https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/aa338201(v=office.12)
    publisher: Microsoft
  - title: "Accessibility Report 2026"
    url: https://emailmarkup.org/en/reports/accessibility/2026/
    publisher: Email Markup Consortium
---

## What it is

Many email clients still render complex layouts most consistently when structure is expressed with nested HTML tables.

## Why it matters

Modern layout CSS is not uniformly supported. The main reason is classic Outlook for Windows, which has used Word’s HTML engine since Outlook 2007.

That client is not about to disappear. In December 2026 Microsoft extended support for classic Outlook in Microsoft 365 from 2029 to at least 2035 and dropped the automatic switch to new Outlook planned for March 2027. Perpetual Outlook 2024 and LTSC 2024 still end support on 9 October 2029. Keep the table fallback until your own audience data says otherwise.

## How to implement

Keep nesting shallow, set presentation roles, include explicit cell padding and widths where necessary, and preserve a logical source order. Use modern CSS progressively when its loss does not break meaning.

For classic Outlook, plan around these limits, which Can I email recorded in versions up to Outlook 2019:

- `max-width` has no effect, or works on tables only. Give the outer table an explicit width as well.
- Padding works on table cells only.
- Flexbox does not work.
- CSS background images do not load. Set a background colour that keeps the text readable.

## Common mistakes

- Omitting `role="presentation"` from layout tables. The Email Markup Consortium found this in 83.78% of 376,348 emails.
- Dropping the fallback because new Outlook displays the message correctly.
- Creating a visual order that differs from DOM order.
- Depending on background images for essential content.

## Verification

Test the delivered message in representative webmail, mobile, and desktop clients, including both classic and new Outlook for Windows, with images on and off, then inspect the accessibility tree.
