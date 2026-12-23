# ABOS-LP-004 evidence

Start: `fac0a2780214f900fd88bbdb86fb525e32222598`

## Implemented

- New `BusinessContextSection` (`id="context"`) replaces `NetworkSection` on the landing page.
- `ProblemSection` is no longer rendered. The map, route animation, and AgentConsole are not mounted.
- `AfricaMap`, `MapFlights`, and `AgentConsole` files are left in the repo and are not imported by the landing page.
- Three local-state scenarios: retail, wholesale enquiry, service follow-up. Statuses stay unconfirmed. No prices, stock counts, or coverage claim.
- Platform module chip changed from "Payments" to "Payment review · inside Orders".
- New CSS uses `mkt-biz`, not `mkt-context`, so it does not override the command-centre aside.

## Checks

- typecheck: exit 0
- build: exit 0
- `git diff --check`: exit 0 before the class rename; re-run at commit time
- lint: 26 errors and 1 warning, same `supabase/functions` and `auth-modal.tsx` baseline

## Viewport

Local Playwright on the production preview, after the class rename build:

| Width | Horizontal overflow | `#network` mounted |
|---|---|---|
| 1440, 1280, 1024, 768, 430, 390, 360 | no | no |

Wholesale button set `aria-pressed` true and showed the restock enquiry. Owner visual acceptance is still outstanding. Lighthouse was not run.

## Owner acceptance, recorded in LP-005

- Status: VISUALLY ACCEPTED BY PRODUCT OWNER.
- Application commit: `4945645ac9683c9eac8bc7538640ed1c4955249a`
- Preview URL: `https://abos-2pl1m2wcz-eadomeh.vercel.app`
- Deployment: `dpl_8vRAhBxcRWaxdEANhZ3SLJbySJmj`
- Vercel state: READY
- Owner visual acceptance: confirmed

The historical check note above is unchanged. `git diff --check` was recorded as exit 0 before the class rename, with a re-run planned at commit time. This note does not claim that command was re-verified against the final LP-004 files.
