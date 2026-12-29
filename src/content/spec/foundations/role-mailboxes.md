---
title: Postmaster and abuse mailboxes
category: foundations
summary: Accept and read mail to postmaster@ on every domain that receives mail, as SMTP requires, and to abuse@ on your main domain, as RFC 2142 expects, so others can report problems.
status: required
order: 5
updated: "2026-12-29"
relatedSlugs: [complaint-handling, automatic-replies, null-mx]
sources:
  - title: "RFC 5321 §4.5.1 — Simple Mail Transfer Protocol, minimum implementation"
    url: https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.1
    publisher: IETF
  - title: "RFC 2142 — Mailbox Names for Common Services, Roles and Functions"
    url: https://www.rfc-editor.org/rfc/rfc2142.html
    publisher: IETF
  - title: "Sender Best Common Practices, Version 4.0 (August 2026)"
    url: https://www.m3aawg.org/sites/default/files/doc_files/m3aawg-sender-best-common-practices-aug-27-2026.pdf
    publisher: M3AAWG
---

## What it is

`postmaster@` and `abuse@` are reserved addresses that strangers can use without looking anything up. `postmaster@` is for mail system problems. `abuse@` is for unwanted or harmful behaviour coming from your organisation or its customers.

They are not interchangeable with a contact form or a domain registration contact. Operators and their tools write to these exact names.

## Why it matters

When another operator sees bad mail from your domain, a working address lets them tell you. If it bounces, blocking you is the easier option.

## How to implement

SMTP requires `postmaster` on any server that delivers or relays mail:

- accept it for every domain the server handles;
- accept the bare form `RCPT TO:<Postmaster>`, without a domain;
- ignore case.

RFC 2142 defines `abuse@` and expects it to work at the organisation's top-level domain, even when the traffic complained about uses a more specific hostname. It also defines `security@` and `noc@` for those functions. Any mailing list needs a `-request` address: `news-request@` for `news@`.

If you use sending subdomains, make the same addresses work there. M3AAWG asks for postmaster and abuse on the domain a server names in `HELO`.

Deliver these addresses to a queue that a named person or team reads. Keep them outside aggressive filtering: a useful abuse report contains the spam or phishing message being reported. If you send an acknowledgement, follow the [automatic reply rules](/spec/automation/automatic-replies/) to avoid loops.

A domain with a [Null MX](/spec/authentication/null-mx/) accepts no mail, so it has no role addresses.

## Common mistakes

- Letting a catch-all accept the mail while nobody reads it.
- Rejecting an abuse report because it contains a malicious link or attachment.
- Sending `postmaster@` to a former employee or a supplier you no longer use.
- Replying that reports are only accepted through a web form.
- Setting the addresses up on the main domain and forgetting the others.

## Verification

From an outside account, write to `postmaster@` and `abuse@` at each domain and get a person to confirm receipt. Attach a harmless sample spam message to one of them and check it still arrives. In an SMTP session with each MX host, send `MAIL FROM:<test@example.org>` first and then `RCPT TO:<Postmaster>`, and expect a `250` reply. Sending `RCPT TO` before `MAIL FROM` earns a `503` from many servers, which says nothing about the address.
