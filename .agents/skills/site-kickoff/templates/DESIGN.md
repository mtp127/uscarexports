# Design

The visual system for <domain>. The source of truth is `src/styles/site.css`; this file explains the intent so new pages and components stay consistent. If the two disagree, fix whichever is wrong **in the same PR**.

## Principles

- **Real work, plainly shown.** Real photos only. A missing photo shows as the hatched slot, never stock.
- **One clear next step.** <primary CTA>, with the phone number as a secondary text link.
- **Legible and accessible.** WCAG 2.1 AA contrast, targets at least 44px tall, one `h1` per page, visible keyboard focus.
- **Claims only the owner has confirmed** (OWNER-DECISIONS.md).

## Color

| Token | Value | Use | Contrast on white |
|---|---|---|---|

Measure every text/background pair and write the ratio here. A color under 4.5:1 is for fills only, never text.

## Typography

## Layout and spacing

Breakpoints and page widths. The same container rules apply to **every** page.

| Width | Container | Checked |
|---|---|---|
| 390 | | |
| ~1440 | | |
| ~2000 | | |
| 3840 | | |

## Components

For each component: what it is, the **pages that render it**, and the sharing rule ("the homepage renders the same component, never a copy").

| Component | File | Rendered on |
|---|---|---|

## Brand assets

Logo: resize, never recolor. Wordmark case and font: owner decision (see OWNER-DECISIONS.md).

## Negative rules

Things that must never come back (e.g. "never 'Leave a review' wording").

## Adding something new

1. Reuse an existing class or component before writing new CSS.
2. Use tokens. Put styles under the matching section of `site.css`.
3. List every page the change renders on and check each at the reviewer widths.
4. Update this file in the same PR.
