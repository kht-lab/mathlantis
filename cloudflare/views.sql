-- Easy-to-read lists for looking at the data by hand. They only read the tables; the game does not use them.
-- Times are Hong Kong time. Names and classes come from Students, so each student is written one way.
DROP VIEW IF EXISTS v_students;
CREATE VIEW v_students AS
SELECT s.class, s.class_no, s.name, s.xp,
  (SELECT sum(stars) FROM Progress p WHERE p.email = s.email) AS stars,
  (SELECT sum(coins) FROM Progress p WHERE p.email = s.email) AS coins_from_seas,
  (SELECT count(*) FROM Log l WHERE l.email = s.email) AS rounds,
  CASE WHEN s.last_seen > 0 AND s.last_seen <> '' THEN datetime(s.last_seen / 1000, 'unixepoch', '+8 hours') END AS last_seen, s.email
FROM Students s ORDER BY s.class, s.class_no;
DROP VIEW IF EXISTS v_progress;
CREATE VIEW v_progress AS
SELECT s.class, s.class_no, s.name, p.sea, p.stars, p.rounds, p.questions, p.first_try, p.first_pct, p.active_min,
  datetime(p.updated / 1000, 'unixepoch', '+8 hours') AS updated
FROM Progress p JOIN Students s ON s.email = p.email ORDER BY s.class, s.class_no, p.sea;
DROP VIEW IF EXISTS v_rounds;
CREATE VIEW v_rounds AS
SELECT datetime(l.time / 1000, 'unixepoch', '+8 hours') AS time, l.class, s.class_no, s.name, l.sea, l.island, l.island_name,
  l.stars, l.questions, l.first_try, l.first_pct, l.seconds
FROM Log l JOIN Students s ON s.email = l.email ORDER BY l.id DESC;
DROP VIEW IF EXISTS v_words;
CREATE VIEW v_words AS
SELECT s.class, s.class_no, s.name, w.sea, w.word, count(*) AS tries, sum(w.right_) AS right_answers
FROM Words w JOIN Students s ON s.email = w.email GROUP BY w.email, w.sea, w.word ORDER BY s.class, s.class_no, w.sea, w.word;
