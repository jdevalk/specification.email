---
title: Sender identity and contact details
category: privacy
summary: In every commercial message, say who sent it, on whose behalf, and how to reach them, in text the reader can see.
status: recommended
order: 4
updated: "2026-12-29"
relatedSlugs: [consent-provenance, header-fields, one-click-unsubscribe]
sources:
  - title: "15 U.S.C. § 7704 — Other protections for users of commercial electronic mail"
    url: https://www.law.cornell.edu/uscode/text/15/7704
    publisher: Legal Information Institute
  - title: "16 CFR § 316.2 — Definitions"
    url: https://www.law.cornell.edu/cfr/text/16/316.2
    publisher: Legal Information Institute
  - title: "Directive 2002/58/EC — Article 13, Unsolicited communications"
    url: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02002L0058-20091219
    publisher: European Union
  - title: "Directive 2000/31/EC — Article 6, Information to be provided"
    url: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32000L0031
    publisher: European Union
  - title: "Privacy and Electronic Communications Regulations 2003 — Regulation 23"
    url: https://www.legislation.gov.uk/uksi/2003/2426/regulation/23
    publisher: legislation.gov.uk
  - title: "Getting consent to send email"
    url: https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email
    publisher: Government of Canada
---

## What it is

Sender identification is the part of the message that names the organisation responsible for it and gives a way to contact that organisation. This page covers commercial mail: messages that advertise or promote something. It is not legal advice.

**A `From` name is not enough.** It is often a brand, a product or a first name. The reader needs to know which organisation is behind it, and whether an agency or a partner sent the message for someone else.

## Why it matters

Several laws require this separately, and what they ask for differs:

- **United States:** a valid physical postal address. The message must also say clearly that it is an advertisement, unless the recipient agreed beforehand to receive it. The address can be a street address, a registered post office box or a registered private mailbox.
- **Canada:** your identity, a current mailing address, and a phone number, email address or website. The details must stay valid for at least 60 days after sending.
- **European Union:** direct marketing may not disguise or conceal who it is sent for, and must give a valid address for asking you to stop. The person on whose behalf a commercial message is sent must be clearly identifiable, and so must its commercial nature.
- **United Kingdom:** the same ban on concealed identity, and a valid address for stop requests. Regulation 23(c) of the Privacy and Electronic Communications Regulations also makes the message subject to regulation 7 of the Electronic Commerce Regulations 2002, which requires the sender’s name, geographic address and contact details, and that a commercial message is clearly identifiable as such.

A postal address is therefore explicit in the American and Canadian rules but not in the EU and UK rules above. Company law in a given country may still require one.

## How to implement

Put a short block of live text in every commercial message:

- the legal or registered name, next to the brand the reader knows;
- if you send for someone else, who they are and who you are;
- a clear statement that the message is advertising, unless the reader agreed beforehand to receive it;
- a postal address;
- a monitored email address, phone number or contact page.

Including all five covers the rules listed above without a separate template for each country. One caution: a phone number or contact page may not count as the valid address for stop requests that EU and UK rules require, so give an address the reader can actually send that request to. Check the rules for every country you send to.

Make sure the block, the `From` name and the `From` domain describe the same organisation. Put it in the plain-text part too. Store the details in one place so that an office move updates every template, and keep old contact routes working for messages already delivered.

Transactional mail is often outside these rules, but a receipt or security notice that names its sender is easier to trust.

## Common mistakes

- Putting the address inside a footer image, where it vanishes when images are blocked.
- Naming the sending platform but not the advertiser.
- Giving a no-reply address as the only contact.
- Setting the text so small or pale that nobody can read it.

## Verification

Open one delivered message from every commercial stream, with images blocked. From the visible text alone, name the organisation, say why it is writing, and find its address. Do the same in the plain-text part. Send a request to each contact listed and confirm that a person receives it. Compare the address with current company records.
