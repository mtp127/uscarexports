---
name: site-delegate
description: Run several site tasks in parallel with child sessions or worktrees, and verify what they report. Covers the brief template, file ownership, one PR per task, and checking reports against GitHub and production. Use when the user says "do these in parallel", "spin up agents", "give this to codex", "delegate", "orchestrate", or hands over several independent fixes at once.
---

# Delegation and multi-session work

The shape that worked: one orchestrator, one worktree and one PR per task. Ten child sessions shipped a dozen PRs in an afternoon. What follows is what made it work and what broke it.

## Before delegating

- **Diagnose before delegating a symptom.** "give this to codex" for a failing admin setup turned out to be a one-line `siteUrl` cause. Find the cause, then decide.
- **Split by files, not by topic.** Each task owns named files; shared files (`site.css`, `DESIGN.md`) go to one task only, or get sequenced. Pages the user already approved are off limits unless that page is the task.
- Make sure the docs the brief points to are correct. A brief inherits the docs' mistakes ("ask them for the token in chat" came from a stale skill).

## Brief template

```
# Task: <one line>

## Background
<why, what the user asked, verbatim if short; link PROJECT.md / OWNER-DECISIONS.md>

## Environment
Repo <org/repo>, branch from origin/<default>, worktree <path>.
Environments: local / preview / production = <URLs> (use these words).
CLOUDFLARE_ACCOUNT_ID=<id>. CMS access: <device-login path>. Never ask for tokens in chat.

## Already decided
<decisions, with source>

## Rules
- Follow the site-change loop (blast radius, widths, DESIGN.md, PR body).
- Branch + PR; don't merge; no force-push; if an action is denied, report it, don't route around it.
- No invented owner content; no stock photos.
- Files you own: <list>. Off limits: <list>.

## Ask the user (only these)
<questions, or "none: stop and report if blocked">

## Done when
<checkable items, incl. PR open with checks green, live verification if merged>

## Report
Status (done / waiting on user / waiting on job), PR link, what changed, what I checked, not checked, open questions.
```

## While they run

- Messages to a session in the middle of a turn may not be read until the turn ends. Tell the user when a message is queued, and confirm later.
- Usage limits can cut a report short. Children write findings to a shared notes file, and the orchestrator keeps its own summaries short.

## Verify, don't trust

- A report means the turn ended, not that the work is done. Check on GitHub yourself: PR exists, mergeable, checks, diff matches the brief. Seen before: a "done" that was really "waiting on the user", and another that was "waiting for the import to finish".
- Delegated code gets reviewed: look for render-time hacks, deleted shared styles, and scope creep. Codex workers in worktrees may be unable to commit (the index lives in the main repo), in which case the orchestrator commits after review.
- Only one actor merges, and only with the user's permission.

## After an interruption

Inspect the worktree (`git -C <wt> status`, `git diff`) before restarting. Restart from `origin/<default>` with the approach named in the brief ("use the simpler cap", not the abandoned `zoom` experiment). Check GitHub and the database before saying what state things are in.
