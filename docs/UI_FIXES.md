# StudioFlow v2 — Overview UI fixes

## Scope

Based on the November 30, 2026 dashboard screenshot, this patch changes the **existing Next.js implementation** only. It does not edit Figma, overwrite demo data, or change routes.

1. **Desktop icon rail** — removes its internal `overflow-y:auto` scrollbar. Uses shorter 54px destinations and tighter gaps, with 44px destinations at shorter viewport heights and an icon-only fallback for very short windows. All links retain accessible labels and tooltips. The page itself can still scroll normally.
2. **Preferences in top-right** — removes language and theme from the sidebar. Both controls are in the desktop header and mobile header; their existing persisted context and English/Arabic LTR/RTL behavior remain unchanged.
3. **Project status gauge** — an upper 180-degree semicircle, not a lower smile-shaped path. Proportions use exclusive statuses; a project is counted once. Existing seed: on track **6**, in review **1**, at risk **1**, on hold **0**, total **8**. Small segment separations preserve category clarity.
4. **Delivery trend** — six HTML/CSS circular data-point markers layered over the responsive SVG line, so changes in the SVG aspect ratio no longer distort markers into ovals. Coordinates mirror correctly for Arabic.

## Verification

- `node scripts/verify-source.cjs` — validates routes, imports, and assets (no dependencies needed).
- `node scripts/verify-ui-fixes.cjs` — checks source-level UI safeguards (no dependencies needed).
- `npm run check` — full project typecheck, lint, Vitest, and Next build (requires npm dependencies).

The dashboard metrics are synthetic. User browser layout and real interaction testing should still be done at desktop widths, short window heights, mobile width and both locales/themes.
