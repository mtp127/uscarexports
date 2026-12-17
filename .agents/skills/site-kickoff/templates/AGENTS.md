# <Business name> (<domain>)

<One paragraph: what the business is, and that the site is EmDash CMS (Astro SSR) on Cloudflare Workers with D1 (content, form submissions), KV (sessions), R2 (media) and static assets. Production is the `<worker>` Worker in account `<id>`, deployed by Workers Builds on merges to `<default branch>` of `<org/repo>`.>

Read `PROJECT.md` (scope, environments, decision rights, milestones) and `OWNER-DECISIONS.md` before changing anything. Read `DESIGN.md` before UI work.

## Commands

```bash
bun install
bunx emdash dev --types     # local dev server; admin at /_emdash/admin
bun run typecheck
bun run build
```

Prefix every wrangler command with `CLOUDFLARE_ACCOUNT_ID=<id>`. Stop the dev server before build/typecheck/deploy and restart it after (it 500s on a stale Vite cache).

## Access

- CMS: `bunx emdash login --url <production>`. The user approves the device code, and the token is stored in `~/.config/emdash/auth.json`. Never ask for a token in chat, and never print a placeholder like `ec_pat_...` the user might paste.
- The user creates admin passkeys (device- and hostname-bound). Never pin `siteUrl` in the `emdash()` config.

## Key files

| File | Purpose |
|---|---|
| `astro.config.mjs` | EmDash integration, `routeRules` (cached public routes only; never `/contact`, `/api`, `/_emdash`) |
| `wrangler.jsonc` | Worker name (= Workers Builds project) and bindings |
| `src/worker.ts` | Entry: edge-cache guard, browser revalidation for HTML |
| `seed/seed.json` | Schema + starting content. Applies only to an EMPTY database |
| `src/styles/site.css` | Design tokens and components (DESIGN.md explains them) |
| `src/lib/site.ts` | Fallback business facts, `SHOW_OWNER_SLOTS` |

## Rules

- Server-rendered pages (`output: "server"`). No `getStaticPaths()` for CMS content. Call `Astro.cache.set(cacheHint)` on pages that query content.
- `entry.id` is the slug; `entry.data.id` is the ULID.
- Production D1 is canonical once seeded. A content change goes to production, then is mirrored into `seed/seed.json` by PR, then into local (`site-content`).
- One branch + PR per change; follow `site-change` for every change.
- Never publish a figure or brand change that isn't in OWNER-DECISIONS.md. Never use stock photos.
- Check production with `?cb=<random>` before debugging a "missing" change.

## This machine

- zsh: `ls` is eza (use `command ls`), `cp` is interactive, `$b:r` is a filename modifier (quote branch names). Count in Python, not `ls | wc`.
- No `timeout`, no ImageMagick, no SVG renderer; ffmpeg may lack `drawtext` and WebP.
- Smooth scrolling breaks screenshots, so use `scrollTo({behavior: "instant"})`.

## Business facts

<phone, email, address, service area: owner-confirmed only>
