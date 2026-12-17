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

Template defaults until the owner chooses. Measure every text/background pair and write the ratio here once colors are set.

| Token | Value | Use | Contrast on white |
|---|---|---|---|

## Typography

The template's Inter and Instrument Serif have **no Hebrew glyphs**. Replace them with a Hebrew-capable Google font (candidates: Heebo, Assistant, Rubik, Noto Sans Hebrew; Frank Ruhl Libre for display). The choice is the owner's after a preview: pending owner.

## Layout and spacing

| Width | Container | Checked |
|---|---|---|
| 390 | | |
| ~1440 | | |
| ~2000 | | |
| 3840 | | |

390 is checked first: the owner and most dealers will open the link on a phone.

## Components

| Component | File | Rendered on |
|---|---|---|
| Marketing blocks (hero, features, FAQ, CTA…) | `src/components/blocks/*` via `MarketingBlocks.astro` | `/` |
| Inquiry form | (to add, milestone 1) | `/` |

## Brand assets

None yet. Logo: resize, never recolor. Wordmark text and font: owner decision.

## Negative rules

- No English UI text (buttons, labels, errors, footer) on public pages.
- No physical `left`/`right` in new CSS.
- No template demo content (Halden) or demo photos.

## Adding something new

1. Reuse an existing block or class before writing new CSS.
2. Use tokens. Use logical properties.
3. List every page the change renders on and check each at the reviewer widths, in RTL.
4. Update this file in the same PR.
