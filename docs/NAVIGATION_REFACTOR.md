# StudioFlow v2 — Navigation and account menu refinement

## Information architecture

The left desktop rail contains exactly eight **primary workspace destinations**:
Overview, Projects, Approvals, Tasks, Calendar, Files, Clients, Insights.
Settings and Help are account/workspace utilities, not destinations for daily work. They now appear in the account-avatar dropdown alongside a working Light/Dark toggle. The existing language control stays in the header (switching to Arabic reads **عربي**; switching back reads **EN**).

**Client Portal** is deliberately **not** placed in the account menu: it is a distinct client-facing experience, not a personal setting. The desktop header provides a labeled Client Portal link, and mobile's More menu includes Client Portal. In a future authenticated deployment this action should be role-aware (e.g., "Preview client portal" for studio staff) rather than automatically implying that studio members are client reviewers.

## Behavior and accessibility

- Avatar is a button with `aria-haspopup="menu"`, `aria-expanded`, and an accessible name.
- Escape and outside clicks close the dropdown; arrow keys and Home/End navigate between menu items.
- Settings/Help are real links. Theme is a stateful `menuitemcheckbox` with a live checked value.
- The same account menu is available on desktop and mobile, with RTL-aware anchor positioning.
- Responsive rail gaps increase with the reduced number of destinations; short desktop viewports compact the rail without a dedicated scrollbar.
- The client portal remains reachable on both desktop and mobile without occupying the primary navigation rail.
- Existing search, review bell, EN/AR switching and domain routes remain unchanged.

## Verification

Run `npm run verify:shell`, or `node scripts/verify-shell-navigation.cjs` without npm dependencies. Static source checks confirm the correct IA, user controls, routes, responsive CSS and keyboard handling. The full Next.js build and in-browser visual QA require installed dependencies.


## Integrated workspace rail — Concept alignment (December 2026)

The previous visually separate white sidebar is now an **integrated icon rail** inside the same rounded StudioFlow surface. Eight primary destinations remain, without persistent labels beneath icons. On desktop, the current destination uses a high-contrast filled circle; hover and keyboard focus reveal localized tooltip labels. Every icon-only link also exposes an accessible name and `aria-current` for the active page.

The unified shell uses a tokenized outer card border, a neutral content canvas, and no internal sidebar scrolling. Spacing tightens progressively on shorter desktop windows. The existing responsive bottom navigation remains unchanged, as do the avatar-based Settings, Help and Theme controls, the desktop Client Portal action, and the English/Arabic language switch.

**Figma parity:** The `V2 / AppRail` and `V2 / ArabicAppRail` component sets were refined in place; the three screens in `11 · Final Screens v2 / Concept` now use the same integrated component. The nine expanded LTR desktop and twelve RTL desktop designs were also updated. Older exploration prototypes and all mobile frames were preserved.

To validate: `node scripts/verify-shell-navigation.cjs` and the other scripts under `scripts/`. A full `next build`, lint and browser rendering remain necessary on a workstation with installed dependencies.
