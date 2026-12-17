---
name: site-launch
description: Infrastructure, launch and migration checklists for an EmDash + Astro site on Cloudflare Workers. Covers day-one infrastructure (cache headers, account pinning, Worker name), pre-launch checks, the domain move with passkeys, and moving to a new GitHub repo or Cloudflare account verified by function. Use for "set up infrastructure", "launch", "go live", "move the domain", "migrate", "new Cloudflare account", "new repo", or "is it ready for the demo".
---

# Launch, infrastructure and migrations

## Day-one infrastructure (put this in place at kickoff)

- `wrangler.jsonc` `name` **equals the Workers Builds project name**, or builds fail.
- Every wrangler command is prefixed with `CLOUDFLARE_ACCOUNT_ID=<id>`, because wrangler can see several accounts. Check that every created resource is in that account before committing its ID.
- All binding IDs are listed in PROJECT.md › Accounts. Local D1 state is keyed by `database_id`, so changing it resets everyone's local database. Say so in the PR.
- **Cache:** `routeRules` lists public routes only (`maxAge: 300, swr: 86400`). Never list `/contact`, `/api` or `/_emdash`. In `src/worker.ts`, set `Cache-Control: no-cache` on HTML responses that have none, so browsers revalidate while the edge follows `Cloudflare-CDN-Cache-Control`. Without this, pages from different deploys link to different CSS and the layout "jumps between pages". Also strip `Server-Timing` outside dev.
- `emdash()` has **no `siteUrl`**, because passkeys bind to the host serving the admin.
- `bun run deploy` order: typecheck and build **before** remote D1 migrations.
- Generated `emdash-env.d.ts`: commit it.
- Media folders: outside the repo (or ignored from the first commit).
- Secrets are listed in PROJECT.md. They're set by hand per account and never move with the Worker.

## "Is it ready for the demo/launch?"

Answer only against the milestone's **done when** list in PROJECT.md, item by item, with evidence. Ask the user if the list is unclear. "You're ready for the demo" was wrong because the user's definition included the testimonial videos.

## Pre-launch checklist

- [ ] Every milestone "done when" item verified on production with `?cb=$RANDOM`
- [ ] `SHOW_OWNER_SLOTS = false`, or every slot filled; no "Owner to provide" visible
- [ ] Every published claim traced to OWNER-DECISIONS.md; no stock photos
- [ ] Every page type loads at 390 / 1440 / 2000 / 3840px
- [ ] Form: real submission arrives by email and is stored; test row deleted
- [ ] SEO: titles, descriptions, one `h1`, JSON-LD (LocalBusiness/GeneralContractor, FAQPage from the same text), `sitemap.xml`, `robots.txt`, `llms.txt`, canonical domain
- [ ] Redirects from the old site's URLs (legacy paths in `src/lib/site.ts`)
- [ ] Production menus in D1 match the seed (menus don't ship with deploys)
- [ ] Media privacy report complete; audio caveats noted
- [ ] Lighthouse/Core Web Vitals pass (`web-perf` skill)
- [ ] Docs current: AGENTS.md, README, PROJECT.md, repo skills

## Domain move

1. Add the custom domain to the Worker. DNS changes need the user's explicit go-ahead.
2. **Passkeys are per hostname.** The user registers a new admin passkey on the new domain; the workers.dev one won't work there.
3. Email sending: verify the sender domain in the account.
4. Re-run the pre-launch checks on the new domain with `?cb=`.
5. Update PROJECT.md environments, AGENTS.md and every doc that names the URL, in one PR.

## Repo or account migration

In order: repo → push unmerged branches as PRs → rename the Worker to match the build project → recreate KV/D1/R2 in the new account and re-point the IDs → copy data → secrets by hand → docs in the same PR.

- D1: `wrangler d1 export` fails on FTS5 tables, so export table by table. **Diff the table list** between source and target (runtime tables like `_emdash_rate_limits` and `_emdash_404_log` were missed once, and sign-in broke at the demo).
- R2: copy the objects and compare counts and a hash sample.
- **Verify by function, not by counts:** sign in to the admin, load every page type, submit the form, play a video. `wrangler tail` while doing it.
- Expect the admin passkey to need re-registering on the new hostname. Back up user rows before any admin reset, and let the user choose from the options.
- The migration PR also updates AGENTS.md, README, PROJECT.md and the repo skills. Without those, it's not finished.

## Diagnosing "my change isn't live"

1. Was it merged, and is its commit an ancestor of the default branch?
2. Did the Workers Build finish?
3. Fetch with `?cb=$RANDOM` in a fresh tab or with curl. The edge serves stale pages for up to a day, and browsers cache heuristically.
4. Content change? Deploys don't carry content (`site-content`).
