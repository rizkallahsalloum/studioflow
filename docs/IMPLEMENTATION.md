# StudioFlow v2 Implementation Decisions

**Visual source:** 11 · Final Screens v2 / Concept; pages 13–16 for desktop/mobile EN and Arabic RTL.

- Native Next.js App Router + TypeScript + React + SCSS Modules/BEM; no Halvi compatibility layer or Tailwind dependency.
- Shared 104px desktop navigation rail, semantic topbar with search, four-item mobile tab bar and More navigation.
- Design variables mapped to CSS `--sf-*` aliases; no duplicated one-off palettes.
- Responsive cards and product-specific views replace the older generic green dashboard.
- Lucide outline icons at 20px, semantic badges, accessible labels and disclosure controls.
- Six-week trend is illustrative; actual KPI counts and project status derive from synthetic state.
- Arabic switches `<html lang>` and `<html dir>`, uses Alexandria, reverses directional chart chronology, and keeps language preferences in localStorage.
- Client approval decisions are recorded only through the client review UI. The studio approval screen previews and prepares reminders but does not send email or submit the client's decision.
- Northstar asset uses the approved amber compass/gold landscape image. Arabic mobile review uses the minimal amber circle and white star treatment.
- Domain logic and fixtures were carried forward. Task creation and milestone creation were added as pure reducer actions.
- Obsolete v1 feature components were removed after routing the app to v2 screens.

See `README.md` for the full route and component map and `VALIDATION.md` for tests and limitations.
