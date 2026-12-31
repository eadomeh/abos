# ABOS-OPS-004 — Cinematic ABOS Landing Revision

**Status:** IN REVIEW — REVIEW BRANCH ONLY; MERGE REQUIRES EXPLICIT USER APPROVAL

## Goal

Revise the public ABOS landing page using the user's attached references: restore a cinematic dark/colorful direction inspired by Shorthand, use the reference headline “Every part of your business. Finally connected.”, combine the green ABOS mark with the gradient mark, and replace the generic laptop cards with an ABOS desktop-workspace product animation showing WhatsApp → context → business action.

## Current state / evidence

- Current branch: `arena/1e83a5db-abos`; PR #7 is open and unmerged.
- The previous revision used a light lavender landing page and the headline “Your business, in motion.”
- The attached ABOS reference contains the requested headline and a green stylized ABOS mark.
- The attached Shorthand reference shows a dark cosmic hero and an editor-style visual demonstration.
- The authenticated workspace uses a dark sidebar/top bar and dashboard cards; its theme must remain unchanged.

## Scope

- Public landing components under `src/components/landing/`, `src/components/LandingPage.tsx`, scoped landing CSS, shared landing button/input primitives, `public/abos-mark.svg`, and `index.html`.
- Task/evidence packets for this revision.
- The shared ABOS mark asset may update the logo in the workspace, but no workspace layout, theme, data, or behavior changes are allowed.

## Non-goals

- No direct `main` work, merge, production deploy, or forced push.
- No Supabase, database, authentication logic, tenant, or workspace data changes.
- No claim that the illustrative product film is a live customer conversation or real business metric.
- No new animation or media dependency.

## Requirements

- Use a dark cinematic hero with vibrant violet, cyan, emerald, and warm accents; avoid an entirely flat black page by including light platform/content sections.
- Use the exact reference headline and supporting ABOS operating-system copy.
- Remove the previous “Your business, in motion” / “ABOS in motion” messaging.
- Combine the green stylized A and gradient ribbon/orbit into one coherent ABOS mark.
- Build a responsive laptop/editor-style product film with ABOS sidebar, top bar, dashboard/inbox context, visible animated arrows, playback control, and reduced-motion fallback.
- Keep and improve the WhatsApp demo with illustrative labeling and working thread/playback controls.
- Preserve sign-up, login, navigation, Ask ABOS, and mobile menu behavior.

## Acceptance criteria

- [x] Reference headline replaces the previous hero headline.
- [x] Combined ABOS mark is used in public branding and favicon.
- [x] Dark/colorful and light sections create a balanced Shorthand-inspired composition.
- [x] Laptop product film shows WhatsApp, customer context, and business action with arrows.
- [x] WhatsApp demo remains interactive and clearly illustrative.
- [x] Typecheck, source lint, build, render smoke tests, and diff review pass.
- [x] Explicit user approval is required before merging to `main`; approval has not been given.

## Review notes

- Implementation commit: `fce5679e6c8d13e0a0b1db29ee23f049ed2c5c96`.
- Evidence: `.abos/evidence/2026-12-29-ABOS-OPS-004-cinematic-landing.md`.
- Visual browser review remains pending because no browser executable is available. The protected Vercel preview is not claimed as publicly accessible.
- The product film and WhatsApp demo are illustrative; neither is a live customer conversation or a source of real business metrics.

## Validation commands

```bash
npm run typecheck
npx eslint src
npm run build
```

## Rollback

Revert this revision on `arena/1e83a5db-abos` or restore commit `90e92b117ff290769f713d18e5220ebd4b4c8c97`. No database or production rollback is required because those systems are unchanged.
