# English / Arabic review date fix

The review UI showed English copy with Arabic month names after switching from AR to EN. The date formatter previously read `document.documentElement.lang` during React render. This DOM attribute changes in an effect **after** React has already rendered the selected-language copy, leaving the dates one render behind. Server-rendered dates also defaulted to English, making hydration behavior less predictable.

## Changes

- `dateLabel(isoDate, locale)` is now a pure locale-aware formatter: `en-US` for EN, `ar-EG` for AR, with UTC. The English fallback is deterministic for contexts without a selected language.
- All review, approval, milestone, project and calendar date labels pass the active React locale explicitly.
- The calendar weekday name follows the active language.
- The language-switch controls show `عربي` on English screens and `EN` on Arabic screens, with accessible language-specific labels.
- The shared Northstar image and approval workflow are unchanged.

## Verify

```bash
npm run verify:dates
npm run verify:review-parity
npm run verify:ui
npm run verify:source
```

The tests check both language formats, RTL/LTR date parity, and include a simulated stale DOM-language case. Run `npm run check` after dependencies are installed to validate typecheck, lint, tests and build.
