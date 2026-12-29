---
title: Message size and clipping
category: rendering
summary: Keep the HTML small enough for clients to show it whole, and keep anything the reader must see away from the end of a long message.
status: recommended
order: 6
updated: "2026-12-29"
relatedSlugs: [inline-css, one-click-unsubscribe, attachments]
sources:
  - title: "CSS support in HTML emails"
    url: https://developers.google.com/workspace/gmail/design/css
    publisher: Google
  - title: "Gmail clips emails at 102 kB or with special characters"
    url: https://github.com/hteumeuleu/email-bugs/issues/41
    publisher: Email bugs (community test reports)
---

## What it is

Some clients cut a long message short. Gmail shows the first part, then “[Message clipped]” and a “View entire message” link.

**Google advises keeping HTML compact to avoid clipping, but its developer guide gives no limit.** The figure usually quoted, about 102 KB of HTML, comes from developers’ own tests. The same reports include smaller messages that were clipped, some because of particular characters or a wrong encoding, and they disagree on whether size is counted before or after transfer encoding. Treat it as a warning level, not a rule.

Images loaded from a server do not count towards the HTML, and neither do images attached to the message and referenced by content ID. Inlined styles, comments, long tracked URLs and images embedded in the HTML itself as data URIs all do.

## Why it matters

What gets cut is the end of the message, which is where most senders put the unsubscribe link, postal address and legal text. Someone who cannot find the unsubscribe link may report spam instead. The full view also looks different: when a reader opens the entire message, Gmail drops `<style>` blocks and keeps only inline styles.

## How to implement

Set a budget well below the reported figure, such as 80 KB for the HTML part as sent, transfer encoding included. That is the larger of the two measures and the one some reports say Gmail counts, so a budget met on that measure is met on either. Fail the build when a template exceeds it. Test with real data, because an order with forty lines is much larger than the sample with two.

To reduce the size:

- remove comments, editor markup and unused styles;
- inline only the declarations that matter, as [inline CSS](/spec/rendering/inline-css/) describes;
- shorten tracked URLs and shallow out nested tables;
- link to images instead of embedding their data;
- cap repeating content, and link to the rest.

For long newsletters, show summaries and link to a complete web version. That page should open without signing in and its URL should not contain personal data. If the content is private, link to the reader’s account instead.

Put an unsubscribe link and the key facts near the top of any message that could still run long. Provide the [one-click unsubscribe](/spec/lifecycle/one-click-unsubscribe/) headers as well, since body clipping does not affect them.

## Common mistakes

- Measuring the template instead of the message after merging, inlining and link rewriting.
- Compressing images to fix clipping when they were never part of the HTML.
- Treating a message under 102 KB as safe without looking at it in Gmail.

## Verification

Save the raw source of a delivered message and measure its HTML part, both encoded and decoded. Do this for the largest realistic data set. Open that message in Gmail on the web and on a phone and confirm the last line is visible. Then print it or open the entire message, and check that it is still readable without its style blocks.
