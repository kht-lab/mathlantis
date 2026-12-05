# Mathlantis

A maths practice game for secondary students: sail between islands, answer multiple-choice questions, and earn stars, coins and levels.

- Front end: this repository, published with GitHub Pages (https://kht-lab.github.io/mathlantis/).
- Back end: Google Apps Script + Google Sheet (student data lives only in the Sheet).

## Privacy rule

This repository is public. It holds code, question generators and pictures only.
**Never commit student data**: no names, emails, classes, scores, Sheet exports, or screenshots showing any of these.

## Folders

| Path | What it does |
|---|---|
| `index.html` | The address students open: sign-in screen, then loads the app |
| `app/app.js` | Sign-in, canvas scaling, loads the Shell and one sea |
| `app/config.js` | Public settings: back-end URL, Client ID, which seas are on the site |
| `app/shell.html` | Top bar, Home, Ranks, Shop, Progress, Settings, Teacher page (Unlock, Progress analysis, Seas, Glossary) |
| `app/pics/` | Pictures (logo, Finn, map, avatars, name-plate frames) |
| `seas/` | One file per sea (`harbour.html` is the blank page used by Home) |
| `next/seas/core.html` | Test version only: the engine all seas share. A sea in the new form (now `next/seas/s4ch4.html`) holds only its own parts (`<!--@css-->`, `<!--@config-->`, `<!--@levels-->`, `<!--@landmarks-->`, `<!--@content-->`, `<!--@learn-->`, `<!--@tags-->`, `<!--@rounds-->`, `<!--@debug-->`); `app/app.js` puts each part in place of its `/*@SEA:name*/` line in the core |
| `next/` | Test version: new changes go here first (/mathlantis/next/), then are copied to the live site once approved. It has its own home-screen app (`next/manifest.webmanifest`, name "MX Test"); when copying `next/index.html` to the live site, keep the live `manifest.webmanifest` link and the title "Mathlantis" |
| `backend/` | Copy of the Apps Script back end (`Code.gs`, the only file in the Apps Script project) |
| `sw.js`, `manifest.webmanifest`, `icons/` | iPad home-screen app; change `VERSION` in `sw.js` on every live release |

## Updating the back end (Apps Script)

1. Open Apps Script and paste in the whole of `backend/Code.gs`. The project needs no other files.
2. Deploy → Manage deployments → choose "New version" on both deployments. The web app URL does not change.
3. The old web-app link (`/exec`) now only shows a "Mathlantis has moved" page that sends people to the new site.

## Old version

The files of the old Apps Script version were removed from the repository. They are still in the git history (commits before 2026-12-02 have a `legacy/` folder).
