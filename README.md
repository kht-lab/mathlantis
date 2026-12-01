# Mathlantis

A maths learning game for secondary students: sail between islands, answer multiple-choice questions, earn stars, coins and levels.

- Front end: this repository, served by GitHub Pages.
- Back end: Google Apps Script + Google Sheet (not in this repository).

## Privacy rule

This repository is public. It holds code, question generators and pictures only.
**Never commit student data**: no names, emails, classes, scores, sheet exports or screenshots of them.
All student data stays in the Google Sheet.

## Files (Mathlantis 2.0)
- `index.html` + `app/app.js`: the app. Sign in with Google, then load the Shell and one page.
- `app/config.js`: public settings (back-end URL, Client ID, which seas are on this site).
- `app/shell.html`: top bar, tabs, Harbour, shop, ranks, progress, settings.
- `app/pics/`: pictures (logo, Finn, map, avatars, frames).
- `seas/`: one file per sea (`harbour.html` is the Harbour).
- `sw.js`, `manifest.webmanifest`, `icons/`: home-screen app. Change `VERSION` in `sw.js` on every release.
- `backend/Code.gs`: copy of the Apps Script back end (paste into Apps Script; no secrets inside).
- `legacy/`: the old Apps Script files, for reference.
