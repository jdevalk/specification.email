---
title: Image formats and dimensions
category: rendering
summary: Send images as PNG, JPEG or GIF files over HTTPS, set their width in HTML, and make sure the file named in the img element works in every client.
status: recommended
order: 7
updated: "2026-12-29"
relatedSlugs: [image-blocking, image-alt-text, responsive-layout]
sources:
  - title: "Email client support for PNG images"
    url: https://www.caniemail.com/features/image-png/
    publisher: Can I email
  - title: "Email client support for JPG images"
    url: https://www.caniemail.com/features/image-jpg/
    publisher: Can I email
  - title: "Email client support for WebP images"
    url: https://www.caniemail.com/features/image-webp/
    publisher: Can I email
  - title: "Email client support for AVIF images"
    url: https://www.caniemail.com/features/image-avif/
    publisher: Can I email
  - title: "Email client support for SVG image files"
    url: https://www.caniemail.com/features/image-svg/
    publisher: Can I email
  - title: "Email client support for base64 images"
    url: https://www.caniemail.com/features/image-base64/
    publisher: Can I email
  - title: "Email client support for embedded SVG"
    url: https://www.caniemail.com/features/html-svg/
    publisher: Can I email
  - title: "Email client support for the picture element"
    url: https://www.caniemail.com/features/html-picture/
    publisher: Can I email
  - title: "Email client support for the CSS width property"
    url: https://www.caniemail.com/features/css-width/
    publisher: Can I email
  - title: "Microsoft Outlook stops displaying inline SVG images used in attacks"
    url: https://www.bleepingcomputer.com/news/security/microsoft-outlook-stops-displaying-inline-svg-images-used-in-attacks/
    publisher: BleepingComputer
---

## What it is

This topic covers which image files clients can show and how they decide what size to draw them. What happens when images are switched off is covered under [image blocking](/spec/rendering/image-blocking/).

**Browser support does not tell you what webmail supports.** The browser may handle a format, but the mail service gets to the message first. It can convert the file, remove the element or refuse the source.

## Why it matters

A format the client cannot read looks like a missing image. On the web you can offer several formats and let the browser choose. In email most clients ignore that mechanism and use the one file named in `<img>`, so that file has to work everywhere.

## How to implement

Use PNG for logos and flat graphics, JPEG for photographs, and GIF for short animation. PNG and JPEG displayed in all 42 client and platform pairs that Can I email tested.

Its results for the alternatives, with the date of each test:

- **[WebP files](https://www.caniemail.com/features/image-webp/)** fail in classic Outlook for Windows. Gmail converts them to JPEG and drops animation (February 2021).
- **[AVIF files](https://www.caniemail.com/features/image-avif/)** fail in 14 of 41 pairs (January 2023).
- **[SVG files](https://www.caniemail.com/features/image-svg/) in `<img>`** fail in one of 42 pairs in the current tally, checked in December 2026. Gmail converts them to PNG. Some client results in that tally predate Microsoft’s SVG retirement, below, so treat the count as a floor.
- **`<svg>` in the HTML** fails in 25 of 42 pairs, including Gmail and Outlook (February 2020).
- **Base64 data in `src`** fails in 8 of 42 pairs, including every version of Gmail (February 2020).
- **`<picture>`** fails in 31 of 41 pairs, which then use only the `<img>` inside it (April 2024).

Some of these tests are old, so check the clients your recipients use. SVG needs extra care. In September 2025 Microsoft retired inline SVG images in Outlook on the web and the new Outlook for Windows, citing the risk of script attacks. Readers there now see a blank space instead. Prefer a PNG.

Host images at a stable HTTPS address and keep them there for as long as the mail may be read. Do not require a cookie or sign-in.

Set the `width` attribute on every image, in pixels and without a unit. Classic Outlook ignores the CSS `width` property on images, so a logo exported at double size for sharp screens appears at double size there. Add `max-width: 100%` and `height: auto` in CSS so that the image still [shrinks on a phone](/spec/rendering/responsive-layout/).

## Common mistakes

- Naming a WebP or AVIF file in the `<img>` element. If you use `<picture>`, the `<img>` inside it must still name a PNG or JPEG.
- Embedding a logo as base64 to avoid image blocking, then losing it in Gmail.
- Exporting at double size without a `width` attribute.
- Deleting campaign images a few weeks after sending.

## Verification

Check the delivered source: each image has an HTTPS address, a `width` attribute and a file whose actual type matches its `Content-Type` header. View the message in Gmail, classic Outlook, Apple Mail and one more webmail service. Compare sizes on ordinary and high-density screens. Request each image URL from a signed-out browser.
