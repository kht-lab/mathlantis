# Mathlantis

A maths practice game for secondary students: sail between islands, answer multiple-choice questions, and earn stars, coins and levels.

- **Live site:** https://play.mathlantis.workers.dev
- **Test site** (invented students only): https://mathlantis-test.mathlantis.workers.dev
- **Old address:** https://kht-lab.github.io/mathlantis/ only shows "We moved!"

## Privacy rule

This repository is public. It holds code, question generators and pictures only.
**Never commit student data or secrets**: no names, emails, classes, scores, exports, keys, or screenshots showing any of these. Student data lives only in the Cloudflare D1 database.

## Branches

| Branch | What it is |
|---|---|
| `cloudflare` | Where all work happens. Every push updates the test site |
| `live` | The site students use. Push `cloudflare` to `live` only after the teacher approves |
| `main` | Only the "We moved!" page of the old address |

## Folders

| Path | What it holds |
|---|---|
| `index.html` | The first page: sign-in, then loads the app |
| `app/app.js`, `app/config.js` | Sign-in, screen scaling, loading a sea; public settings and the list of seas |
| `app/shell/` | Everything around the seas: top bar, Home, Ranks, Shop, Progress, Settings, Teacher page, Word Scrolls. `page.html` is the list of parts, in order, with what each one is; `js/` and `css/` hold one file per page. The build joins them into `app/shell.html`. The `js/` files are pieces of one big function, so they share names and cannot run alone; the order in `page.html` matters |
| `app/pics/` | Pictures, in folders: `finn`, `boss` (Guardian, Kraken, trophy), `shop` (avatars, frames, name plates), `question`, `icon` (and logo), `words` (Word Scrolls), `map` (islands, boat, mist, stone numbers), `background`, `effect`. Every picture has a key in `pics.js` (and in the same list in `app/shell/js/pictures.js`) |
| `app/fx/`, `app/fonts/` | Effects (with their licences), maths fonts |
| `seas/core.html` | The engine all seas share |
| `seas/*.html` | One file per sea, with only its own parts (`harbour.html` is the blank page behind Home) |
| `backend/Code.gs` | The game rules (XP, coins, stars, Kraken). The build turns it into the server; it is no longer pasted into Apps Script |
| `cloudflare/` | The server, the database tables (`schema.sql`), the easy-to-read lists (`views.sql`) and the tests |
| `art/` | Scripts that draw the small pictures |
| `sw.js`, `manifest.webmanifest`, `icons/` | The home-screen app |

## Releasing

1. Work on `cloudflare`, run `npm test` inside `cloudflare/`, then push. The test site updates by itself.
2. The teacher tries the test site.
3. After approval, push `cloudflare` to `live`.

## Old versions

Removed files stay in the git history: `next/` (the GitHub test version, until 24 Dec 2026) and `legacy/` (the first Apps Script version, before 2 Dec 2026).
