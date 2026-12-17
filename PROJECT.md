# US car exports: project

The scope and working agreement for this site. Every session reads this first (`site-status`). Update it in the same PR as any change to scope, environments or decisions. Unknowns are marked `OPEN (owner)` or `OPEN (user)`, never guessed.

## Snapshot

| | |
|---|---|
| Business | Sole operator who buys cars in the US and supplies them to car dealers in Israel (B2B). No brand name yet. Where he is based, which US sources he buys from: OPEN (owner) |
| Goal of the site | Move dealer inquiries off WhatsApp and onto an inquiry form, like the estimate form on alter-construction |
| Language | Hebrew only, right-to-left. No English version |
| Canonical domain | Proposed `uscarexports.com` (unregistered as of 2026-12-17, ~$10–11/yr). Not bought. Owner approval and the account that will own it: OPEN (owner) |
| Owner | Name: OPEN (user). The user talks to him directly and relays questions and answers (he works only on WhatsApp) |
| User (runs the build) | mtp127 |
| Deadline | ASAP. No demo meeting; the owner reviews from a link once one exists |
| Current milestone | 1, Hebrew landing page + inquiry form UI (local) |

### Domain notes (2026-12-17)

| Domain | Status |
|---|---|
| uscarexports.com | Unregistered, normal price |
| uscarexport.com | Parked on GoDaddy, $1,999 or $100/mo lease. Visitors who drop the "s" land there |
| usautoexports.com | Parked on GoDaddy, $1,488 or make an offer (registered 2025-06 at Dynadot by a reseller) |
| usacarexport.com | Parked on GoDaddy, $999 |
| uscarsexport.com, usacarexports.com, uscarexporter.com, usvehicleexports.com, usdealerexport.com, uscarsource.com | Unregistered |

## Environments

Use only these words in docs, PRs and briefs.

| Name | URL | Notes |
|---|---|---|
| local | http://localhost:4321 | Admin `/_emdash/admin`. Stop the dev server during build/typecheck/deploy |
| preview | none yet | |
| production | none yet | Will be `uscarexports.<account>.workers.dev`, then the domain, once the owner's Cloudflare account exists |

There is no staging environment. Until milestone 2, all work is **local only**.

## Accounts and IDs

| Thing | Value |
|---|---|
| GitHub repo | `mtp127/uscarexports` (`git@github.com:mtp127/uscarexports.git`), **public**, default branch `main`. Moves to the owner's own GitHub account later: OPEN (user) |
| Git identity | `mtp127 <mtp127@users.noreply.github.com>` (repo-local git config) |
| Cloudflare account | None yet. A new account for the owner is to be created: OPEN (user/owner). Never use the AlterTX, Majestic or personal accounts this machine's wrangler login can see |
| Worker name | `uscarexports` (in `cloudflare.config.ts`; must equal the Workers Builds project name) |
| D1 | `DB` → `uscarexports` (no ID yet) |
| R2 | `MEDIA` → `uscarexports-media` |
| Durable Object | `EMDASH_ROOMS` → `EmDashRoom` |
| Email | Notification address for inquiries: OPEN (owner) |
| Secrets (set by hand, never move with the Worker) | `EMDASH_ENCRYPTION_KEY` (local `.env`, gitignored). Email sender settings when the form backend lands |

Config is `cloudflare.config.ts` (the `cf` CLI), not `wrangler.jsonc`. Deploy script: `astro build && cf deploy --prebuilt`.

## Access

- **Agent → CMS:** none needed until production exists. Then `bunx emdash login --url <production>`; the user approves the device code; tokens never appear in chat.
- **Device-bound steps the user does:** create the admin passkey on production once it exists. Passkeys are per hostname, so moving to `uscarexports.com` needs a new passkey.
- **Accounts the user creates:** the owner's GitHub account and Cloudflare account (the agent never creates accounts or enters passwords).

## Decision rights

| Decision | Decides | Recorded in |
|---|---|---|
| Logo, wordmark, fonts, colors, business name | Owner, after seeing a preview, relayed by the user | OWNER-DECISIONS.md |
| Domain name and who owns it | Owner, relayed by the user | OWNER-DECISIONS.md |
| Published figures/claims (years, cars shipped, dealers served, prices, timelines, licenses) | Owner, relayed by the user | OWNER-DECISIONS.md |
| Form fields the owner needs to quote a dealer | Owner | OWNER-DECISIONS.md |
| Page structure, URLs, content model | User | this file |
| What counts as done | User | Milestones below |
| First run of each production write | User go-ahead | PR body |
| Buying the domain, creating accounts | User, with the owner | chat |

## Git and merge protocol

- One branch + PR per change. Nothing goes straight to `main` (the initial scaffold commit is the only exception).
- The user merges.
- "Ready to merge" is said once. Nothing is pushed to that PR afterwards.
- The repo is public: no owner phone numbers, emails or addresses go in it until the owner has confirmed they are public business contacts.

## Scope

### Pages

| Page | URL | Purpose | Main components | Content source | Status |
|---|---|---|---|---|---|
| Home (landing) | `/` | Explain the service to Israeli dealers, lead to the inquiry form | Hero (navy, owner photo slot), why the US (`#why`), how it works (`#how`), FAQ (`#faq`), inquiry form (`#inquiry`) | Draft copy + owner slots until the owner answers | Built locally (milestone 1); redesigned in direction A ("navy trust") 2026-12-17 |
| Inquiry sent / error | `/?sent=1#inquiry`, `/?error=…#inquiry` (states on the same page) | Confirmation or error in Hebrew | Form status message | | Built locally (milestone 1) |
| 404 | any unknown URL | Hebrew not-found page | | | Built locally |
| Privacy / terms | `/privacy` | Required once the form stores personal data | Text | OPEN (owner: legal entity) | Milestone 2 |

The template's demo `/pricing` and `/contact` pages and all Halden demo content are removed from the seed. Draft Hebrew copy is recorded in OWNER-DECISIONS.md › Owner content as *draft, pending owner*.

### Must keep

- Hebrew, right-to-left, everywhere (asked 2026-12-17).
- The inquiry form is the main call to action. WhatsApp is not the primary path (the point of the site is to move off it). Whether a WhatsApp link appears at all: OPEN (owner).

### Content model

The marketing template authors everything as blocks inside `pages`. Keep that. Form submissions go in a D1 table `inquiries` (not a CMS collection), following alter-construction's `estimate_requests` pattern (milestone 2).

### Inquiry form

UI built in milestone 1 (`src/components/blocks/Inquiry.astro`, fields in `src/utils/inquiry.ts`; the endpoint validates only and stores nothing). Storage and notification in milestone 2, following alter-construction `src/pages/api/estimate.ts`: POST → origin check + honeypot → validate → insert into D1 → notify by email, fail-open.

Provisional fields until the owner answers (all labels in Hebrew):

| Field | Required | Notes |
|---|---|---|
| Dealership / company name | yes | |
| Contact name | yes | |
| Phone | yes | Israeli format |
| Email | OPEN (owner) | Does he answer by email at all? |
| Vehicles wanted (make, model, year range) | yes | |
| Quantity | no | |
| Budget per vehicle | OPEN (owner) | |
| Timeline | no | |
| Message | no | |

Notification goes to: OPEN (owner).

### Never publish

- Anything not confirmed by the owner in OWNER-DECISIONS.md: years in business, cars exported, dealers served, prices, fees, delivery times, licenses.
- Stock or template photos. The template's demo photos are removed; a missing photo shows as an empty slot.
- The owner's personal phone or WhatsApp number, unless he confirms it is public.

## Design inputs

- Reference: none yet. OPEN (owner: sites he likes).
- Visual direction: A, "navy trust" (clean B2B, light only), chosen by the user 2026-12-17 from three directions; pending owner (OWNER-DECISIONS.md). The direction mockups are a private Claude artifact, not in the repo.
- Brand assets: none. Fonts must support Hebrew (currently IBM Plex Sans Hebrew); the template's Inter and Instrument Serif do not have Hebrew glyphs.
- Reviewer screens: 390, 1440, 2000, 3840px (default; the owner will mostly look on his phone, so 390 first).

## Media and privacy

- No media yet. If he sends photos of cars or shipments: originals outside the repo, follow `site-media-privacy` (license plates and VINs get blurred).

## Milestones

| # | Milestone | Date | Done when (checkable) | Status |
|---|---|---|---|---|
| 1 | Hebrew landing page + inquiry form UI | ASAP | On local: `/` is Hebrew and RTL with `dir="rtl" lang="he"`; no Halden/English demo text or demo photos remain anywhere in the seed; hero, how it works and FAQ sections exist (owner text, or marked owner slots); the inquiry form shows every field above with Hebrew labels and Hebrew validation messages; checked at 390/1440/2000/3840 | open |
| 2 | Form works + production | after owner answers and accounts exist | Owner's GitHub and Cloudflare accounts exist; site deployed to production; a test inquiry lands in D1 and the notification arrives at the owner's address; privacy page live | open |
| 3 | Launch on domain | after owner approves the domain | Domain bought in the owner's account; site served on it; admin passkey re-registered; owner has seen and approved the site | open |

## Open questions

| Question | Who answers | Asked (date, channel) | Answer |
|---|---|---|---|
| Owner's name | user | | |
| All items in the owner question list | owner (via user) | | |
| Who creates the owner's GitHub and Cloudflare accounts, and with which email | user + owner | | |
| Does the repo move to the owner's GitHub, or stay under mtp127 with access for him | user | | |

## Kickoff checklist

- [x] Deadline and audience known (ASAP, no meeting; Israeli dealers, Hebrew)
- [x] Environments named with URLs (local only; production pending accounts)
- [ ] Agent access path working (device login): not needed until production
- [x] Decision rights agreed; OWNER-DECISIONS.md created
- [x] Git: branch + PR, the user merges, identity set
- [ ] Account pinned; bindings listed; Worker name = build project; secrets listed — no Cloudflare account yet
- [x] Media outside the repo (no media yet)
- [x] Generated `emdash-env.d.ts` committed
- [x] Reviewer screen sizes known (default)
- [x] Day-one infrastructure in place (see `site-launch`): `src/worker.ts` sets `Cache-Control: no-cache` on HTML and strips `Server-Timing`. No `routeRules`/edge cache yet (add public routes only when production exists; never `/api` or `/_emdash`)
