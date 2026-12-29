---
title: DomainKeys Identified Mail signatures
category: authentication
summary: Sign outgoing mail with DKIM using aligned domains, protected private keys, rotating selectors, and canonicalization that survives normal transit.
status: required
order: 2
updated: "2026-12-29"
relatedSlugs: [sender-policy-framework, dmarc-policy, authentication-results]
sources:
  - title: "RFC 8301 — DKIM algorithms and key sizes"
    url: https://www.rfc-editor.org/rfc/rfc8301.html
    publisher: IETF
  - title: RFC 6376 — DomainKeys Identified Mail Signatures
    url: https://www.rfc-editor.org/rfc/rfc6376
    publisher: IETF
  - title: "M3AAWG DKIM Key Rotation Best Common Practices"
    url: https://www.m3aawg.org/DKIMKeyRotation
    publisher: M3AAWG
---

## What it is

DKIM adds a domain signature over selected headers and the body. The public key is retrieved from DNS using a selector.

## Why it matters

It proves that an authorized holder of the domain key signed content that has not materially changed. Unlike SPF, it can survive forwarding.

## How to implement

For RSA, use `rsa-sha256` and keys of at least 1,024 bits. Prefer 2,048 bits or more. Retire `rsa-sha1`.

Sign with a domain aligned to the visible `From`, include important identity and subject fields, protect private keys, and use selectors that allow rotation without downtime.

### Sign the whole body

Do not use the `l=` tag. It limits the signature to the first part of the body, so anyone who holds a signed message can append content that still verifies. RFC 6376 warns that the addition can completely replace the original in the reader's eyes.

### Stop extra header fields

A signature covers the fields named in `h=`, not every copy of them. Someone can take a genuinely signed message and add a second `From` or `Subject`, and some software will show the added one. To prevent this, list each single-instance field once more than it occurs, for example `h=from:from:to:to:subject:subject:date:date`. Any added copy then breaks the signature. Do not sign `Received` or other fields that relays legitimately add.

### Rotate keys on a schedule

M3AAWG recommends rotating at least every six months, and at once if a key may be compromised.

1. Publish the new public key under a new selector. Do not reuse old selector names.
2. Wait for DNS to propagate, then switch signing to the new key.
3. Keep the old public key for 7 to 30 days so that mail in transit still verifies.
4. Revoke it by emptying the key: `v=DKIM1; p=`. Keep the record, so that it shows the key was retired on purpose.

After a compromise, skip the waiting period and revoke the old key as soon as you have switched.

## Common mistakes

- Reusing one private key indefinitely.
- Deleting the old key at the moment signing switches, which breaks messages still in queues.
- Signing with a provider domain that cannot align with DMARC.
- Letting a gateway modify signed content after signing.

## Verification

Query the selector record and inspect a delivered message for `dkim=pass`. Check the algorithm and public key length. Confirm that `DKIM-Signature` has no `l=` tag and that `h=` names `from` twice. Add a second `Subject` to a copy of the message and confirm verification fails. Replace a word in the signed body of a test fixture and confirm verification fails.
