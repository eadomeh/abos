# ABOS-LP-007 — Cinematic product film

**Status:** IMPLEMENTED, not visually accepted

- Branch: `feature/landing-page-redesign`
- Start: `73ae13ed01b6db8a2e6e5cb83020c7012559bdce`
- Production `main` must stay `1139d93dc9cf374166659db1e920047461f2de0e`

## What this is

An in-browser illustrative film in the old `#showcase` slot. It is not a screen recording.

The workspace pages load live Supabase rows for the signed-in business. There is no sanitized demo tenant in this environment, so those pages were not mounted and nothing was recorded.

The film uses the real module names — Conversations, Customers, Products, Orders, Tasks — and the same Ikeja enquiry as the journey. Stock, the draft, the transfer claim, and delivery stay unconfirmed. No message, order, or payment is sent.

Duration is 7 × 3.5s = 24.5s. Playback is paused until Play. It pauses off-screen and when the tab is hidden, and resumes only if the visitor had started it. Reduced motion shows the seven chapters as text and does not build a timeline.

## Showreel decision

`CinematicShowcase` is no longer rendered. A second large showreel would repeat this story. The source file is still in the repo. `#showcase` stays on the film so the nav and the hero button still land here.

## Excluded

No video file. No workspace style edits. No Supabase, `main`, or production changes.
