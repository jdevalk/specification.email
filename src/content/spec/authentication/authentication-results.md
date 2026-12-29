---
title: Trustworthy Authentication-Results
category: authentication
summary: Record authentication outcomes under an identifier you control, remove forged copies on arrival, and trust only results that carry that identifier.
status: recommended
order: 12
updated: "2026-12-29"
relatedSlugs: [dmarc-policy, sender-policy-framework, dkim-signatures, forwarding]
sources:
  - title: "RFC 8601 — Message Header Field for Indicating Message Authentication Status"
    url: https://www.rfc-editor.org/rfc/rfc8601.html
    publisher: IETF
  - title: "RFC 8617 — The Authenticated Received Chain (ARC) Protocol"
    url: https://www.rfc-editor.org/rfc/rfc8617.html
    publisher: IETF
---

## What it is

A receiving server records its SPF, DKIM and DMARC checks in an `Authentication-Results` header field:

```txt
Authentication-Results: mx.example.net;
  spf=pass smtp.mailfrom=bounce.example.com;
  dkim=pass header.d=example.com;
  dmarc=pass header.from=example.com
```

The first value, `mx.example.net`, is the authentication service identifier. It says who did the checking.

The field is a note, not a proof. A sender can put `dmarc=pass` in a message before sending it. The result means something only if your own receiving system wrote it.

## Why it matters

Mail filters rely on this field. So do help desks, ticketing systems and AI agents that act on incoming mail. Software that searches the headers for `dmarc=pass` will accept a forged message that includes the words.

## How to implement

### If you receive mail

- Prefer one identifier for your organisation, normally your domain, used on every server that runs checks. More than one can work, but every extra identifier must be configured in each consumer that reads the results, so keep the set small and stable.
- At the border, delete any existing `Authentication-Results` field that claims your identifier and did not come directly from a server you trust. RFC 8601 requires this.
- Add your own field at the top of the message, above other trace fields.
- Deleting every incoming copy is simpler, but discards results from an outside service you may rely on. It can also break a DKIM signature that covers the field.

### If your software reads the result

- Configure the exact identifiers to trust, starting from an empty list. Ignore every other instance.
- Confirm with your mail provider that it removes forged copies. If it does not, the identifier alone proves nothing.
- Read results from the outer message only. Ignore fields inside an attached or forwarded message. Forwarding can break SPF and alter signed content; ARC lets a forwarder record the results it saw, but trust an ARC chain only from sealers you have reason to trust.
- If no trusted result is present, treat the message as unauthenticated.
- Do not grant permissions on `dmarc=pass` alone. It confirms the domain in `From`, not that the person is entitled to make the request, and a look-alike domain can pass too.

## Common mistakes

- Matching text such as `dmarc=pass` anywhere in the headers.
- Trusting the last instance in the message, which may be the sender's.
- Using a new hostname as the identifier after each server change, so consumers stop recognising it.
- Reading the results after an internal relay has added its own checks against the wrong IP address.

## Verification

From an outside account, send a message that already contains an `Authentication-Results` field with your own identifier and `dmarc=pass`. After delivery, the forged copy must be gone. Send another with a made-up identifier and confirm your software ignores it. Then send from a domain that fails DMARC and check that the software reports the failure.
