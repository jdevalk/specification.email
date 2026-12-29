---
title: Recipient list hygiene
category: deliverability
summary: Confirm subscriptions, suppress invalid addresses and complaints, and set a clear inactivity policy for campaigns.
status: required
order: 2
updated: "2026-12-29"
relatedSlugs:
  [bounce-handling, complaint-handling, one-click-unsubscribe, address-verification]
sources:
  - title: "Email subscription guidelines"
    url: https://support.google.com/mail/answer/15263077
    publisher: Google
  - title: "RFC 3463 — Enhanced mail system status codes"
    url: https://www.rfc-editor.org/rfc/rfc3463.html
    publisher: IETF
  - title: Gmail email sender guidelines
    url: https://support.google.com/mail/answer/81126
    publisher: Google
  - title: "RFC 6449 §4.3.1 — Unsubscription or suppression"
    url: https://www.rfc-editor.org/rfc/rfc6449.html#section-4.3.1
    publisher: IETF
  - title: "M3AAWG Sender Best Common Practices, version 4.0"
    url: https://www.m3aawg.org/sites/default/files/doc_files/m3aawg-sender-best-common-practices-aug-27-2026.pdf
    publisher: M3AAWG
  - title: "Postmaster information for iCloud Mail"
    url: https://support.apple.com/en-us/102322
    publisher: Apple
---

## What it is

List hygiene keeps the recipient set current, permissioned, and reachable. It combines acquisition controls, suppression, bounce processing, and inactivity policy.

## Why it matters

Repeated sends to invalid or unwilling recipients create complaints and negative reputation signals that affect wanted mail too.

## How to implement

Record consent and confirm subscriptions. Suppress complaints and confirmed invalid mailboxes immediately. Classify [bounce reasons](/spec/lifecycle/bounce-handling/) before removing an address.

### Match each event to a scope

One "do not send" flag is not enough. It either blocks receipts for people who only left a newsletter, or lets campaigns through after a complaint. Store the reason and the scope with each entry:

| Event                                                      | Stop                                                                                                                     | Still allowed                                       |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| Mailbox confirmed not to exist                             | All mail to the address                                                                                                  | Nothing, until the person confirms an address again |
| Spam complaint                                             | All marketing and subscription mail from that sender or brand; scope it per brand, not across every sender on a platform | Mail the person needs, such as receipts             |
| Unsubscribe from a named list                              | That list                                                                                                                | Other lists they chose, and transactional mail      |
| Unsubscribe with no list choice                            | All marketing and subscription mail                                                                                      | Transactional mail                                  |
| Temporary failure, or a refusal caused by your own sending | Nothing permanent at first. Retry or fix the cause; remove the address after consistent bounces over at least two weeks  | All mail, once resolved                             |

Transactional mail means messages the person's own action calls for, such as password resets and receipts. Decide what happens when someone reports one of those as spam. RFC 6449 leaves this to judgement and suggests telling the person through another channel, for example in their account.

### Keep one list

Check a single suppression store before every send, from every tool. Record the address, reason, scope, date and source. Load it into a new provider before the first campaign goes out. An import or a purchase must not clear an entry. The person clears it by subscribing again; you may also correct an entry you can prove is wrong, such as a typo you introduced, and record why.

### Retire inactive subscribers

Define an inactivity period using signals beyond opens, which image proxies can distort. When it ends, ask once whether they want to stay and stop if they do not answer. One re-engagement message is the limit; after that, suppress. Check [bulk sender requirements](/spec/deliverability/bulk-senders/) for list identity and confirmation rules.

If someone asks for their data to be erased, you may keep a hashed form of the address on the suppression list, solely so the suppression keeps working. Keep nothing else about them, and never use the hash for sending.

## Common mistakes

- Buying or scraping addresses.
- Applying a newsletter unsubscribe to password resets, or treating a complaint as applying to one campaign only.
- Re-importing suppressed recipients from another system.
- Retrying permanent failures as though they were temporary.

## Verification

Trace sample recipients from acquisition through suppression. Confirm every send path applies the same central suppression data before queueing. For each row of the table, create a test address, trigger the event, then send one campaign and one receipt and compare the result.
