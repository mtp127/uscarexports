# Design

The visual system for the US car exports site (domain pending). It is **direction A, "navy trust"**: clean B2B, light, calm, clear steps and plenty of white space. The user chose it on 2026-12-17 from three directions; it is pending the owner's confirmation (OWNER-DECISIONS.md). The source of truth is `src/styles/theme.css` (palette and fonts the owner may change) and `src/styles/tokens.css` (structure). This file explains the intent so new sections stay consistent. If the code and this file disagree, fix whichever is wrong **in the same PR**.

## Principles

- **Hebrew first, right-to-left.** `<html lang="he" dir="rtl">`. Use logical CSS properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `border-block-start`, `text-align: start`), never `left`/`right`, and no physical four-value shorthands with unequal sides. Arrows are mirrored. Numbers, phone numbers, VINs and model names stay LTR inside RTL text (`<bdi>` or `dir="ltr"`).
- **One clear next step:** the inquiry form ("שליחת פנייה", wording pending owner). Every band leads to it; WhatsApp is not the main call to action.
- **Speaks to dealers.** Plain, specific, business to business. No consumer superlatives.
- **Real photos only.** A missing photo shows as a marked owner slot, never stock.
- **Legible and accessible.** WCAG 2.1 AA contrast (measured below), targets at least 44px, one `h1` per page, visible keyboard focus, form errors announced and written in Hebrew.
- **Claims only the owner has confirmed** (OWNER-DECISIONS.md). Draft copy is marked "(טיוטה, ממתין לבעלים)" on the page.

## Color

Light mode only. Set in `src/styles/theme.css` (unlayered, beats the `tokens.css` defaults).

| Token | Value | Use |
|---|---|---|
| `--color-night` | `#0B2545` | Hero band, inquiry card header, footer |
| `--color-night-raised` | `#12355B` | Owner slot on navy, footer divider |
| `--color-night-line` | `#5B7AA6` | Outlined button and owner-slot border on navy |
| `--color-on-night` | `#FFFFFF` | Headlines and text on navy |
| `--color-on-night-muted` | `#D3DEEE` | Leads, footer links on navy |
| `--color-on-night-eyebrow` | `#9FB8DC` | Eyebrow and footer headings on navy |
| `--color-brand` | `#1D4ED8` | Primary buttons, eyebrows, step markers, focus ring |
| `--color-brand-strong` | `#1E40AF` | Primary button hover |
| `--color-text` | `#0F1B2D` | Body text and headlines on light |
| `--color-text-secondary` | `#46566B` | Leads, descriptions, nav links |
| `--color-muted` | `#556579` | Field hints, the 404 number |
| `--color-bg`, `--color-surface` | `#FFFFFF` | Page, cards, inputs |
| `--color-sunken` | `#F3F6FA` | "How it works" band, "why" cards, owner slots on light |
| `--color-tint` | `#E8EEF7` | Inquiry band |
| `--color-border` | `#D5DEE9` | Header hairline, card and FAQ outlines (decorative) |
| `--color-border-strong` | `#7A8AA0` | Input borders, secondary button outline |
| `--color-danger` / `--color-danger-bg` | `#B91C1C` / `#FDECEC` | Required star, invalid field, error message |
| `--color-success` / `--color-success-bg` | `#14532D` / `#E7F5EC` | "Sent" message |

### Contrast (measured 2026-12-17, WCAG relative luminance)

| Text / element | Background | Ratio | Needs |
|---|---|---|---|
| `#0F1B2D` text | `#FFFFFF` / `#F3F6FA` / `#E8EEF7` | 17.28 / 15.95 / 14.82 | 4.5 |
| `#46566B` secondary | `#FFFFFF` / `#F3F6FA` / `#E8EEF7` | 7.49 / 6.91 / 6.42 | 4.5 |
| `#556579` muted (hints) | `#FFFFFF` / `#F3F6FA` | 5.96 / 5.50 | 4.5 |
| `#1D4ED8` eyebrow | `#FFFFFF` / `#F3F6FA` / `#E8EEF7` | 6.70 / 6.18 / 5.75 | 4.5 |
| `#FFFFFF` on primary button | `#1D4ED8` / hover `#1E40AF` | 6.70 / 8.72 | 4.5 |
| `#FFFFFF` on navy | `#0B2545` / `#12355B` | 15.39 / 12.46 | 4.5 |
| `#D3DEEE` lead, footer links | `#0B2545` / `#12355B` | 11.32 / 9.17 | 4.5 |
| `#9FB8DC` eyebrow on navy | `#0B2545` | 7.59 | 4.5 |
| `#0B2545` on white button | `#FFFFFF` / hover `#E8EEF7` | 15.39 / 13.19 | 4.5 |
| `#B91C1C` danger | `#FFFFFF` / `#FDECEC` | 6.47 / 5.66 | 4.5 |
| `#14532D` sent message | `#E7F5EC` | 8.10 | 4.5 |
| `#7A8AA0` input border (non-text) | `#FFFFFF` | 3.52 | 3 |
| `#7A8AA0` owner-slot border (non-text) | `#F3F6FA` | 3.24 | 3 |
| `#5B7AA6` outline on navy (non-text) | `#0B2545` | 3.50 | 3 |
| `#1D4ED8` focus ring (non-text) | `#FFFFFF` / `#E8EEF7` | 6.70 / 5.75 | 3 |

`--color-border` (`#D5DEE9`) only outlines cards whose content already stands out; it is decorative, not a control boundary.

## Typography

Set in `astro.config.mjs` (Google Fonts, `hebrew` + `latin` subsets), pending owner:

- `--font-body`: **IBM Plex Sans Hebrew** 400/500/600/700, fallback Arial. `--font-display` follows it (`theme.css`): one family for headlines and text.
- Hero headline `--font-size-display` (34–54px), section headlines `--font-size-h2` (26–36px), both 700/600. Body 17px, line height 1.6; headlines 1.2–1.25 (Hebrew needs the room).
- `--tracking-tight` and `--tracking-snug` are 0, and so is every heading. Negative letter-spacing breaks Hebrew letterforms.
- No italic: Hebrew has none.

## Layout and spacing

- `.container`: `min(100% − 2 × 20px, 1200px)`, centred. Every band's content sits in it.
- **Bands** (`.band`, `Base.astro`): each home block is a full-width band padded by `--section-space` (56–96px). Backgrounds: `.band--night` (hero), plain white (why, FAQ), `.band--sunken` (how it works), `.band--tint` (inquiry). Structure comes from these alternating backgrounds, cards and white space; the only rules are the header hairline and the footer divider.
- Radii: 8px buttons and inputs, 12px cards and owner slots, 14px the inquiry card.
- Header height 72px, sticky; anchors land 16px below it.

| Width | `/` containers (left/right) | Inquiry card | `/404` | Overflow | Checked |
|---|---|---|---|---|---|
| 390 | 20 / 370 (350px) on every band, header and footer | 350px, one column | 20 / 370 | 0 | 2026-12-17 |
| 1440 | 120 / 1320 (1200px) | 310 / 1130 (820px), two columns | 120 / 1320 | 0 | 2026-12-17 |
| 2000 | 400 / 1600 | 590 / 1410 | 400 / 1600 | 0 | 2026-12-17 |
| 3840 | 1320 / 2520; bands run full width | 1510 / 2330 | 1320 / 2520 | 0 | 2026-12-17 |

390 is checked first: the owner and most dealers will open the link on a phone. Measured with `getBoundingClientRect()`. No interactive element is under 44px at any of these widths (header links, menu button, phone menu items 48px, buttons 44–52px, inputs 48px, FAQ rows 56px, footer links 44px).

## Components

| Component | File | Rendered on | Look |
|---|---|---|---|
| Header | `src/layouts/Base.astro` | every page | White bar, hairline below, wordmark at the start, links, blue "שליחת פנייה" button. At 960px and below the links move into a dropdown behind a 44px menu button |
| Hero (`marketing_hero`) | `src/components/blocks/Hero.astro` | `/` | Navy band. Eyebrow, `h1`, lead, white primary button + outlined secondary. Side by side with the owner's photo, or a marked owner slot until he sends one. `centered` drops the media column |
| Why the US (`marketing_features`) | `src/components/blocks/Features.astro` | `/#why` | White band, three sunken cards with a blue icon |
| How it works (`marketing_features`, `numbered` on) | `src/components/blocks/Features.astro` | `/#how` | Sunken band, white step cards with a blue top edge and a navy number circle. Rendered as an `<ol>` |
| FAQ (`marketing_faq`) | `src/components/blocks/FAQ.astro` | `/#faq` | White band, intro column + outlined accordion rows (56px), one open at a time |
| Inquiry form (`marketing_inquiry`) | `src/components/blocks/Inquiry.astro`; fields, limits and timeline options in `src/utils/inquiry.ts` | `/#inquiry` | Tint band, white card with a navy header (the section `h2`), two columns (one under 640px) |
| Footer | `src/layouts/Base.astro` | every page | Navy band: wordmark + tagline, the `footer_company` menu, © line, and the owner slot "שם העסק ופרטי קשר: ממתינים לבעלים" |
| 404 | `src/pages/404.astro` | any unknown URL | White page, large muted "404", two buttons |
| Owner slot (`.owner-slot`) | `Base.astro` | hero | Dashed 2px border, tinted fill, a short Hebrew label saying what goes there |

Buttons (`Base.astro`): `.btn` / `.btn-primary` (blue), `.btn-secondary` (white, outlined), `.btn-light` (white on navy), `.btn-outline-night` (outlined on navy); `.btn-sm` 44px, `.btn` 44px, `.btn-lg` 52px.

Focus: a 3px `--color-brand` outline with 2px offset on light backgrounds, white on navy (`.band--night`, the footer, `.btn-light`). Inputs show a blue border and a 3px ring.

**Sharing rule:** every block is rendered through `MarketingBlocks.astro`; a page never copies a block's markup. The inquiry form exists once: add it to another page as a `marketing_inquiry` block. "Why" and "how it works" are the same Features block; the `numbered` field switches the step look. Unused template blocks (pricing, logos, stats, testimonials, split, CTA, contact, text) stay available in the editor and pick up these tokens, but are not restyled or checked: check one at the four widths before using it.

### Inquiry form

- Labels above fields, required fields marked with a red `*` (and the browser `required` attribute). Inputs 48px.
- Phone and email inputs are `dir="ltr"` and aligned to the end, so numbers read correctly in the RTL form. The example year range in the vehicles hint is kept on one line.
- Validation messages are Hebrew (`setCustomValidity`): checked 2026-12-17, an empty submit stops on the first field with «שדה חובה».
- The endpoint redirects to `/?sent=1#inquiry` (green "הפנייה נשלחה." box, form hidden) or `/?error=<reason>#inquiry` (red box above the fields); the message takes focus once the page has loaded. Checked 2026-12-17: `?error=invalid` from a short phone number sent past the browser check, and `?sent=1` from a valid submission. The endpoint still stores nothing (milestone 2).
- Honeypot field `company_website`, visually hidden.

## Brand assets

None yet. The header and footer show the site title "US Car Exports" (placeholder, DRAFT_4) in IBM Plex Sans Hebrew 700. Logo: resize, never recolor.

## Negative rules

- **No dark mode.** No `light-dark()`, no `color-scheme: dark`, no `:root.dark` rules, no theme switcher or theme cookie.
- **No stock photos**, not even as placeholders. A missing photo is an `.owner-slot`. The direction mockups used none either.
- No English UI text (buttons, labels, errors, footer) on public pages. Admin-only empty states in `index.astro`/`PageView.astro` stay English.
- No "Powered by" line in the footer.
- No physical `left`/`right` in new CSS.
- No template demo content (Halden) or demo photos.
- No negative letter-spacing on Hebrew text.
- No fonts without Hebrew glyphs (Inter, Instrument Serif and the like).
- No SaaS devices from the template: floating glass header, giant footer wordmark, glows, frosted chips.
- WhatsApp is never the primary button.

## Known gaps

- `lightningcss` is still a dev dependency; nothing uses it since the `light-dark()` build exception was removed.
- The hero's entrance animation (`.rise`) starts from transparent and blurred; under `prefers-reduced-motion: reduce` it is switched off.

## Adding something new

1. Reuse an existing block, band or class before writing new CSS.
2. Use tokens. Use logical properties.
3. List every page the change renders on and check each at 390, 1440, 2000 and 3840, in RTL.
4. Measure any new color pair and add it to the contrast table.
5. Update this file in the same PR.
