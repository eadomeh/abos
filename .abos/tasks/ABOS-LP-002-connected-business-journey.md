# ABOS-LP-002 — Connected business journey

**Status:** VISUALLY ACCEPTED BY PRODUCT OWNER

- Branch: `feature/landing-page-redesign`
- Start: `046080028e86f1a4a76cb795e91f0f0c0445ba4a`
- `main` must stay `1139d93dc9cf374166659db1e920047461f2de0e`

## What this is

One illustrative enquiry, six connected stages, one selected demonstration panel. Local state only. No Supabase, WhatsApp send, order, or payment call.

The request is: "Hi, is the black one available, and can it come to Ikeja?"

Statuses stay unconfirmed:

- Availability check required
- Draft order · Awaiting confirmation
- Transfer claim pending verification
- Human review required

## LP-001 correction

`LandingPage.tsx` keeps the only `id="main"`. The hero is `id="hero"`. The skip link still targets `#main`.

## Placement

`BusinessJourneySection` is rendered after `CinematicShowcase` and before `WhatsappSection`. The cinematic showcase and the WhatsApp demo were not edited.

## Not in this task

Workspace, auth, Supabase, production, shared button styles, and the existing showcase and WhatsApp implementations.


## Owner visual acceptance

The product owner confirmed that the preview looks good.

- Application commit: `f8435b612c19d3305aa06069a7bbdae742090e5e`
- Branch HEAD at this checkpoint: `a69f35909868ffad61e651ac7749cf6408020214`
- Preview: https://abos-7ge5xc18l-eadomeh.vercel.app
- Deployment: `dpl_CZZT1d3NBwVmRYiHCDJTkyz3WeCZ`
- Vercel state: READY

This record does not claim that every viewport, keyboard path, Lighthouse metric, or automated browser test passed.
