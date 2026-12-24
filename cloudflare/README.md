# Mathlantis on Cloudflare

- Rules (XP, coins, stars, Kraken) stay in `backend/Code.gs`. `build.mjs` copies them into the Worker, word for word.
- `src/gas.js` stands in for Google Sheets, `src/db.js` reads and writes D1, `src/worker.js` answers `/api`.
- Pushing to the branch `cloudflare` updates the test site (Worker `mathlantis-test`). It uses invented students only (`DEMO = "1"`).
- `npm test` plays the same made-up game on the old and the new back end and compares every answer and every table.
- Never put student data, the demo key or any secret in this repository. They live in D1 (`Props`).

Still to do before real students: the Teacher page asks for everything every 30 seconds. That reads too many rows for the free plan, so it needs a lighter live update.
