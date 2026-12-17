---
name: site-status
description: Orient at the start of a work session on a client website. Reads PROJECT.md and OWNER-DECISIONS.md, checks git, GitHub and production state, and proposes the next steps toward the current milestone. Use when the user says "where are we", "what's next", "status", "continue the site", "resume", or at the start of any session in a site repo.
---

# Site status: where are we, what's next

Check the real state before saying anything. After an interruption, another agent may have changed things ("i let another agent see whats going on im not sure what it did").

## 1. Read

- `PROJECT.md`: deadline, current milestone and its "done when" list, open questions. If it is missing, stop and offer `site-kickoff`.
- `OWNER-DECISIONS.md`: anything pending owner confirmation.
- The latest report in any shared notes folder (`docs/`, `notes/`) from sibling sessions. Read it in full before stating what is undecided.

## 2. Check (don't trust docs alone)

```bash
git fetch --all --prune && git status -sb && git branch --show-current
git worktree list                       # leftover worktrees from interrupted sessions?
gh pr list --state open                 # open PRs, mergeable? checks?
gh pr list --state merged --limit 10
```

- Local branch: is the checkout on the default branch? Flag it if not. Never leave the user on a preview branch they might deploy from.
- Each open PR: checks green? Conflicts? Anything pushed after "ready to merge"?
- Recently merged PRs: are their head commits ancestors of `origin/<default>` (`git merge-base --is-ancestor <sha> origin/<default>`)?
- Worktrees with uncommitted changes: inspect them before anything restarts that work.
- Production: `curl -s <production>/_emdash/api/setup/status` and fetch the key pages with `?cb=$RANDOM`.

## 3. Report (short)

```
Deadline: <date> (<N days/hours>), milestone: <name>
Done:     <done-when items met, with evidence>
Not done: <items left>
Open PRs: #N <title> (checks, mergeable)
Waiting on owner: <items>   Waiting on user: <items>
Risks:    <anything blocking the deadline>
Next:     1. … 2. … 3. …  (recommendation first)
```

Rank "Next" by what the milestone needs before the deadline, not by what's interesting. If the deadline is close, say plainly what will and won't be ready, and ask the user what to cut. Never defer a deliverable on your own ("Plan only") without knowing the deadline.

## 4. Hand off to the right skill

| Work | Skill |
|---|---|
| Any code, UI or config change | `site-change` |
| CMS content, imports, owner questions/emails | `site-content` |
| Customer photos/videos | `site-media-privacy` |
| Launch, domain move, account/repo migration | `site-launch` |
| Several tasks in parallel | `site-delegate` |
