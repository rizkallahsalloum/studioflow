# StudioFlow v2 · Next.js Case Study Application

An editable, interactive implementation of the **StudioFlow — Final Screens v2 / Concept** design system in native Next.js App Router, React, TypeScript and SCSS Modules/BEM. Built on the November 18 StudioFlow source application rather than the earlier Halvi compatibility bundle.

## Quick start

```bash
npm install
npm run dev
# http://localhost:3000
```

Requires Node.js 20.9+ (Node 22 recommended). `npm run check` runs typecheck, lint, Vitest domain tests and production build after dependencies are installed.

## Routes and Figma coverage

| Route | Page | Mobile / Arabic RTL |
|---|---|---|
| `/` | Studio Overview: hero, metrics, delivery trend, project status, attention queue | ✓ |
| `/projects` | Project index: search, filters, delivery status and progress | ✓ |
| `/projects/[slug]` | Project Details: next milestone, task dependencies, roadmap, deliverable versions | ✓ |
| `/approvals` | Approval Center: queue, version preview, studio reminder preparation | ✓ |
| `/tasks` | Task board: To do, In progress, Blocked and Done; task creation | ✓ |
| `/calendar` | Weekly milestone calendar with navigation and synthetic milestone creation | ✓ |
| `/files` | Versioned deliverables, filters and local file preview | ✓ |
| `/clients` | Clients, studio collaborators and client reviewers | ✓ |
| `/insights` | Illustrative delivery chart, project progress, real demo counts, CSV export | ✓ |
| `/settings` | Theme, language (English/Arabic), local notification preferences, reset | ✓ |
| `/help` | Help articles and workflow onboarding | ✓ |
| `/portal` | Client portal with shared review requests | ✓ |
| `/portal/review/[id]` | Client-owned version review: approve or request changes | ✓ |
| `/portal/review/[id]/confirmation` | Version-specific decision receipt | ✓ |

Design source: [StudioFlow Figma](https://www.figma.com/design/qIpFvyidnMq50nRX8a3n6b)

- **11 · Final Screens v2 / Concept** — visual source of truth
- **13 · StudioFlow v2 / Desktop LTR** — supporting product pages
- **14 · StudioFlow v2 / Mobile LTR** — responsive pages and client journey
- **15 · StudioFlow v2 / Desktop RTL** — Arabic desktop layouts
- **16 · StudioFlow v2 / Mobile RTL** — Arabic mobile layouts and client journey
- **17 · StudioFlow v2 / Tokens & QA** — semantic design tokens and BEM mapping

## Architecture

- `src/app` — App Router entry points
- `src/components/app-shell` — shared desktop icon rail, topbar, global search, mobile bottom navigation, language and theme controls
- `src/components/ui` — shared buttons, badges, image-backed Northstar document preview and supporting primitives
- `src/features/v2` — responsive screen components, semantic record rows, charts, project workflows and client review receipt
- `src/styles/_tokens.scss` — color and spacing aliases (`--sf-*`) matching the Figma semantic naming contract
- `src/domain` — typed synthetic state, pure reducer, fixture data and local-storage demo provider
- `public/northstar/brand-guidelines-v2.png` — the supplied/generated Northstar cover image, used as an actual content image in the review preview

The UI uses SCSS Modules with BEM-like block ownership. **Tailwind is not required.** Shared semantic CSS variables are independent of the styling implementation.

## Interactions

- Sidebar and mobile navigation support every route.
- Topbar search finds actual demo projects and review records.
- English/Arabic switching updates `<html lang>` and `<html dir>` and persists locally; charts and navigation adapt to RTL.
- Light/dark themes use semantic tokens; user preference is saved in the browser.
- Create a synthetic project or task, add a milestone, toggle permitted task completion, navigate calendar weeks.
- Review selection, filter tabs, project filters, file filters and Help accordion are interactive.
- **Approval decisions are made in the client review view**, never by the studio-side Approval Center. The pure reducer enforces one decision per version; requesting changes requires at least eight characters of feedback and creates a follow-up task; approval unblocks dependent tasks but never marks the whole project delivered.
- Confirmation is a separate route displaying recorded version/reviewer/outcome.
- The Insights export creates a downloadable synthetic CSV file.

## Demo limitations

StudioFlow v2 is a **portfolio-ready local prototype**, not a production SaaS. There is no authentication, tenancy isolation, server persistence, outbound email, file storage or real client data. The `Send reminder` concept appears as *Prepare reminder* and does not actually send a message. File selection previews metadata without uploading or storing the document. These are deliberate safeguards to avoid implying backend functionality that does not exist.

All records are synthetic. The fixture's reference date is November 18, 2026. The 84% delivery trend is an **illustrative six-week series**, not a computed or claimed business outcome; adjacent counts use the actual demo state.

## Verification / limitations of this delivery

- TS and TSX files passed a TypeScript parser/transpiler syntax sweep.
- Pure domain reducer checks for approvals, rejections, task and milestone creation, and dependency transitions passed.
- Source import paths, route entry points, and local Northstar image presence were checked.
- Full `npm install`, `npm run check`, live browser testing and production deployment **were not executed** in the isolated packaging runtime because npm registry access was unavailable. Run the commands above in an online development environment to complete verification.

No GitHub repository was changed or deployment published from this deliverable. The project is packaged as a complete source ZIP for use in your existing workspace.
