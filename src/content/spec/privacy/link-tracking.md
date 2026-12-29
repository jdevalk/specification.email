---
title: Click tracking and link identifiers
category: privacy
summary: Treat links that identify the recipient as tracking. Check that you may use them, collect little, and keep every link working without its identifiers.
status: recommended
order: 5
updated: "2026-12-29"
relatedSlugs: [tracking-pixels, safe-links, consent-provenance, data-minimisation]
sources:
  - title: "Guidelines 2/2023 on Technical Scope of Art. 5(3) of ePrivacy Directive"
    url: https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
    publisher: European Data Protection Board
  - title: "Tracking pixels in email — questions and answers"
    url: https://www.cnil.fr/fr/faq-recommandation-pixels-courriers-electroniques
    publisher: CNIL
  - title: "About iOS 17 Updates"
    url: https://support.apple.com/en-us/118723
    publisher: Apple
  - title: "Private Browsing 2.0"
    url: https://webkit.org/blog/15697/private-browsing-2-0/
    publisher: WebKit
---

## What it is

A tracked link records who clicked. It either goes through a redirect that logs the recipient, or carries an identifier in the address of the landing page. A campaign label shared by every recipient is different: it says which mailing worked, not who clicked.

**A click being deliberate does not put it outside the rules.** The reader chose to open a page, not to report which recipient they are. The European Data Protection Board treats tracking links, including those sent by email, as falling under Article 5(3) of the ePrivacy Directive, as [tracking pixels](/spec/privacy/tracking-pixels/) do, at least where the link carries an identifier for the recipient. That article generally requires consent, with narrow exceptions.

## Why it matters

Click logs can reveal health, financial or political interests, tied to a name. They are also less reliable than they look. Security scanners and link previews follow links that nobody clicked. Since iOS 17, Apple removes some tracking information from links in Mail, Messages and Safari’s private browsing.

## How to implement

Decide for each stream whether you need to know who clicked. Often a count per campaign answers the question, and a shared label provides it.

Where you do identify recipients, check the rules for their country first and record the purpose. The French regulator says its 2026 recommendation on pixels does not directly cover tracked links, but that they must still comply with the same French law on trackers and with the GDPR. It gives one example that needs no consent: a link that lets someone withdraw consent simply and securely. If consent is required and missing, send that recipient the plain link.

Then limit what the link can do:

- Use a random identifier that means nothing outside your system. Never use an email address, or a hash of one.
- Redirect through your own HTTPS domain, and only to destinations you stored in advance. A redirect that accepts any address can be used for phishing.
- Leave tracking off links for password resets, sign-in and other [sensitive actions](/spec/security/safe-links/).
- Set a retention period for click logs, and stop logging after an objection or withdrawal.
- Keep the landing page working when query parameters are missing.

In Safari’s private browsing, WebKit removes parameters it knows are used to follow individual people or clicks, and lets campaign labels through.

## Common mistakes

- Asking for consent for pixels while every link still identifies the reader.
- Showing one web address as the link text and sending the click through another domain.
- Starting a follow-up message or a lead score from a single click that may be a scanner’s.
- Letting the redirect service expire, which breaks every link in old mail.

## Verification

Compare the raw source of the same campaign sent to two test recipients. Any difference between their links is an identifier: account for each one. Check that a recipient without consent gets identical, untracked links. Remove the query string from each landing page address and confirm the page still works. Try the redirect with a destination you did not register and expect a refusal. Fetch a link with a script and confirm the system does not treat it as human interest.
