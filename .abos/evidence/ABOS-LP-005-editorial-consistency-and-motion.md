# ABOS-LP-005 evidence

## Motion

`CinematicShowcase` was inspected and left in place. It remains a GSAP seven-scene product demonstration with pause, replay, reduced-motion fallback, and off-screen pause. No second animation library was added. No section-to-section motion was added beyond the existing page.

Future cinematic film: a later milestone can record the real ABOS workspace using the same illustrative records already in the landing samples. It must not show live traffic, settled payments, or confirmed stock.

## Unused files

`NetworkSection`, `ProblemSection`, `AfricaMap`, `AgentConsole`, and `LiveRail` are still in the repo. They are not imported by `LandingPage.tsx`. They were not deleted because other files still reference the map and console inside `network-section.tsx`.

## LP-005A browser QA

Date: 2026-12-24. Tool: Playwright Chromium 131, headless.

The preview `https://abos-ozjcvssf5-eadomeh.vercel.app` redirects to Vercel login (`vercel.com/login?next=/sso-api`). It was not tested. Results below are from a local production build of `76035e5`, then a rebuild after the two fixes. This is not a phone and not the deployed preview.

### Viewports

Widths 1440, 1280, 1024, 768, 430, 390, and 360. At every width:

- `documentElement.scrollWidth` matched the viewport. Horizontal overflow was 0.
- No `h1`/`h2`/`h3`/`p`/`button`/`li` box crossed the viewport.
- `#system` had four steps: Capture, Context, Prepare, Confirm.
- Step and vision text did not overflow its own box.
- Vision headline rendered: “An operating system for the work, not another chatbot.”
- No duplicate ids.
- No page errors and no failed network requests on the landing load.

### Interactions

At 390×844:

- Inbox was visible and the thread pane was hidden.
- Selecting Tunde opened the thread. Copy included the illustrative label and “Hi, do you have the black sneakers in 43?”
- Back to inbox restored the inbox and hid the thread.
- With `prefers-reduced-motion: reduce`, the conversations section still showed the inbox and sample names.

Vision “Continue to get started” scrolled `#get-started` into view at 1440, 390, and 360.

Resources scrolled `#system` to about 80px from the top at 1440, 390, and 360 after the menu-close fix. Loading `/#system` landed the section at about 81px.

### Defects fixed

1. Mobile nav scrolled while the drawer was still open, so `#system` finished about 242px above the viewport. Scroll now happens after the drawer closes.
2. A fresh `/#system` load did not scroll, because the section was not in the document yet. The landing page now scrolls to the hash after the first paint.
3. The get-started Sign up control had a transparent focus outline. Landing CSS now draws a 2px emerald outline. Measured after Tab: `solid 2px rgb(8, 127, 91)`.

### Not claimed

Owner visual acceptance is still open. This is not WCAG certification. The Vercel preview `dpl_5hbWMLRgeUsFpdF76p7a1MWuXR9a` does not include these fixes until a new preview is deployed.
