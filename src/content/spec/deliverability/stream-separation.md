---
title: Separate mail streams
category: deliverability
summary: Send transactional, marketing and person-to-person mail from distinct subdomains and DKIM identities, and build up volume on a new one gradually.
status: recommended
order: 5
updated: "2026-12-29"
relatedSlugs: [bulk-senders, complaint-handling, dkim-signatures, reverse-dns]
sources:
  - title: "Sending Domains Best Common Practices (October 2019)"
    url: https://www.m3aawg.org/SendingDomsBCP
    publisher: M3AAWG
  - title: "Sender Best Common Practices, Version 4.0 (August 2026)"
    url: https://www.m3aawg.org/sites/default/files/doc_files/m3aawg-sender-best-common-practices-aug-27-2026.pdf
    publisher: M3AAWG
  - title: Sender best practices
    url: https://senders.yahooinc.com/best-practices/
    publisher: Yahoo
  - title: Email sender guidelines
    url: https://support.google.com/mail/answer/81126
    publisher: Google
  - title: "Email sender guidelines FAQ"
    url: https://support.google.com/mail/answer/14229414
    publisher: Google
---

## What it is

A mail stream is a set of messages with one purpose and one kind of recipient: password resets, a newsletter, or staff writing to customers. Separating streams gives each an identity that receivers can judge on its own.

A different local part, such as `news@` instead of `info@`, helps people and filters tell messages apart. It does not change the signing domain, one of the identities receivers judge alongside the `From` domain and the sending IP address. A new domain such as `example-mail.com` goes too far the other way: it starts with no history and looks like phishing.

## Why it matters

Receivers attach reputation to sending domains and IP addresses. When everything shares one identity, a campaign that draws complaints can also delay receipts and password resets.

## How to implement

Use a subdomain per purpose, all under the domain people know:

- staff mail: `example.com`
- receipts and account messages: `info.example.com`
- newsletters: `offers.example.com`

Set up SPF and a bounce address for each subdomain, and sign its mail with that subdomain as the [DKIM](/spec/authentication/dkim-signatures/) `d=` domain. The visible `From` may stay on the main domain if you prefer: relaxed DMARC alignment accepts a signature from another subdomain of the same organisation. Strict alignment does not: if the main domain publishes `adkim=s`, the signature must use the `From` domain exactly, so either sign with the main domain or move `From` to the subdomain.

Keep bulk mail off the IP addresses that send transactional and staff mail. If your provider uses shared addresses, ask which pool each stream uses.

Do not split further than your volume supports. Each identity needs enough regular mail to earn a reputation, so a small sender may be better off with one well-run identity.

Separation limits damage; it does not contain it completely. A receiver may still weigh the whole organisation, and Gmail counts bulk volume across the main domain and its subdomains.

### Introduce a new stream gradually

A new subdomain has little history of its own, even under an established domain. Start with a small volume to recipients who regularly engage, increase it steadily and spread each day's mail out. M3AAWG suggests about six weeks as an average, not a rule. Slow down when deferrals, bounces or complaints rise, and continue once they fall.

Move existing mail across in parts. Avoid services that generate artificial engagement: M3AAWG does not recommend them and warns they may be illegal.

## Common mistakes

- Adding a promotion to a receipt, which brings marketing complaints into the transactional stream.
- Changing only the display name or local part and calling the streams separate.
- Moving to a fresh domain to escape a poor reputation. The cause moves with you.
- Switching all volume to a new subdomain in one day.

## Verification

Send one message from each stream to an outside account. Compare the `From` domain, DKIM `d=`, envelope sender and sending IP: bulk and transactional mail should differ in signing domain, and DMARC should pass for both. Check that delivery, bounce and [complaint figures](/spec/deliverability/complaint-handling/) can be reported per stream.
