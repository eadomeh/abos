# ABOS-LP-002 evidence

## Built

- New section `src/components/landing/business-journey-section.tsx`.
- Inserted after the cinematic showcase and before the WhatsApp section.
- Hero duplicate `id="main"` removed. Hero is `id="hero"`. The outer `<main id="main">` remains the skip target.
- Journey CSS is scoped under `.abos-marketing`.
- Six stages are buttons with `aria-pressed`. Previous and Next use the same state and are disabled at the ends.
- Stage copy does not show stock, a confirmed order, a settled payment, or a promised delivery.
- Detail fade is 240ms and is not applied under `prefers-reduced-motion: reduce`.

## Checks run

- `npm run typecheck` — pass.
- `npm run build` — pass (vite 5.4.8).
- `npm run lint` — 26 errors, 1 warning. Same baseline. None are in the LP-002 files. They remain in `auth-modal.tsx` and Supabase functions.
- `git diff --check` — pass after removing a trailing blank line in `src/index.css`.

## Not done

- No browser in this environment. No screenshots at 1440, 1280, 1024, 768, 430, 390, or 360. No keyboard pass in a real browser. No Lighthouse.
- Visual acceptance is outstanding.
- Preview deployment is recorded after push, in the closeout below if this file is updated.

## Closeout

Filled in after the feature commit is pushed.
