# ABOS-LP-001 evidence

## Built

- Scoped tokens on `.abos-marketing` only. Body, workspace, and shared button styles were not retargeted.
- Nav is a light sticky bar. Sign in still calls `onLogin` or `openAuth("signin")`. Get started calls `openAuth("signup")`. Escape closes the mobile menu and returns focus to the menu button.
- Hero copy matches the brief. Explore the platform scrolls to `#showcase`.
- Command centre shows an inbox, customer context, and safe operational statuses, labelled illustrative. Controls inside it are not buttons.
- A paper-to-night gradient sits between the hero and the existing dark showcase.

## Preview record added during LP-002

Owner brief named this deployment as the matching LP-001 preview:

- Commit: `046080028e86f1a4a76cb795e91f0f0c0445ba4a`
- Deployment: `dpl_9ErhK6JDUmzrsbmAVrs3LhtjGE1u`
- Deployment URL: `https://abos-hld7k1h99-eadomeh.vercel.app`
- Status claimed in the brief: READY
- Date claimed in the brief: 2026-12-22

Independently checked on 2026-12-23:

- GitHub has that commit on `feature/landing-page-redesign`. The message is `feat(landing): set the editorial design system and command-centre hero`.
- The preview URL responds from Vercel with HTTP 302 to Vercel SSO. The HTML was not readable from this environment, so READY was not re-confirmed through the Vercel API (no Vercel credentials).
- `https://abos-tau.vercel.app` returned HTTP 200. Its `last-modified` header was Mon, 21 Dec 2026 22:21:34 GMT, which is before the LP-001 commit. That is not a visual production test.
- No screenshot or Lighthouse run of LP-001 was made in this session.
