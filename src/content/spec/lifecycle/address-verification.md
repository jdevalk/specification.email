---
title: Address confirmation and sign-up abuse
category: lifecycle
summary: Confirm that an address belongs to the person who entered it before sending more than one message, and stop your forms being used to flood strangers.
status: recommended
order: 4
updated: "2026-12-29"
relatedSlugs: [list-hygiene, consent-provenance, safe-links]
sources:
  - title: "Sender Best Common Practices, Version 4.0 (August 2026)"
    url: https://www.m3aawg.org/sites/default/files/doc_files/m3aawg-sender-best-common-practices-aug-27-2026.pdf
    publisher: M3AAWG
  - title: Email Validation and Verification in Identity Systems Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Email_Validation_and_Verification_Cheat_Sheet.html
    publisher: OWASP
  - title: Email subscription guidelines for senders
    url: https://support.google.com/mail/answer/15263077
    publisher: Google
  - title: "Subscription Bombing: COI, CAPTCHA, and the Next Generation of Mail Bombs"
    url: https://www.spamhaus.org/resource-hub/threat-intelligence/subscription-bombing-coi-captcha-and-the-next-generation-of-mail-bombs/
    publisher: Spamhaus
  - title: "Digital Identity Guidelines — Authentication and authenticator management (SP 800-63B-4)"
    url: https://pages.nist.gov/800-63-4/sp800-63b.html
    publisher: NIST
---

## What it is

Confirmation sends one message to a newly entered address and waits for its owner to act. It is also called double or confirmed opt-in.

It proves something validation cannot. A syntax check or DNS lookup shows that an address could receive mail. It does not show that the person who typed it owns it.

## Why it matters

A typing error sends one person's receipts and account details to another. Forms are also a weapon: in list bombing, a script submits a victim's address to hundreds of sites at once and buries their inbox in confirmation messages.

Confirmation alone does not stop that, because each form still sends one message. In 2016 Spamhaus listed IP addresses that were among the largest sources of such mail, and noted that many of the abused lists already used confirmed opt-in.

## How to implement

### Confirm the address

1. Tell people on screen that a message is coming and that they need to act on it.
2. Send one short message: who you are, what was requested, and what to do if they did not ask. Leave out advertising.
3. Use a random, single-use token that expires promptly. NIST's 24-hour cap is narrower than it sounds: it covers recovery codes, and confirmation codes for a newly established recovery address, when sent to an email address in the services its guidelines cover. It is not a general limit for double opt-in tokens.
4. Confirm on an explicit action. A link scanner that opens the URL must not complete it, as [safe links](/spec/security/safe-links/) explains.
5. If nobody confirms, send nothing more and delete the pending record.

Do the same when someone changes their address. Record the result as part of the [consent history](/spec/privacy/consent-provenance/).

### Protect the form

Combine several measures, since each is easy to defeat alone:

- a bot check that people using assistive technology can complete;
- limits per recipient address, across all your forms, as well as per IP address;
- an alert when sign-ups rise suddenly or one address appears on many forms.

Show the same response whether or not the address is already registered, so the form does not reveal who has an account.

Apply all of this to every form that can mail a third party, including account creation, invitations, password resets and "send to a friend".

## Common mistakes

- Treating correct syntax or a working MX record as proof of ownership.
- Sending reminders to an address that never confirmed.
- Limiting only by IP address, when an attack comes from many.
- Copying a name or message field into the confirmation, which lets a spammer deliver their own text through your form.
- Offering no way to say "this was not me".

## Verification

Submit a test address and leave it unconfirmed. Expect one message and nothing after it. Fetch the confirmation URL with a plain GET and check the address is still pending. Confirm, then reuse the token and expect a refusal.

Submit the same address repeatedly from different IP addresses and through different forms. Expect the messages to stop while the page keeps giving the same response.
