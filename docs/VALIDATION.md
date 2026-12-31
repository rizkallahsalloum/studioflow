# StudioFlow v2 Validation

## Verified in packaging environment

- All TS/TSX source files parsed with the installed TypeScript 5.x transpiler without syntax diagnostics.
- Every App Router route entry point imports a corresponding existing v2 component.
- All `@/` imports resolve to local TS/TSX files or styles.
- Northstar cover image exists at `public/northstar/brand-guidelines-v2.png` and was visually inspected against the supplied generated artwork.
- Pure reducer assertions passed for initial metrics, approving a version, requesting changes, unblock/follow-up side effects, synthetic task creation and synthetic milestone creation.
- Variable/SCSS aliases match the Figma v2 concept palette and use `--sf-` names suitable for BEM modules.

## Still requires verification in an online Next.js development environment

The npm registry was inaccessible in the packaging session. Consequently dependency installation, `next build`, ESLint, Vitest CLI, and real browser tests could **not** be completed in this environment.

Run:

```
npm install
npm run check
npm run dev
```

Then check four representative viewport/direction combinations:

1. EN desktop 1440 × 900: Overview, Project Details, Approval Center, Tasks Kanban, Calendar, Settings.
2. EN mobile 390 × 844: header, bottom navigation, stacked metric cards, client review.
3. AR desktop 1440 × 900: navigation on the right, all text labels, chart week direction, Settings.
4. AR mobile 390 × 844: responsive RTL, Northstar white-star/amber-circle client review, confirmation receipt.

Interactive acceptance flows:

- Add a project → appears in Projects.
- Add a task → appears in Kanban.
- Attempt to complete blocked task → remains blocked.
- Approve Northstar V2 from client review → receipt appears; dependent handoff task unblocks; project stays active.
- Reset demo and request changes on Northstar V2 with feedback → a follow-up task appears; blocked handoff remains blocked.
- Toggle EN/AR and reload → saved language and direction restored.
- Toggle light/dark and reload → saved semantic palette restored.
- Calendar week navigation and new milestones work.
- Verify CSV export and file metadata preview do not claim server persistence.

## Non-production disclaimer

No authentication, backend persistence, outbound email, actual upload, or server-side authorization is included. StudioFlow v2 is a synthetic, browser-local case-study application.
