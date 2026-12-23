# ABOS global landing design system

Status: LP-001 foundation, extended by LP-002. Applies only inside `.abos-marketing`.

## Direction

Premium editorial product marketing. Warm paper, ink type, one emerald accent, violet used only for small metadata. Not the dark workspace theme.

## Tokens

- Paper `#F5F3EC`
- Surface `#FFFFFF`
- Ink `#101816`
- Muted ink `#64736D`
- Border `#E2E7E0`
- Emerald `#087F5B`
- Emerald soft `#E6F4ED`
- Night `#071310`
- Night surface `#0C211A`
- Violet `#8B7CEB`

## Type

Clash Display for headings. General Sans for interface and body. Both are already in `/public/fonts`. Hero headline uses `clamp()`.

## Layout

Content max width 1180px. Gutter 20px. Buttons are 40px pill controls. Cards use an 18–22px radius and a hairline border. No glow stacks.

## Components in LP-001

- `mkt-nav` sticky paper bar.
- `mkt-hero` split from 1024px, stacked below that.
- `mkt-console` illustrative workspace. Decorative only.

## Components in LP-002

- `mkt-journey` is the connected business journey. It sits on paper between the dark showcase and the dark WhatsApp section, with short fades back to the page ground (`#04080a`).
- Stage choice is a button group with `aria-pressed`. Previous and Next move through the same six stages and disable at the ends.
- Pending work uses a neutral status plate and violet metadata. Emerald marks the selected stage only. It is not a success state.

## Components in LP-004

- `mkt-biz` is the African business-context section. It uses paper between the dark platform section and the next dark section.
- Three scenario buttons use `aria-pressed`. The selected scenario is also readable without interaction because the first scenario is the default.
- Status chips are unconfirmed states. Emerald is selection and module labels, not success.

- The customer request stays visible beside the active stage. Availability, the order, the transfer, and delivery stay unconfirmed.

## Motion

No new animation library. A soft emerald dot is the only decorative emphasis, and it loses its ring under `prefers-reduced-motion`. The journey stage detail fades in over 240ms only when reduced motion is not requested.

## Honesty

The command centre is labelled “Illustrative workspace preview”. Statuses stay as checks, drafts, and pending verification. No revenue, stock, or settlement claims.

## Isolation

Do not put these tokens on `body`. The authenticated workspace stays on the existing onyx theme.
