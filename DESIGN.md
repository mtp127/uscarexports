# Design

The visual system for the US car exports site (domain pending). The source of truth is `src/styles/tokens.css` and `src/styles/theme.css` (from the EmDash marketing template); this file explains the intent so new sections stay consistent. If the two disagree, fix whichever is wrong **in the same PR**.

## Principles

- **Hebrew first, right-to-left.** `<html lang="he" dir="rtl">`. Use logical CSS properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`), never `left`/`right`. Icons that point a direction (arrows) are mirrored. Numbers, phone numbers, VINs and model names stay LTR inside RTL text (`<bdi>` or `dir="ltr"` on the element).
- **One clear next step:** the inquiry form ("שליחת פנייה" — wording OPEN until the owner approves copy). WhatsApp is not the main call to action.
- **Speaks to dealers.** Plain, specific, business-to-business. No consumer superlatives.
- **Real photos only.** A missing photo shows as an empty slot, never stock. The template's demo photos are removed.
- **Legible and accessible.** WCAG 2.1 AA contrast, targets at least 44px tall, one `h1` per page, visible keyboard focus, form errors announced and written in Hebrew.
- **Claims only the owner has confirmed** (OWNER-DECISIONS.md).

## Color

Template defaults (light and dark, footer switcher) until the owner chooses. Measure every text/background pair and write the ratio here.

| Token | Value (light / dark) | Use | Contrast on `--color-surface` (light / dark) |
|---|---|---|---|
| `--color-danger` | #dc2626 / #f87171 | Required-field star, invalid field border, form error message | 4.83:1 / 6.48:1 |
| `--color-muted` | #78716c / #8f8982 | Field hints | 4.80:1 / 5.18:1 |

## Typography

Provisional, pending owner (set in `astro.config.mjs`, Hebrew + Latin subsets):

- `--font-body`: **Heebo** 400/500/600/700.
- `--font-display`: **Frank Ruhl Libre** 400/500 (hero and section headlines, the wordmark). No italic: Hebrew has none.
- `--tracking-tight` and `--tracking-snug` are 0. Negative letter-spacing breaks Hebrew letterforms.

The template's Inter and Instrument Serif have no Hebrew glyphs and must not come back.

## Layout and spacing

| Width | Container | Checked |
|---|---|---|
| 390 | 342px (24px gutters); form card 342px, one column | 2026-12-17 |
| ~1440 | 1200px; form card 760px, two columns | 2026-12-17 |
| ~2000 | 1200px, centered | 2026-12-17 |
| 3840 | 1200px, centered (the template's max; owner may want wider) | 2026-12-17 |

390 is checked first: the owner and most dealers will open the link on a phone.

## Components

| Component | File | Rendered on |
|---|---|---|
| Hero (`marketing_hero`, centered, no photo) | `src/components/blocks/Hero.astro` | `/` |
| How it works (`marketing_features`) | `src/components/blocks/Features.astro` | `/#how` |
| FAQ (`marketing_faq`) | `src/components/blocks/FAQ.astro` | `/#faq` |
| Inquiry form (`marketing_inquiry`) | `src/components/blocks/Inquiry.astro`; fields, limits and timeline options in `src/utils/inquiry.ts` | `/#inquiry` |
| Header, footer, 404 | `src/layouts/Base.astro`, `src/pages/404.astro` | every page |

Every block is rendered through `MarketingBlocks.astro`; a page never copies a block's markup. The inquiry form exists once: add it to another page as a `marketing_inquiry` block, never as a copy. Unused template blocks (pricing, logos, stats, testimonials, split, CTA, contact, text) stay available in the editor.

### Inquiry form

- Labels above fields, required fields marked with a red `*` (and the browser `required` attribute). Inputs at least 48px tall.
- Phone and email inputs are `dir="ltr"` and aligned to the end (right), so numbers read correctly in the RTL form.
- Validation messages are Hebrew (`setCustomValidity`); the browser's own follow its UI language.
- After submit the endpoint redirects to `/?sent=1#inquiry` or `/?error=<reason>#inquiry`; the status message takes focus once the page has loaded. Sent hides the form.
- Honeypot field `company_website`, visually hidden.

## Brand assets

None yet. Logo: resize, never recolor. Wordmark text and font: owner decision.

## Negative rules

- No English UI text (buttons, labels, errors, footer) on public pages. Admin-only empty states in `index.astro`/`PageView.astro` stay English (only signed-in admins see them).
- No "Powered by" line in the footer.
- No physical `left`/`right` in new CSS.
- No template demo content (Halden) or demo photos.
- No negative letter-spacing on Hebrew text.

## Known gaps

- Template header/footer controls are under 44px: header button 40px, menu button 40px, header links 23px, theme switcher buttons 28px. Not changed yet.

## Adding something new

1. Reuse an existing block or class before writing new CSS.
2. Use tokens. Use logical properties.
3. List every page the change renders on and check each at the reviewer widths, in RTL.
4. Update this file in the same PR.
