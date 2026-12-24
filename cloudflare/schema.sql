-- Same tables as the Google Sheet. Times are kept as milliseconds.
CREATE TABLE IF NOT EXISTS Students (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, class, class_no, name, joined, last_seen, coins_spent, owned, using_items, xp);
CREATE TABLE IF NOT EXISTS Progress (id INTEGER PRIMARY KEY, email TEXT NOT NULL, sea TEXT NOT NULL, stars, coins, questions, first_try, first_pct, rounds, best_combo, islands_unlocked, active_min, updated, state, stars_at, coins_at, UNIQUE(email, sea));
CREATE TABLE IF NOT EXISTS Log (id INTEGER PRIMARY KEY, time, email TEXT, class, class_no, name, sea TEXT, island, island_name, stars, first_try, questions, first_pct, coins, best_combo, seconds, round_id, skills, xp, wrongs);
CREATE INDEX IF NOT EXISTS log_email ON Log(email);
CREATE INDEX IF NOT EXISTS log_sea ON Log(sea);
CREATE TABLE IF NOT EXISTS Grants (id INTEGER PRIMARY KEY, time, teacher, email, class, class_no, name, sea, up_to, opened);
CREATE TABLE IF NOT EXISTS Daily (id INTEGER PRIMARY KEY, time, day TEXT, email TEXT, class, class_no, name, sea, islands TEXT, first_try, questions, first_pct, seconds, xp, coins, round_id, wrongs);
CREATE INDEX IF NOT EXISTS daily_email ON Daily(email);
CREATE TABLE IF NOT EXISTS Storm (id INTEGER PRIMARY KEY, time, email TEXT, class, class_no, name, sea TEXT, level, concepts TEXT, first_try, questions, first_pct, seconds, xp, coins, round_id, wrongs, by_concept TEXT, hearts);
CREATE INDEX IF NOT EXISTS storm_email ON Storm(email);
CREATE INDEX IF NOT EXISTS storm_sea ON Storm(sea);
CREATE TABLE IF NOT EXISTS Words (id INTEGER PRIMARY KEY, time, email TEXT, class, class_no, name, sea, word TEXT, mode, right_, picked TEXT, round_id);
CREATE INDEX IF NOT EXISTS words_email ON Words(email);
CREATE TABLE IF NOT EXISTS Props (k TEXT PRIMARY KEY, v TEXT) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS Cache (k TEXT PRIMARY KEY, v TEXT, exp INTEGER) WITHOUT ROWID;
-- One number per student: two saves at the same moment can never overwrite each other (the second one starts again).
CREATE TABLE IF NOT EXISTS Locks (k TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID;
