---
title: Spam complaint handling
category: deliverability
summary: Subscribe to available feedback loops, connect complaints to recipients safely, suppress them promptly, and monitor complaint rates by message stream.
status: required
order: 3
updated: "2026-12-25"
relatedSlugs: [list-hygiene, one-click-unsubscribe]
sources:
  - title: "Email sender guidelines FAQ"
    url: https://support.google.com/mail/answer/14229414
    publisher: Google
  - title: "Sender requirements FAQ"
    url: https://senders.yahooinc.com/faqs/
    publisher: Yahoo
  - title: RFC 6449 — Complaint Feedback Loop Operational Recommendations
    url: https://www.rfc-editor.org/rfc/rfc6449
    publisher: IETF
  - title: Postmaster Tools dashboards
    url: https://support.google.com/mail/answer/14668346
    publisher: Google
  - title: Learn about the deprecation of the old Postmaster Tools interface
    url: https://support.google.com/mail/answer/16594218
    publisher: Google
  - title: Complaint Feedback Loop
    url: https://senders.yahooinc.com/complaint-feedback-loop/
    publisher: Yahoo
  - title: Smart Network Data Services
    url: https://substrate.office.com/ip-domain-management-snds/snds
    publisher: Microsoft
  - title: Postmaster information for iCloud Mail
    url: https://support.apple.com/en-us/102322
    publisher: Apple
---

## What it is

Some mailbox providers report when a recipient marks a message as spam. Complaint handling converts those reports into suppression and operational insight.

## Why it matters

Mailing a complainer again ignores an explicit negative signal and increases the chance that all mail from the stream is filtered.

## How to implement

Check [bulk sender requirements](/spec/deliverability/bulk-senders/) for provider-specific thresholds. Track aggregate spam rates even when a provider does not identify individual recipients. Register authenticated domains for available feedback loops. When a report identifies a subscriber, match it privately to the recipient and suppress further marketing from that stream immediately. Segment metrics by source, campaign and acquisition path.

### Enrol in provider monitoring

Register before you have a problem: the tools ask you to prove control of the domain or IP address first. Reviewed on 25 December 2026:

- **Gmail: Postmaster Tools.** Register your domain. It shows compliance status, spam rate, authentication and delivery errors, all in aggregate.
- **Yahoo: Complaint Feedback Loop.** Register each DKIM signing domain. You get a report for each complaint. Registration by IP address is no longer offered.
- **Outlook.com: Smart Network Data Services (SNDS).** Request access to your IP addresses. It shows data per address and includes a programme that reports when users junk your mail.
- **iCloud: none.** Apple offers no feedback loop. Use its SMTP errors and your own unsubscribe and bounce figures.

If a mail provider sends for you, ask which of these it has registered and who reads the results.

Read the figures with care:

- **Accepted is not delivered to the inbox.** A `250` reply means the server took the message. It may still go to spam.
- **A low Gmail spam rate can be bad news.** The rate counts complaints about mail that reached the inbox. If Gmail already sends most of your mail to spam, few people are left to complain.
- **Do not rely on Gmail's domain and IP reputation ratings.** Google has left them out of the current Postmaster Tools and plans to retire them with the old interface.

Compare the dashboards with your own rejections and deferrals per destination, and set an alert for sudden changes.

## Common mistakes

- Treating complaints as a dashboard metric but not a suppression event.
- Logging entire message bodies unnecessarily.
- Averaging transactional and marketing streams together.
- Opening the provider dashboards for the first time after mail has been blocked.

## Verification

Inject a synthetic complaint into the processing path and confirm the address is excluded from the affected marketing stream across sending applications. Verify an aggregate report cannot suppress an individual recipient. For each provider above, name the person with access and confirm the current sending domains and IP addresses are registered.
