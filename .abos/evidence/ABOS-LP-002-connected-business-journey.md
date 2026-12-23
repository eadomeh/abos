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
- Status: VISUALLY ACCEPTED BY PRODUCT OWNER. The owner confirmed the preview looks good.
- Application commit: `f8435b612c19d3305aa06069a7bbdae742090e5e`.
- Checkpoint HEAD: `a69f35909868ffad61e651ac7749cf6408020214`.
- Preview: https://abos-7ge5xc18l-eadomeh.vercel.app
- Deployment: `dpl_CZZT1d3NBwVmRYiHCDJTkyz3WeCZ`. State: READY.
- Viewport, keyboard, and Lighthouse coverage was not re-run for this acceptance note.
- Preview deployment is recorded after push, in the closeout below if this file is updated.

## Closeout

- Feature commit: `f8435b612c19d3305aa06069a7bbdae742090e5e`
- Branch: `feature/landing-page-redesign`
- `main` still `1139d93dc9cf374166659db1e920047461f2de0e`
- GitHub deployment `8788903707`, environment Preview, state success, created 2026-12-23T11:08:59Z
- Preview URL from that deployment status: `https://abos-7ge5xc18l-eadomeh.vercel.app`
- Vercel inspector linked by the commit status: `https://vercel.com/eadomeh/abos/CZZT1d3NBwVmRYiHCDJTkyz3WeCZ`
- The preview URL returned HTTP 302 to Vercel SSO from this environment. The page was not opened. READY is taken from the GitHub deployment status (`success` / "Deployment has completed"), not from a visual check.
- Production `https://abos-tau.vercel.app` was not deployed by this task. A header check still showed `last-modified: Mon, 21 Dec 2026 22:21:34 GMT`.

This closeout commit only records the above. It does not change application code.
