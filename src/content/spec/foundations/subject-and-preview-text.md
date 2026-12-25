---
title: Subject line and preview text
category: foundations
summary: Write a subject that says what this message is, and open the body with real text that still makes sense when a client shows only that line.
status: recommended
order: 4
updated: "2026-12-25"
relatedSlugs: [header-fields, data-minimisation, image-alt-text]
sources:
  - title: "Email sender guidelines"
    url: https://support.google.com/mail/answer/81126
    publisher: Google
  - title: "15 U.S.C. § 7704 — Other protections for users of commercial electronic mail"
    url: https://www.law.cornell.edu/uscode/text/15/7704
    publisher: Legal Information Institute
  - title: "WCAG 2.2 — Page Titled"
    url: https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html
    publisher: W3C
  - title: "Introducing Apple Intelligence for iPhone, iPad, and Mac"
    url: https://www.apple.com/newsroom/2024/06/introducing-apple-intelligence-for-iphone-ipad-and-mac/
    publisher: Apple
---

## What it is

The subject is the `Subject` header field. The preview is text the client shows beside it in the message list. There is no header for the preview: many clients take it from the start of the body.

**The preview you write is a suggestion.** The client decides what to show and how much. Apple Mail with Apple Intelligence can show a generated summary in place of the first lines.

## Why it matters

People decide whether to open, ignore or report a message from its sender, subject and preview. A preview reading “View in browser” or a logo’s alt text wastes one of the three.

A misleading subject can also break the law or a provider’s rules. In the United States, the subject of a commercial message must not be likely to mislead the reader about a material fact in it. Google tells senders not to start a subject with `Re:` or `Fwd:` unless the message is a reply or a forward.

## How to implement

Name the thing this message is about: “Your order 1042 has shipped” rather than “An update for you”. WCAG asks for descriptive titles on web pages for the same reason: people use them to pick the right item from a list. Put the distinguishing words first, since long subjects are cut off.

Make the first text in the body a sentence that adds to the subject. Put navigation, web-version links and legal text after it. State the most important fact as text near the top, so that a summary has something accurate to work from.

Prefer an opening line that is visible in the message. Hiding a separate preview line with CSS is common, but Google advises against hiding content and says it might cause messages to be marked as spam. If you hide one anyway, it must not say anything the visible message does not.

Keep subject wording out of the sender’s display name. Keep [personal data](/spec/privacy/data-minimisation/) out of the subject and the opening line, because both can appear on a locked screen.

If the message has a web version, give that page a descriptive `<title>` too.

## Common mistakes

- Opening the body with a tracking URL, a row of links or an image with no useful alt text.
- Leaving a template’s default preview line in place.
- Using the same subject for every message in a series, so that nobody can find the one they need.
- Adding symbols beside a name to suggest that the sender is verified.

## Verification

Send the message to several clients and read only the message list. The sender, subject and preview should tell you what arrived and whether you need to act. Repeat with images blocked, on a narrow phone, and with generated summaries turned on where the client offers them. Then open the message and confirm that it delivers what the subject said.
