---
title: Dates, times and amounts
category: internationalisation
summary: Name the month, show four digits for the year, state the time zone, and format numbers and currency for the language of the message.
status: recommended
order: 4
updated: "2026-12-29"
relatedSlugs: [language-direction, utf-8-content, calendar-invitations]
sources:
  - title: "Date formats"
    url: https://www.w3.org/International/questions/qa-date-format
    publisher: W3C
  - title: "WorkingWithTimeZones"
    url: https://www.w3.org/International/wiki/WorkingWithTimeZones
    publisher: W3C
  - title: "Language Tags and Locale Identifiers for the World Wide Web"
    url: https://www.w3.org/TR/ltli/
    publisher: W3C
  - title: "Unicode Technical Standard #35 — CLDR Part 3: Numbers"
    url: https://www.unicode.org/reports/tr35/tr35-79/tr35-numbers.html
    publisher: Unicode Consortium
---

## What it is

This topic covers how a message writes values such as deadlines, appointment times and prices so that every recipient reads the same value.

**ISO 8601 is not the neutral choice for readers.** `2027-03-04` is unambiguous, and it is the right form for storage and data exchange. W3C describes it as computer friendly and “people unfriendly”.

## Why it matters

“Offer ends 03/04” means 3 April in most of Europe and 4 March in the United States. “17:00” means nothing without a place. In German, `1.234` is more than a thousand; in English it is a little over one.

A website can sometimes adjust these values to the visitor. An email cannot: it is written once, before anyone opens it, and runs no script in the reader’s client.

## How to implement

**Dates.** Write the month as a word and the year in full: “4 March 2027”. A weekday helps with appointments and exposes mistakes: “Thursday 4 March 2027”. Avoid “today” and “tomorrow”, because the message may be read days later.

**Times.** Always give the zone. Name it in words and add the offset from UTC: “17:00 Amsterdam time on 4 March (UTC+1)”. Use the clock the language uses, 17:00 in most of Europe and 5:00 pm where readers expect a 12-hour clock, and never a bare 5:00. Take the offset that applies on that date, not on the day of sending, since daylight saving time may start in between. Use the recipient’s own zone if they have told you what it is, and still name it. For events, attach a [calendar invitation](/spec/automation/calendar-invitations/) as well.

**Numbers and money.** Follow the conventions of the language the message is written in, as recorded in the Unicode Common Locale Data Repository (CLDR). That covers the decimal separator, digit grouping and the position of the currency symbol. Where a symbol is shared, as `$` is, name the currency: “US$20” or “20 USD”. Say whether a price includes tax and delivery.

**Method.** Store values in a neutral form and format them when you render each language version, using a maintained library with locale data. Format for the language of the surrounding text, not the location of the server. A Dutch date inside an English message looks like an error.

Apply the same rules in the subject and the plain-text part.

## Common mistakes

- Translating the text but leaving dates and prices in the original format.
- Writing “midnight on Friday”, which could be either end of the day. “23:59 on Friday” is clear.
- Using an abbreviation such as “CST” or “IST”, which names more than one zone.
- Guessing the time zone from an IP address.

## Verification

Render each language version with 4 March 2027, 1234.5 and a time just after midnight UTC. Ask a reader of that language to say each value back. Repeat with an event on the far side of a daylight saving change and check the offset. Search the templates for numeric dates and for times with no zone.
