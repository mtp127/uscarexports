---
name: site-kickoff
description: Start a new client website (EmDash + Astro on Cloudflare Workers) by interviewing the user to define scope, then writing PROJECT.md, OWNER-DECISIONS.md, AGENTS.md and DESIGN.md and the first owner email. Use when the user says "new website", "new site for <business>", "kickoff", "scope a site", "start a project", or when a site repo has no PROJECT.md.
---

# Site kickoff: define scope by interview

Every costly mistake on the last build (altertx.com) traced back to something nobody settled before the first branch: the deadline, environment names, how the agent gets access, who decides what, and the merge rules. This skill settles them by asking, and writes the answers down where every later session reads them.

**Output** (in the site repo root): `PROJECT.md`, `OWNER-DECISIONS.md`, `AGENTS.md`, `DESIGN.md`, plus a plain-text owner email listing only the questions the owner alone can answer. Templates are in `templates/` next to this file.

## Rules for the interview

- Use AskUserQuestion, at most 4 questions per call, with concrete options and a recommended default first. Open-ended facts (names, URLs, dates) go in one short plain-text message instead.
- **Never fill a gap with a guess.** "Don't know yet" is a valid answer. Record it under *Open questions* with who must answer (user or owner).
- Before asking, check what you can find yourself (existing repo, old website, Google Business profile, `wrangler whoami`, `gh repo view`). Ask the user to confirm instead of asking cold. Ask the owner only what only the owner can answer.
- Skip a round if the user already answered it in their first message. Don't ask twice.
- After each round, say in one line what you recorded.
- Rounds 1–3 are required before any code. You can do rounds 4–6 the same day, after the repo exists.

## Round 1: Project, deadline, definition of done

Ask:
1. Business name, what it does, service area, current website (if any), and the canonical domain.
2. **Is there a demo or launch date? Who will be in the room?** (Rule 1 from the lessons. The Dec 15 demo surfaced only after an hour had been lost.)
3. What has to be true for the first milestone to count as done? Write it as checkable items ("reviews, photos *and* testimonial videos live on production"), not a feeling.
4. Starter: always `npm create emdash@latest`. Don't ask, and don't copy a previous site repo. Earlier repos are references only: read them for the day-one infrastructure fixes.

## Round 2: People and decision rights

Default roles: **user** (runs the build, the agent's principal) and **owner** (the business owner/client). Confirm or edit this table:

| Decision | Decides | How it's recorded |
|---|---|---|
| Logo, wordmark, fonts, colors | Owner, in writing, after seeing a preview | OWNER-DECISIONS.md |
| Any published figure or claim (rating, review count, years, warranty, insurance, license, cities, prices) | Owner, in writing | OWNER-DECISIONS.md |
| Page structure, URLs, content model | User | PROJECT.md |
| What counts as done for a milestone | User | PROJECT.md › Milestones |
| First run of any production write | User go-ahead each time | chat + PR body |
| Merging PRs | User (or the PRs the user names) | PROJECT.md › Git |

Also ask: the owner's name and preferred channel (email by default, plain text, pasteable). Does the owner want to see brand previews themselves? (Default yes. On the last build the *user* approved a palette and the owner later reversed it.)

## Round 3: Environments, accounts, access, git

Check first (`gh auth status`, `wrangler whoami`, `git config user.name`), then ask the user to confirm:

1. **Environment names and URLs.** `local` (http://localhost:4321), `preview` (PR preview URLs from Workers Builds, if any), `production` (`<worker>.<account>.workers.dev` until the domain moves). Use only these three words from now on, in every doc and brief. If there is no staging, say so in PROJECT.md.
2. GitHub org/repo, default branch, and git identity for this machine.
3. Cloudflare account ID. It goes into PROJECT.md and AGENTS.md, and every wrangler command is prefixed with `CLOUDFLARE_ACCOUNT_ID=…`. Worker name. It **must equal the Workers Builds project name**.
4. Domain: where DNS points today, and when (if ever) it moves. Admin passkeys are bound to the hostname, so a move means re-registering them.
5. **Agent access to the CMS:** `bunx emdash login --url <production>`. This prints a device code, the user approves it in the admin, and the token lands in `~/.config/emdash/auth.json`. The token never goes in chat. List the device-bound steps the user must do: creating the admin passkey. Write this into AGENTS.md now.
6. Merge protocol: who merges, and that "ready to merge" is said once with nothing pushed afterwards. The user tends to merge within minutes of a PR opening.
7. Secrets list (email sending, encryption keys) and where they live.

## Round 4: Site scope

1. Pages. Offer the usual set as a multi-select: home, services (+ one page per service), projects/gallery (+ per project), reviews, about, FAQ, contact/estimate form, service areas, legal pages. Record the URL for each.
2. Content model: collections and their key fields (default: `pages`, `services`, `projects`, `reviews`, `site_profile`; menus `primary`, footer menus).
3. Content sources: old website (check provenance, because stock or template photos are excluded), Google reviews, Google Maps photos (signed-in scraping needs the user's rules and sign-out proof), the owner's media folder, testimonial videos.
4. Form: fields, where submissions are stored, and who gets the notification email.
5. Hard "never publish" items known now.

## Round 5: Design inputs

1. Reference: an owner design artifact, a site they like, or a screenshot. If there is one, **enumerate every difference from the starter before building**. That list is the scope.
2. Locked brand assets: logo files (resize, never recolor), colors, fonts. Mark each as *owner-confirmed* or *pending owner*.
3. **The reviewer's screens:** which widths do the user and owner actually look at? Default check set: 390, ~1440, ~2000, 3840px.
4. Must-keep features the user has asked for (e.g. "hero carousel"). These go in PROJECT.md › Must keep, so a later design note can't silently remove them.

## Round 6: Media and privacy (only if there is customer media)

1. Where the originals are. They must live **outside the repo tree**.
2. The owner's rules: children, house numbers, license plates, crew faces, client consent. Default rule: remove when a person is the subject, blur when the problem is a small detail in a photo of the work.
3. Then follow the `site-media-privacy` skill when the work starts.

## After the interview

1. Copy the templates into the repo and fill them in. Leave every unknown visibly marked `OPEN (owner)` / `OPEN (user)`, never invented.
2. Draft the owner email (plain text, no markdown, pasteable) containing only the owner-only open questions, each answerable in one line. Show it to the user. Do **not** send it.
3. Propose milestones with "done when" checks and dates working back from the deadline. The user confirms them.
4. Scaffold with `npm create emdash@latest` in the repo root. Never copy a previous site repo. Then apply the infrastructure fixes listed in `site-launch` › "Day-one infrastructure" (look at a previous repo such as `~/projects/work/alter-construction` for how each was done, but copy nothing from it: no `.env`, `data.db`, `.wrangler/`, seed content or IDs).
5. Copy the workflow skills into the new repo so every session (including the Mac app's Code tab) loads them: `"/Users/mtp/projects/work/webdesign workflow/install.sh" <repo>`. Commit `.claude/skills/`.
6. First commit on a branch, PR, and say what is committed / pushed / open.
7. End with the kickoff checklist from PROJECT.md showing each item ticked or open.

From then on, every session starts with `site-status`.
