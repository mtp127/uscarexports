---
name: site-change
description: The required loop for every code, UI, layout or config change on a client website. Covers restating the request, cross-page impact, checking at reviewer screen widths, DESIGN.md updates, the PR body, and after-merge checks. Use for any request like "fix", "change", "add a section", "make it look like", "wide screens", "update the header", or any PR work in a site repo.
---

# Site change loop

The user's own headline lesson: "when we make a change theres most likley a corresponding change that needs to be made in the home page." Three extra PR rounds came from checking only one page. Follow every step. If you skip one, say so in the PR body.

## 0. Before touching code

- **Read** `PROJECT.md` (Must keep, decision rights), `OWNER-DECISIONS.md` and `DESIGN.md`.
- **Removal or structure change → one-line proposal first.** If the request or a design note could be read as removing a feature, moving content to a new URL/field, or changing page structure, stop and ask: "This would remove the carousel. Yes?" or give a two-line sketch of the options ("new page listing projects, each with a pair" vs "a page per project with the pair on it"). "Let the photos lead" meant fewer words, not "remove the carousel".
- **Reference given (artifact, screenshot, site) → enumerate every difference first.** That list is the scope; show it, then build all of it ("you didnt make all the changes").
- **Ambiguous → two readings in two lines**, no guess.
- **Brand or published figure → check OWNER-DECISIONS.md.** If the user relays an owner decision, act on it and record it there as "pending owner confirmation". If it conflicts with a recorded decision, show the conflict now.

## 1. Branch

```bash
git fetch origin && git switch -c <short-topic> origin/<default>
gh pr list --state open
```

If an open PR covers the same area, the first sentence to the user is either "this goes into #N, hold the merge" or "new PR". The default is a new PR. The user merges fast; a commit pushed to an already-merged PR is lost.

## 2. Blast radius

```bash
grep -rn "<class|Component|section type>" src/ seed/
```

List **every page that renders** the component, class or section (including the homepage bands that reuse it). For each one: fix it, or write in the PR why it's exempt. If the homepage uses a copy instead of the shared component, replace the copy with the shared component.

## 3. Implement

- Reuse components and tokens. No render-time hacks over data problems; fix the data (see `site-content`).
- Content the change depends on lives in production D1. If local lacks it, refresh the local mirror rather than writing "couldn't check".

## 4. Verify

1. Stop the dev server, then `bun run typecheck && bun run build`, then restart the dev server and say so.
2. Every page from step 2 at **390, ~1440, ~2000, 3840px** (or the reviewer widths in PROJECT.md). Use `scrollTo({behavior:"instant"})` before screenshots. At large widths, **measure** container edges and widths with `getBoundingClientRect()` instead of eyeballing shrunk screenshots. A position/size table across pages proves uniformity.
3. Keyboard focus, 44px targets, contrast of any new color pair (write the ratio into DESIGN.md).
4. Forms: a real submission, then delete the test row.

## 5. Docs in the same PR

- `DESIGN.md`: the new or changed rule, which pages render the component, and the sharing rule. Add negative rules ("never 'Leave a review' wording").
- `AGENTS.md`, `PROJECT.md`, skills: if anything they say changed (URLs, commands, access). A PR that makes a doc wrong isn't finished.

## 6. PR

Body:

```
## What changed
## Pages affected
<every page from step 2: fixed / exempt (why)>
## What I checked
<widths, pages, typecheck/build, measurements>
## Not checked
## Left out / needs owner
```

When it's done, say **"Ready to merge"** once and push nothing more to it. Don't merge unless PROJECT.md or the user says you may.

Merge conflicts: merge `<default>` into the PR branch and push normally. Never force-push. **If any action is denied, report it. Don't route around it.** Only one actor merges.

Red checks: diagnose the first failure of each kind to its root cause. A red check is either a known, written-down signature or an unknown. It is never "noise".

## 7. After "merged"

1. `git fetch && git merge-base --is-ancestor <pr-head-sha> origin/<default>`. If that fails, cherry-pick the missing commits onto a new PR.
2. Wait for the Workers Builds deploy (1–4 min): `gh pr checks` / the commit status.
3. Fetch the live page(s) with `?cb=$RANDOM` and confirm the change. Only now say "live".

## 8. End every turn with

`Committed / pushed / PR #N / merged / deployed / verified live` (state which), plus *Not checked*.
