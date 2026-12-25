---
title: DNSSEC for the mail domain
date: "2026-12-25"
type: changed
relatedSlugs: [dane-for-smtp]
---

[DANE for SMTP](/spec/authentication/dane-for-smtp/) now explains why your own domain needs DNSSEC as well as your provider's MX hosts: without it, an attacker who can forge DNS can send your mail elsewhere before DANE is checked.
