# StudioFlow v2 — Design-to-Code Mapping

**Source:** `11 · Final Screens v2 / Concept`, plus desktop/mobile LTR/RTL extension pages 13–16.

## Visual contract

1. Warm neutral page background, white cards with radius 20–24 px, near-black primary action, amber as a restrained highlight, pale-blue priority panels and cream/warm secondary priorities.
2. Desktop workspace shell uses a 104 px icon rail with both symbols and labels. Search and message/review actions live in the topbar. On mobile the rail becomes four contextual bottom navigation items plus an accessible More menu.
3. Dashboard chart uses a smooth six-week line, muted fill, and amber value label. Project status uses a semantic segmented semicircle with labels corresponding to **actual demo data** (not a hardcoded category mix).
4. Metric cards use explanatory Lucide outline icons at 20 px inside neutral 36 px containers.
5. Northstar client cover uses the supplied generated brand guidelines visual on English desktop/client review. Arabic client review uses a simple amber circle with the white four-point Northstar compass mark as approved in Figma.
6. Arabic uses the Alexandria font with right-aligned content, locale-aware dates, RTL navigation and mirrored trend chronology. English uses Inter/Manrope.
7. Every actionable control has a real demo behavior or an explicitly named safe preview fallback. No fake review email, backend upload, or studio-side client approval.

## Case-study workflows

- **Overview → Project Details → Approvals → Client Review → Decision receipt → Tasks**
- **Projects → Filters/Search → Project detail/roadmap**
- **Tasks → Kanban status → Complete task or add task**
- **Calendar → Week navigation → Linked milestone**, plus new synthetic milestone
- **Files → Versioned list → Client review**
- **Settings → Language/Theme**, persisted in browser

## Scope / QA follow-up

The user requested all Figma pages implemented. Functional route and component coverage is provided for 14 routes. These screen implementations adapt Figma into responsive, accessible React rather than copy the Figma export's absolute-positioned Tailwind prototype. Pixel-level matching still requires local browser screenshots at 1440 px desktop and 390 px mobile in both language modes after installing dependencies.
