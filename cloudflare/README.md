# Mathlantis on Cloudflare

- Rules (XP, coins, stars, Kraken) stay in `backend/Code.gs`. `build.mjs` copies them into the Worker, word for word.
- `src/gas.js` stands in for Google Sheets, `src/db.js` reads and writes D1, `src/worker.js` answers `/api`.
- Pushing to the branch `cloudflare` updates the test site (Worker `mathlantis-test`). It uses invented students only (`DEMO = "1"`).
- `npm test` first tries the weekly backup (copy, break, put back), then plays the same made-up game on the old and the new back end and compares every answer and every table.
- A student's name and class number are kept only in `Students`. Code.gs still hands them over with every record, but `db.js` does not store them (`NOT_KEPT` in `src/gas.js`). The class stays in every record, because it decides the level.
- `schema.sql` holds the tables; `views.sql` holds easy-to-read lists (`v_students`, `v_progress`, `v_rounds`, `v_words`) for looking at the data by hand.
- Never put student data, the demo key or any secret in this repository. They live in D1 (`Props`).

The Teacher page works out its numbers on the teacher's own iPad (`client/teacher.js` runs Code.gs there). The server only sends new lines (`teacherRows`), so it stays far inside the free plan. The copy lives in that browser and is removed by Sign out.

## The real site
- Worker `mathlantis`, database `mathlantis-live`, branch `live` (config `wrangler.live.jsonc`). Only push `live` after the teacher says so.
- `Props.OPEN = 1` means open for students. Any other value shuts the site for them (teachers can still go in).
- The data came from a Google Sheet on 24 Dec 2026. The scripts of that move are in the git history (`cloudflare/move.gs`, `src/import.js`).

## Weekly backup
`src/backup.js` runs every night at 04:00 (Hong Kong). If the last good copy is a week old, it copies every table and the settings (no secrets) into the table `Backups` of the database `shared-backup`. The newest 8 copies stay. On the test site the copies go into the test database itself.

- See the copies: `SELECT datetime(at/1000,'unixepoch','+8 hours') t, at, n FROM Backups WHERE tbl='done'`
- Put a student table back (every table except `Props`; ask the teacher first, and copy today's data before): read `cols` and `data` of each `part` for that `at` and `tbl`, then in the main database, in one batch: `DELETE FROM T`, and for each part `INSERT INTO T (cols) SELECT value ->> 0, value ->> 1, … FROM json_each(data)`. `test/backup.mjs` does exactly this.
- **Never empty `Props`.** The backup leaves out its secrets on purpose (`MX_SECRET`, `DEMO_KEY`, `IMPORT_KEY`), so they cannot be put back: every student would have to sign in again, and the special link to the test site would stop working. To put the settings back, only write over the lines that are in the copy: `INSERT INTO Props (k, v) SELECT value ->> 0, value ->> 1 FROM json_each(data) WHERE true ON CONFLICT (k) DO UPDATE SET v = excluded.v`.
- The seven plain tables in the same database (`Students`, `Progress`, `Log`, `Grants`, `Daily`, `Storm`, `Words`) are Mathlantis data just before the names were tidied (24 Dec 2026).
- `shared-backup` holds the backups of all the teacher's projects: `Backups` is Mathlantis, `Backups_paper3` is Paper 3, `Backups_pantheon` is Pantheon. Never touch another project's table, and never empty or delete the database. It replaces `mathlantis-backup` (25 Dec 2026).
