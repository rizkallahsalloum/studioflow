# Northstar Brand Guidelines V2 — English / Arabic review parity

## Issue

Previously, English rendered the approved Northstar compass-and-mountain image, while Arabic rendered a separate flat black cover with Arabic text and an amber circle/star. Mobile dimensions also differed between locales. This made the client review look like two different screens.

## Fix

- One `DocumentPreview` image branch for both locale values (`en`, `ar`).
- Same artwork: `public/northstar/brand-guidelines-v2.png`.
- Same image aspect ratio (592:300) on desktop and mobile, without Arabic-specific min-height or cover styling.
- The cover itself stays LTR because it is a fixed identity asset; the surrounding review follows document RTL direction and Alexandria typography when Arabic is selected.
- Accessible image descriptions are translated for Arabic users. File labels are localized; version identifiers and PDF file metadata use `bdi dir="ltr"` to remain readable.
- Existing approve/request-changes validation and version-bound receipt behavior are unchanged.

## Verification

Run `node scripts/verify-review-parity.cjs`, `node scripts/verify-ui-fixes.cjs`, and `node scripts/verify-source.cjs`.

A full Next.js build and browser screenshot parity check still require dependencies and a running application. Check the same review URL in EN and AR at desktop and 390px mobile after installation. Compare the cover, layout, badges, textarea and button order; only localization and reading direction should differ.
