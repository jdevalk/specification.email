---
title: Motion and animated images
category: accessibility
summary: End animation within five seconds, never flash more than three times in a second, and make the first frame carry the message.
status: required
order: 6
updated: "2026-12-29"
relatedSlugs: [image-alt-text, image-blocking]
sources:
  - title: "WCAG 2.2 — Pause, Stop, Hide"
    url: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
    publisher: W3C
  - title: "WCAG 2.2 — Three Flashes or Below Threshold"
    url: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html
    publisher: W3C
  - title: "Email client support for prefers-reduced-motion"
    url: https://www.caniemail.com/features/css-at-media-prefers-reduced-motion/
    publisher: Can I email
  - title: "Email client support for GIF images"
    url: https://www.caniemail.com/features/image-gif/
    publisher: Can I email
  - title: "Email client support for CSS animation"
    url: https://www.caniemail.com/features/css-animation/
    publisher: Can I email
---

## What it is

Motion in email is usually an animated GIF, and sometimes a CSS animation. Two WCAG 2.2 Level A criteria apply. Movement that starts by itself, lasts more than five seconds and sits beside other content needs a way to pause, stop or hide it. Nothing may flash more than three times in any one second, unless the flashing stays below WCAG’s size and brightness thresholds.

**A `prefers-reduced-motion` query does not stop a GIF.** It can only change styles, and many clients drop it. In Can I email’s current tally, checked in December 2026, it is unsupported in 20 of 41 client and platform pairs, including every version of Gmail.

## Why it matters

Movement beside text can make the text impossible to read for people with attention difficulties. Flashing can trigger seizures. A web page can offer a pause button. An email cannot run a script and has no dependable control to offer, so the limit has to be built into the image.

## How to implement

Set a finite loop count. Multiply it by the length of one cycle and keep the total within five seconds. A two-second animation can play twice.

End on a frame that is worth looking at, because that is what stays on screen. Make the first frame complete as well. In Can I email’s current tally, checked in December 2026, classic Outlook for Windows either shows a GIF without animating it or, with a Microsoft 365 account, plays it three times and stops.

Avoid flashing altogether rather than measuring it against the threshold. Check the point where the animation loops, since a jump from last frame to first can itself be a flash.

Write alt text for what the animation tells the reader, not for its movement. Keep offers, instructions and dates in live text as well.

CSS animation is an enhancement only. In Can I email’s current tally, checked in December 2026, it is unsupported in 28 of 41 pairs. Apply the same time limit, wrap it in `@media (prefers-reduced-motion: no-preference)` and make sure the element is visible when the animation never runs.

## Common mistakes

- Exporting a GIF with the default infinite loop.
- Starting on a blank or half-built frame.
- Setting content to `opacity: 0` and relying on an animation to reveal it.
- Counting one cycle and forgetting the repeats.

## Verification

Read the loop count and frame delays from the final file, after any image optimiser or sending platform has processed it. Multiply them out. Open the delivered message, time the movement and confirm it stops within five seconds. Then view only the first frame and only the last: each should make sense. Check that the message still works in classic Outlook and with CSS animation removed.
