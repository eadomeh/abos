# ABOS-OPS-003 — Colorful ABOS Landing Experience

**Status:** READY FOR USER REVIEW — NOT MERGED

## Goal

Build a polished, light-color, motion-led public ABOS landing page with a new brand mark, an operating-flow laptop animation, and an improved WhatsApp demonstration. Review through the current Arena branch; do not merge to `main` without explicit approval.

## Current state / evidence

- Current review branch: `arena/1e83a5db-abos`, based on `main` at `1139d93dc9cf374166659db1e920047461f2de0e`.
- Existing landing is dark and composed of nav, hero, live rail, features, Africa network, conversations, thinking, problem, and vision sections.
- Existing WhatsApp demo is in `src/components/landing/whatsapp-thread.tsx` and uses illustrative local thread data.
- Existing logo is `public/abos-mark.svg`, rendered by `src/components/landing/abos-mark.tsx`.
- Custom `onyx`, `charcoal`, `signal`, `harmattan`, and WhatsApp token classes are not used by the authenticated workspace pages. The workspace uses `.abos-bg` and standard Tailwind colors.

## Scope

- Public landing composition and landing components under `src/components/landing/`.
- Landing-only `src/components/ui/button.tsx` and `src/components/ui/input.tsx` primitives used by the auth modal.
- `public/abos-mark.svg`, `index.html`, scoped landing CSS, and this task/evidence packet.
- No database, Supabase functions, authentication logic, or tenant/data-access changes.

## Non-goals

- No direct `main` work, no production merge, no forced push, and no deployment without review.
- Do not redesign the authenticated workspace or change its dark theme.
- Do not add credentials, secrets, business facts, or live chat claims.
- Do not add a new animation dependency; use existing React, SVG, CSS, and browser motion APIs.

## Requirements

- Preserve existing sign-up, login, auth-modal, and Ask ABOS interactions.
- Replace the logo with an original gradient ABOS mark and update the favicon.
- Use a light lavender/white canvas with indigo, violet, cyan, and warm accent colors; no dark landing canvas.
- Include responsive scroll reveals, a sticky/scroll-driven operating story, and reduced-motion fallbacks.
- Include a laptop mockup with a visible animated arrow/flow explaining message → context → action.
- Keep and improve the WhatsApp demo with selectable illustrative threads, playback control, product context, and a clear demo label.
- Keep changes coherent and verify typecheck, lint, and production build.

## Acceptance criteria

- [x] Landing renders on the current review branch with a new light visual identity.
- [x] New ABOS logo is used in navigation/hero/footer and favicon.
- [x] Laptop operation animation and arrow flow are present and responsive.
- [x] WhatsApp demo remains interactive and clearly labeled illustrative.
- [x] Reduced-motion behavior and mobile navigation remain usable.
- [x] Typecheck, source lint, build, render smoke tests, and diff review pass; full-repo lint has documented pre-existing Supabase errors.
- [ ] Explicit user approval is obtained before any merge to `main`.

## Validation commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Review preview

- Pull request: #7 (`https://github.com/eadomeh/abos/pull/7`), open and unmerged.
- Vercel preview: `https://abos-git-arena-1e83a5db-abos-eadomeh.vercel.app`.
- Vercel reports the deployment as ready; direct access currently requires Vercel login because the deployment is protected.

## Rollback

Revert the landing-related diff on `arena/1e83a5db-abos` or restore the base commit `1139d93dc9cf374166659db1e920047461f2de0e`. No production or database rollback is needed because neither is changed.
