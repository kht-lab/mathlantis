# Mathlantis on Cloudflare

- Rules (XP, coins, stars, Kraken) stay in `backend/Code.gs`. `build.mjs` copies them into the Worker, word for word.
- `src/gas.js` stands in for Google Sheets, `src/db.js` reads and writes D1, `src/worker.js` answers `/api`.
- Pushing to the branch `cloudflare` updates the test site (Worker `mathlantis-test`). It uses invented students only (`DEMO = "1"`).
- `npm test` plays the same made-up game on the old and the new back end and compares every answer and every table.
- A student's name and class number are kept only in `Students`. Code.gs still hands them over with every record, but `db.js` does not store them (`NOT_KEPT` in `src/gas.js`). The class stays in every record, because it decides the level.
- `schema.sql` holds the tables; `views.sql` holds easy-to-read lists (`v_students`, `v_progress`, `v_rounds`, `v_words`) for looking at the data by hand.
- Never put student data, the demo key or any secret in this repository. They live in D1 (`Props`).

The Teacher page works out its numbers on the teacher's own iPad (`client/teacher.js` runs Code.gs there). The server only sends new lines (`teacherRows`), so it stays far inside the free plan. The copy lives in that browser and is removed by Sign out.

## The real site
- Worker `play`, database `mathlantis-live`, branch `live` (config `wrangler.live.jsonc`). Only push `live` after the teacher says so.
- It stays shut for students until `Props.OPEN = 1`. `move.gs` + `src/import.js` copy the Google Sheet once and lock themselves afterwards.
