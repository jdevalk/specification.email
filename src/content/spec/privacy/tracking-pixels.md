---
title: Tracking pixels and remote images
category: privacy
summary: Assess tracking permission separately from permission to send. Minimise collected data and keep essential behaviour independent of open tracking.
status: recommended
order: 1
updated: "2026-12-25"
<<<<<<< HEAD
relatedSlugs: [data-minimisation, consent-provenance]
=======
relatedSlugs: [data-minimisation, consent-provenance, link-tracking]
>>>>>>> 5aafd27 (add(privacy): click tracking and link identifiers)
sources:
  - title: "Privacy and Electronic Communications Regulations 2003, regulation 6"
    url: https://www.legislation.gov.uk/uksi/2003/2426/regulation/6
    publisher: The National Archives
  - title: "What are storage and access technologies?"
    url: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-storage-and-access-technologies/
    publisher: ICO
  - title: "Tracking pixels in email — questions and answers"
    url: https://www.cnil.fr/fr/faq-recommandation-pixels-courriers-electroniques
    publisher: CNIL
  - title: "Mail privacy settings"
    url: https://support.apple.com/en-ie/guide/mail/mlhlae4a4fe6/mac/1000
    publisher: Apple
---

## What it is

A tracking pixel is a recipient-specific remote image whose request records that a client fetched message content.

## Why it matters

The signal can expose timing, address, device, and network data, but proxies and privacy features make it an unreliable measure of human attention.

## How to implement

Check the rules for each recipient jurisdiction before embedding a tracking resource. In the UK, PECR covers pixels under its storage and access rules. In France, the CNIL describes a narrow exemption for managing delivery to inactive recipients. It does not cover ordinary campaign open statistics.

Where prior consent is required, omit the pixel until consent is recorded and remove it from future sends after withdrawal. Document the purpose, minimise logged fields and set a retention limit. Measure completed actions where possible.

The same questions apply to [links that identify the recipient](/spec/privacy/link-tracking/). Removing the pixel does not remove the tracking if every link still carries an identifier.

## Common mistakes

- Treating every fetch as a human open.
- Embedding raw recipient addresses in image URLs.
- Retaining event-level logs indefinitely.

## Verification

Review the request URL, logged fields, retention jobs, privacy notice, and opt-out behavior. Inspect messages generated before consent, after consent and after withdrawal. Simulate blocked images and a background fetch without a reader. Neither should trigger a decision based on human attention.
