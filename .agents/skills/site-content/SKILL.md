---
name: site-content
description: Change or import CMS content on an EmDash site on production, and keep seed and local in sync. Covers agent access by device login, the production-to-seed-to-local runbook, idempotent imports of photos, reviews and videos, owner content slots, and drafting owner question emails. Use for "update prod", "upload photos", "import reviews", "add a service", "change the text on", "ask the owner", "owner email", "FAQ answers", or when production is missing content.
---

# Site content

Content lives in production D1/R2. A deploy never changes it, and `seed/seed.json` only applies to an empty database.

## Access (least action from the user)

1. Check the state: `curl -s <production>/_emdash/api/setup/status`
   - `needsSetup: true, step: admin`: the user creates the admin passkey at `<production>/_emdash/admin/setup` in their own everyday browser. Don't assume Chrome; ask which browser they use. Never register a passkey or insert user/token rows yourself.
   - Passkey refused → check that `emdash()` in `astro.config.mjs` has no `siteUrl` (the rpId must match the host serving the admin).
2. Agent login: `bunx emdash login --url <production>`. Show the user the device code. They approve it in the admin, and the token is stored in `~/.config/emdash/auth.json`. Touch only this site's entry, because the file holds other sites' tokens too. The OAuth token expires; any CLI command refreshes it.
3. If an import script needs a personal access token, mint a short-lived one with the user's approval, pass it as an env var, and delete it after. **Never ask for a token in chat. Never show a placeholder (`ec_pat_...`) the user could paste literally.** Commands that need a secret read it from a file or a prompt.
4. If you find a better access path mid-task, update AGENTS.md and the repo skill **in the same PR**. A stale skill cost an hour on demo day.

Note: Python's default user agent gets a 403 from production. `schema add-field` sometimes fails with "Request object already used"; retry it.

## Runbook for every content change

1. **Production:** dry run → summary → the user's go-ahead (the first time each kind of write runs) → real run → verify with `?cb=$RANDOM`.
2. **Seed mirror:** the same change in `seed/seed.json`, by PR, so a fresh database doesn't bring back what was removed ("remove - don't unpublish. we don't need garbage" also meant removing it from the seed).
3. **Local:** apply it to local D1, or refresh the local mirror of production.
4. **Say explicitly:** "The next deploy will not carry this; it's already live in the CMS."

Fix the source, not the symptom. Wrong wording in data gets fixed in the data, never with a render-time rewrite.

## Local mirror of production

Keep a script (`scripts/mirror-prod.mjs`) that pulls production content into local D1/R2, so UI work can be checked against real content. "The local database has no X, so I couldn't check" is not an acceptable PR caveat. If the script doesn't exist yet, write it the first time you need it.

## Imports

- Idempotent: update by slug, dedupe media by hash, publish only when the live version differs. A second run changes nothing.
- `--dry-run` on every script. Dry-run against production **before** the deadline day, not during it.
- Expect to extend the importer for each new media type or field (WebP parsing, `schema:write` vs `schema:manage`, existing gallery fields). Budget time for that.
- Report counts from the script output, plus what you verified on the live pages.

## Owner content

- **Never invent owner content**: FAQ answers, warranty, payment terms, cities, ratings, counts, insurance, years in business, bios. Use the owner's words verbatim from OWNER-DECISIONS.md, referenced by ID (e.g. `OWNER_3` in `src/lib/faq.ts`).
- Gaps render as a dashed "Owner to provide" slot controlled by `SHOW_OWNER_SLOTS` in `src/lib/site.ts`, so every gap is visible and can be switched off at launch.
- Cost and timeline questions route to the estimate form, not to invented numbers.
- No stock images. A missing photo renders as the hatched slot. Check the provenance of old-site photos (file names reveal stock packs and other contractors' templates).

## Owner emails

- Ask only what only the owner can answer. Answer everything you can from the evidence first (match frames to photos, rooms across sets), and drop those questions.
- **Plain text, pasteable, no markdown.** Number the questions so each can be answered in one line. No pre-filled answers.
- **Every claim in the email must match what was checked.** Re-check before sending ("without a visible loss in quality" and "every room still has a before and an after" were both overclaims).
- Show the draft to the user. Don't send it unless asked.
- When answers arrive, put them verbatim in OWNER-DECISIONS.md, then apply them through this runbook.

## Video testimonials

Propose before building: write a short doc (hosting: Stream vs R2 vs YouTube; captions; posters; no autoplay; privacy of spoken names) and get a yes. If a deadline is near, ask whether the videos are part of "done" before recommending deferral.
