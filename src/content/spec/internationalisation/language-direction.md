---
title: Message language and text direction
category: internationalisation
summary: Declare the message language and mark bidirectional runs so pronunciation, punctuation, numerals, and reading order remain correct.
status: required
order: 2
updated: "2026-12-29"
relatedSlugs: [utf-8-content, reading-order, dates-times-and-amounts]
sources:
  - title: WCAG 2.2 — Language of Page
    url: https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html
    publisher: W3C
  - title: W3C — Structural markup and right-to-left text
    url: https://www.w3.org/International/questions/qa-html-dir
    publisher: W3C
  - title: "Accessibility Report 2026"
    url: https://emailmarkup.org/en/reports/accessibility/2026/
    publisher: Email Markup Consortium
  - title: "Email client support for the body element"
    url: https://www.caniemail.com/features/html-body/
    publisher: Can I email
  - title: "Email client support for the dir attribute"
    url: https://www.caniemail.com/features/html-dir/
    publisher: Can I email
  - title: "Email client support for the lang attribute"
    url: https://www.caniemail.com/features/html-lang/
    publisher: Can I email
---

## What it is

The `lang` attribute identifies language; `dir` and bidirectional markup establish reading direction for right-to-left and mixed-direction text.

## Why it matters

Assistive technology chooses pronunciation from language. Bidirectional text can display punctuation, phone numbers, and embedded addresses in the wrong order without markup.

Webmail shows a message inside its own page, so the root element around your text is often the client’s, in the reader’s interface language. In Can I email’s current tally, checked December 2026, 14 of 41 client and platform pairs keep the `<body>` element, 13 replace it with a `<div>` and 14 do not support it. An English message opened in an Arabic mailbox can then inherit right-to-left layout.

## How to implement

Set `lang` and `dir` on the HTML root, then repeat both on each direct child of `<body>`. One wrapping `<div lang="ar" dir="rtl">` is enough. Use a `<div>` because some clients ignore these attributes on tables or table cells. Set `dir="ltr"` explicitly too: the default no longer protects you inside another page.

Override the values for passages in another language, and use `dir="auto"` carefully for user-generated fragments.

## Common mistakes

- Setting the language only on `<html>`, which some clients strip. The Email Markup Consortium found no language on the content inside the body in 95.66% of 376,348 emails.
- Using text alignment instead of direction.
- Mirroring logos or media controls.
- Concatenating an LTR identifier into RTL text without isolation.

## Verification

Open the message in webmail and inspect the rendered page. The nearest ancestor of the text with `lang`, and the nearest with `dir`, should come from your message. Repeat with the mailbox interface set to a language that runs the other way.

Read with a screen reader configured for each language and test mixed names, dates, prices, URLs, and phone numbers in RTL clients.
