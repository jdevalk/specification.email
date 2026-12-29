---
title: List identification headers
category: foundations
summary: Give each newsletter or discussion list one stable List-Id, and add the other List-* fields that apply, so recipients and their software can recognise it.
status: recommended
order: 4
updated: "2026-12-29"
relatedSlugs: [one-click-unsubscribe, header-fields, bulk-senders]
sources:
  - title: "RFC 2919 — List-Id: A Structured Field and Namespace for the Identification of Mailing Lists"
    url: https://www.rfc-editor.org/rfc/rfc2919.html
    publisher: IETF
  - title: "RFC 2369 — The Use of URLs as Meta-Syntax for Core Mail List Commands and their Transport through Message Header Fields"
    url: https://www.rfc-editor.org/rfc/rfc2369.html
    publisher: IETF
  - title: Email subscription guidelines for senders
    url: https://support.google.com/mail/answer/15263077
    publisher: Google
  - title: RFC 8058 — One-Click Functionality for List Email Headers
    url: https://www.rfc-editor.org/rfc/rfc8058
    publisher: IETF
  - title: "RFC 3834 — Recommendations for automatic responses to electronic mail"
    url: https://www.rfc-editor.org/rfc/rfc3834.html
    publisher: IETF
---

## What it is

`List-Id` names the list a message belongs to. The other `List-*` fields say where to subscribe, get help, unsubscribe, post, or read the archive.

They are not only for discussion lists. A newsletter is a list too. `List-Unsubscribe` does not replace `List-Id` either: one says how to leave, the other says what you are leaving.

## Why it matters

A stable identifier lets people filter a newsletter without matching on subject lines, and the filter keeps working when you change provider or sender address. It also marks the message as list traffic, which RFC 3834 allows [automatic responders](/spec/automation/automatic-replies/) to treat as a reason not to reply.

Gmail asks senders to identify each subscription list with a readable `List-Id` or a unique `From` address.

## How to implement

```txt
List-Id: Example weekly news <weekly.news.example.com>
List-Help: <https://example.com/newsletters/help>
List-Subscribe: <https://example.com/newsletters/subscribe>
List-Unsubscribe: <https://example.com/u/OPAQUE-TOKEN>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
List-Post: NO
```

- Create the identifier under a domain you control. It looks like a hostname but does not need to resolve.
- Use one identifier per list and never reuse it for another. The maximum length is 255 bytes.
- Keep the part in angle brackets the same for the life of the list. Software compares only that part, ignoring case, so the description before it may change.
- Include it in every message to the list and in messages about it, such as a subscription confirmation.
- Add `List-Subscribe` pointing at where people can join, unless the list is closed, and `List-Help` where you have instructions. Add `List-Owner` and `List-Archive` where they exist. Use `List-Post: NO` for a list that accepts no replies.
- Include each field at most once.

Marketing and subscription mail also needs [one-click unsubscribe](/spec/lifecycle/one-click-unsubscribe/): `List-Unsubscribe` together with `List-Unsubscribe-Post`, as in the example. RFC 8058 requires a DKIM signature covering both of those fields; cover the other `List-*` fields with the signature as well.

Leave them off messages that do not belong to a list. RFC 2369 restricts these fields to mailing lists, and a password reset has nothing to unsubscribe from.

## Common mistakes

- Putting a campaign or issue number in the identifier, which breaks every recipient's filter.
- Letting an email provider assign its own identifier, then losing it when you move.
- Using one identifier for all your newsletters.
- Treating `List-Id` as proof of who sent the message. Anyone can write it.

## Verification

Compare the raw source of two issues of the same newsletter. The bracketed identifier must match exactly, and must differ from that of your other lists. Create a mailbox filter on it and confirm the next issue is caught. Check that `List-Id` appears in the DKIM `h=` tag, and that a password reset carries no `List-*` fields.
