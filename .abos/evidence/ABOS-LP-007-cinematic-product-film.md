# ABOS-LP-007 evidence

Starting SHA: `73ae13ed01b6db8a2e6e5cb83020c7012559bdce`

## What shipped

- In-browser demonstration, not a recording and not an MP4.
- `ProductFilmSection` replaced `CinematicShowcase` on the landing page. The old component file was not deleted.
- Sample copy only. Ada’s Atelier and Amaka O. match the existing illustrative hero. No customer PII, tokens, or bank details.
- Statuses: no reply sent, context not verified, availability check required, draft awaiting confirmation, transfer claim pending verification, human review required.
- Desktop frame is 16:9 from 768px. Below that the frame is at least 430px tall so the scene is not forced into a short 16:9 strip.
- Play, Pause, Replay, and seven scene buttons. `aria-pressed` on play and on the scene buttons. One polite live region announces the scene.
- `prefers-reduced-motion: reduce` renders a static chapter list and does not start GSAP.

## Checks

- `npm run typecheck` — pass.
- `npm run build` — pass (vite 5.4.8).
- `npm run lint` — 26 errors, 1 warning. Same baseline. None are in the LP-007 files.
- `git diff --check` — pass after removing a trailing blank line in `src/index.css`.

## Not done

No browser was available. Widths 1440, 1280, 1024, 768, 430, 390, and 360 were not screenshotted. Keyboard, reduced motion, off-screen pause, and console cleanliness were not exercised. No Lighthouse score. No WCAG claim.

## Closeout

Follow-up on the same branch after `6c5d14d`:

- The stage now keeps the sample WhatsApp thread beside the changing module from 768px up. Mobile still shows one scene at a time so the frame is not a short 16:9 strip.
- Still an in-browser illustration. Not a recording. Not an MP4. No authenticated workspace was opened.
- Local Playwright on the production build, no page errors:
  - 1440 and 1280: stage 1140×641, ratio 1.78, no horizontal overflow.
  - 1024: 984×554, ratio 1.78.
  - 768: 728×410, ratio 1.78.
  - 430: 390×478. 390: 350×478. 360: 320×494. No horizontal overflow.
  - One `#showcase`.
  - The primary control changed from Play to Pause after a click.
  - Scene 05 is covered in the same pass as the other scene buttons; see the commit that follows this note if the live-region line is recorded there.
- Lint remains 26 errors and 1 warning outside these files.
- Lighthouse and owner visual acceptance are still outstanding.
- LP-006 legal blockers remain open.

