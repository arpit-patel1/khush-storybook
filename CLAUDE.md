# CLAUDE.md

## Purpose
- Storybook engine: turns kids' published Playground blog posts (Supabase `posts`) into an animated flipbook site for parents
- Single static `index.html` per kid, hosted free on GitHub Pages; no backend
- This repo = engine + **Khush's** site. Vansh's built site lives in sibling repo `../vansh-storybook` (output only)

## Live URLs (never rename/delete repos — breaks parents' links + home-screen icons)
- Khush: https://arpit-patel1.github.io/khush-storybook/
- Vansh: https://arpit-patel1.github.io/vansh-storybook/

## Commands
- `npm run build` — Khush → `./index.html` + `./manifest.webmanifest`
- `npm run build:vansh` — Vansh → `../vansh-storybook/` (also copies `.nojekyll`, `robots.txt`)
- Generic: `node scripts/build.mjs <author> [outDir]`
- Deploy: commit + `git push` in the output repo; Pages updates in ~1 min
- Data source: `../network-element-ai/.env.local` (`NEXT_PUBLIC_SUPABASE_URL` + publishable key; reads published posts only). Override with `ENV_FILE=...`

## Layout
- `authors/<kid>.mjs` — per-kid config: `AUTHOR`, `APP` (home-screen name, theme color, floaty/confetti emojis), `LIBRARY` (title/subtitle), `SAGAS` (books), optional `COMING_SOON`, `FIXUPS`
- `scripts/build.mjs` — fetch posts by author name → markdown (marked, raw HTML escaped) → bake JSON into template
- `src/template.html` — whole app (CSS + JS): library shelf → book contents → page-flip reader; hash routes `#/`, `#/book/<sagaId>`, `#/read/<postId>/<page>`
- `index.html`, `manifest.webmanifest` — **generated**, don't hand-edit
- `icon-{180,192,512}.png` — home-screen icons (per output repo)

## Book config (`SAGAS` entries)
- `kind`: `saga` (Chapter + 🔥 cliffhanger card), `anthology` (Episode), `collection` (Story + "favorite part?" card)
- `parts[].chapters`: `[exact post title, emoji]` in reading order; `bonus: true` part = unnumbered bonus stories
- Titles must match Supabase exactly (incl. emojis); missing/unpublished posts are skipped with a ⚠️ warning
- `colors`: 3-stop cover gradient; `cast` (optional): heroes/villains name lists + `labels`, counted by mention
- `FIXUPS`: build-time text fixes for AI glitches (e.g. stray CJK); blog posts themselves stay untouched

## Adding content
- New chapter: append title to the right part in `authors/<kid>.mjs` → build → push
- New book: add `SAGAS` entry (remove matching `COMING_SOON` item) → build → push
- New kid: copy `authors/vansh.mjs`, set `AUTHOR.userName` = Supabase `users.name`, create `../<kid>-storybook` repo, add `build:<kid>` script, generate icons, enable Pages (`gh api -X POST repos/<owner>/<repo>/pages -f "source[branch]=main" -f "source[path]=/"`)

## Gotchas
- Posts use CRLF; build normalizes before stripping leading `#`/`##` title line
- Build syntax-checks the page script (`new Function`) and fails on errors — keep it
- Python edits to template: section markers like `/* ---------- Cover */` exist in both CSS and JS — anchor after `<script>`
- iOS ignores SVG/emoji favicons: home-screen icon needs PNG `apple-touch-icon` with **relative** path (project pages live under `/<repo>/`). Icons rendered from an HTML square via Playwright `page.setContent` + screenshot (file:// renders blank)
- Repos are public; `noindex` meta + `robots.txt` only discourage search engines
- No admin comments in books (parents' view)
- Local preview: `python3 -m http.server <port> --bind 127.0.0.1` (localhost can time out first load)
- Reading progress stored in parents' `localStorage` key `khush-storybook:v1` (keyed by post UUID, shared across kids' sites on same origin)
