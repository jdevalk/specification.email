---
title: Verification codes and recovery links
category: security
summary: Make emailed codes and links random, short-lived and single-use, send codes as text people can copy, and do not count email as a second factor.
status: recommended
order: 4
updated: "2026-12-29"
relatedSlugs: [safe-links, retry-expiry, data-minimisation]
sources:
  - title: "Digital Identity Guidelines — Authentication and authenticator management"
    url: https://pages.nist.gov/800-63-4/sp800-63b.html
    publisher: NIST
  - title: "Forgot Password Cheat Sheet"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
    publisher: OWASP
  - title: "WCAG 2.2 — Accessible Authentication (Minimum)"
    url: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
    publisher: W3C
  - title: "About iOS 17 Updates"
    url: https://support.apple.com/en-us/118723
    publisher: Apple
---

## What it is

A verification message carries a secret, as a code to enter or a link to follow. It is used to confirm an address, recover an account or sign in.

**A code sent by email is not a second factor.** It shows that someone can read the mailbox, and often a password is all that takes. NIST’s guidelines say email must not be used for out-of-band authentication. They exempt codes that confirm an address or recover an account. The guidelines bind United States federal services, but the reasoning applies anywhere.

## Why it matters

Whoever can read this message can often take over the account. It is also a message that people wait for and act on in a hurry, which makes it easy to imitate. A code that cannot be copied makes signing in harder for people who struggle to retype digits.

## How to implement

**The secret.** Generate it with a cryptographically secure random generator. NIST asks for at least six decimal digits in an emailed recovery code. Tie it to one account and one purpose, accept it once, and store it securely instead of in plain text. Limit wrong attempts, because six digits can be guessed without a limit.

**Lifetime.** NIST allows an emailed recovery code to last at most 24 hours. Use less where you can: minutes suit a sign-in the person is waiting for. Stop [delivery retries](/spec/lifecycle/retry-expiry/) when the code expires, and cancel earlier codes when you issue a new one.

**The message.** Name the service, the action requested, the time of the request and when the code expires. Say what to do if the reader did not ask for it, and that nobody from your organisation will ask for the code. Leave out advertising and unrelated links.

**The code.** Send it as one run of live text, not as an image or one table cell per digit. It should be easy to select and copy. Since iOS 17, Safari can fill in codes received in Mail. Apple documents a format for codes in text messages but none for email, so do not add that syntax to an email.

**The page.** Put `autocomplete="one-time-code"` on the field that takes the code. That attribute is what lets Safari and other browsers offer the code from Mail or Messages above the keyboard, so one tap fills it in instead of the reader switching apps to copy it. Accept a pasted code too, including one with spaces. WCAG 2.2 treats having to retype a code as a barrier to signing in.

**Links.** Mail scanners open links automatically. A GET request must therefore not use up the token: show a page with a button and complete the action when it is pressed. See [safe links](/spec/security/safe-links/).

For a real second factor, offer passkeys or an authenticator app.

## Common mistakes

- Emailing a password, temporary or otherwise.
- Letting an old code work after a newer one was requested.
- Revealing whether an address has an account through a different page or response.
- Putting the code in the subject without considering that it may show on a locked screen.

## Verification

Request a code and select, copy and paste it on a phone and a computer. Try it twice, after it expires, on another account, and after requesting a second one: only the newest, unused code should work. Enter wrong codes until the limit applies. Fetch the link with a script, then confirm the person can still use it. Read the message as someone who did not ask for it and check that the next step is clear.
