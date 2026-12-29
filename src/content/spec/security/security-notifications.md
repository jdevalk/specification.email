---
title: Account security notifications
category: security
summary: Tell account holders by email when a password, address or sign-in method changes, and send address-change notices to the old address as well.
status: recommended
order: 5
updated: "2026-12-29"
relatedSlugs: [safe-links, data-minimisation]
sources:
  - title: "Digital Identity Guidelines — Authentication and authenticator management (SP 800-63B-4)"
    url: https://pages.nist.gov/800-63-4/sp800-63b.html
    publisher: NIST
  - title: Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
    publisher: OWASP
  - title: Forgot Password Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
    publisher: OWASP
---

## What it is

A security notification reports a change to an account that its owner may not have made. It gives information only, unlike a confirmation message, which asks for an action before the change happens.

## Why it matters

Someone who takes over an account often changes how its owner is reached. A prompt message may be the owner's only warning, and the only one that arrives while the change can still be undone.

Sending it to the wrong place defeats it. After an address change, a notice sent only to the new address goes to the attacker.

## How to implement

Notify the account holder when:

- the password is changed or reset;
- the email address or phone number changes;
- a passkey, authenticator or other sign-in method is added or removed;
- the account is recovered.

NIST requires a notice for a new sign-in method and for account recovery in the services its guidelines cover. It must go to all the notification addresses on file other than postal ones, and give contact details in case the recipient did not make the change. Postal addresses are the exception: NIST requires them to be notified when no other notification address is stored, for account recovery at AAL3, and when the only other address is the one a recovery code was sent to.

For an address change, ask for fresh proof of identity, confirm the new address before using it, and tell the old one that the change was requested. Keep the old address available to your recovery process for a period you publish. That cuts both ways: if the old mailbox is the compromised one, recovery through it can hand the account back to the attacker, so time-box it and require fresh proof of identity before it can change credentials.

Each message should state what changed, on which account and when, with the time zone. Then say what to do if it was not them, with a route that works for someone who is already locked out. If you include a link, follow the [safe link rules](/spec/security/safe-links/) and also describe how to reach the page without it.

Leave out passwords, codes and the full new address. The old mailbox may be the compromised one, so show a shortened form.

Send immediately, separately from marketing. An unsubscribe or a complaint about a newsletter must not suppress these messages.

## Common mistakes

- Notifying only the new address.
- Sending the notice hours later in a queue shared with campaigns.
- Saying "ignore this message if this was not you" about a change that has already happened.
- Requiring a login to report a takeover.
- Sending so many routine sign-in alerts that people stop reading them.

## Verification

On a test account, change the password, the address and a sign-in method in turn. Expect one message for each, with the address change reported to the old mailbox. Unsubscribe the account from marketing and repeat. Follow the "this was not me" route while logged out and confirm it reaches someone who can act.
