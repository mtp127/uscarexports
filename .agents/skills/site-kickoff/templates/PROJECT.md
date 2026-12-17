# <Business name>: project

The scope and working agreement for this site. Every session reads this first (`site-status`). Update it in the same PR as any change to scope, environments or decisions. Unknowns are marked `OPEN (owner)` or `OPEN (user)`, never guessed.

## Snapshot

| | |
|---|---|
| Business | <name, what it does, service area> |
| Canonical domain | <https://example.com> (DNS today points at: <host>) |
| Owner | <name>, prefers <email, plain text> |
| User (runs the build) | <name> |
| Deadline | <demo/launch date and time, who is in the room> |
| Current milestone | <name>, see Milestones |

## Environments

Use only these words in docs, PRs and briefs.

| Name | URL | Notes |
|---|---|---|
| local | http://localhost:4321 | Admin `/_emdash/admin`. Dev server must be stopped during build/typecheck/deploy |
| preview | <PR preview URL pattern, or "none"> | |
| production | <https://worker.account.workers.dev> | Deployed by Workers Builds on merge to `<default branch>` |

There is <no> staging environment.

## Accounts and IDs

| Thing | Value |
|---|---|
| GitHub repo | <org/repo>, default branch `<master>` |
| Git identity | <name> |
| Cloudflare account | `CLOUDFLARE_ACCOUNT_ID=<id>` (prefix every wrangler command) |
| Worker name | `<name>` (must equal the Workers Builds project name) |
| D1 | `DB` → `<database_name>` / `<id>` |
| R2 | `MEDIA` → `<bucket>` |
| KV | `SESSION` → `<id>` |
| Email | `EMAIL` binding, sender `<address>`, notify `<address>` |
| Secrets (set by hand, never move with the Worker) | <list> |

## Access

- **Agent → CMS:** `bunx emdash login --url <production>`. The user approves the device code in the admin, and the token is stored in `~/.config/emdash/auth.json` (touch only this site's entry). Tokens never appear in chat.
- **Device-bound steps the user does:** create the admin passkey at `<production>/_emdash/admin/setup`. Passkeys are per hostname, so a new hostname needs a new passkey.
- Short-lived API tokens (only if a script needs one): minted with the user's approval, deleted after use.

## Decision rights

| Decision | Decides | Recorded in |
|---|---|---|
| Logo, wordmark, fonts, colors | Owner, in writing, after seeing a preview | OWNER-DECISIONS.md |
| Published figures/claims (rating, counts, years, warranty, insurance, cities, prices) | Owner, in writing | OWNER-DECISIONS.md |
| Page structure, URLs, content model | User | this file |
| What counts as done | User | Milestones below |
| First run of each production write | User go-ahead | PR body |

## Git and merge protocol

- One branch + PR per change. Nothing goes straight to `<default branch>`.
- Merges: <the user merges / the agent may merge PRs the user names>.
- "Ready to merge" is said once. Nothing is pushed to that PR afterwards. New work goes in a new PR, or the agent says "this goes into #N, hold the merge" first.
- Deploy only from `<default branch>` (Workers Builds). Never deploy from a preview or feature checkout.

## Scope

### Pages

| Page | URL | Purpose | Main components | Content source | Status |
|---|---|---|---|---|---|
| Home | `/` | | | | |

### Must keep

Features the user explicitly asked for. A design note never removes them without a yes.

- <e.g. hero carousel with planner chips (asked <date>)>

### Content model

| Collection | Key fields | Notes |
|---|---|---|
| pages | slug, sections (JSON) | |

### Content sources

| Source | What | Provenance checked | Status |
|---|---|---|---|

### Never publish

- Anything not confirmed by the owner in OWNER-DECISIONS.md: ratings, counts, years, insurance, warranty.
- Stock or template photos. A missing photo shows as an empty slot.

## Design inputs

- Reference: <artifact / site / none>. Difference list: <link to issue or section>
- Brand assets: <logo files, colors, fonts>, each marked owner-confirmed / pending
- Reviewer screens: 390, 1440, 2000, 3840px <adjust>

## Media and privacy

- Originals: `<path outside the repo>`, archive only. Web copies: `<path>`.
- Owner rules: <children / house numbers / plates / crew / consent>
- Remove vs blur: remove when a person is the subject; blur when it is a small detail in a photo of the work.

## Milestones

| # | Milestone | Date | Done when (checkable) | Status |
|---|---|---|---|---|
| 1 | | | | |

## Open questions

| Question | Who answers | Asked (date, channel) | Answer |
|---|---|---|---|

## Kickoff checklist

- [ ] Deadline and audience known
- [ ] Environments named with URLs
- [ ] Agent access path working (device login), device-bound steps listed
- [ ] Decision rights agreed; OWNER-DECISIONS.md created
- [ ] Git: branch + PR, who merges, identity set
- [ ] Account pinned; bindings listed; Worker name = build project; secrets listed
- [ ] Media outside the repo; generated files (`emdash-env.d.ts`) committed or ignored
- [ ] Reviewer screen sizes known
- [ ] Day-one infrastructure in place (see `site-launch`)
