// Version 1 of the schema in docs/BUILD.md. Add later changes as new entries; never edit old ones.
const now = 'TEXT NOT NULL';
const ref = (table: string) => `INTEGER NOT NULL REFERENCES ${table}(id) ON DELETE CASCADE`;

export const migrations = [
  `
  CREATE TABLE decks (id INTEGER PRIMARY KEY, name TEXT NOT NULL, description TEXT, is_favorite INTEGER NOT NULL DEFAULT 0,
    created_at ${now}, updated_at ${now}, last_studied_at TEXT);
  CREATE TABLE cards (id INTEGER PRIMARY KEY, deck_id ${ref('decks')}, front_text TEXT, front_image TEXT, back_text TEXT, back_image TEXT,
    is_favorite INTEGER NOT NULL DEFAULT 0, created_at ${now}, updated_at ${now});
  CREATE TABLE accepted_answers (id INTEGER PRIMARY KEY, card_id ${ref('cards')}, answer TEXT NOT NULL);
  CREATE TABLE study_sessions (id INTEGER PRIMARY KEY, deck_id ${ref('decks')}, mode TEXT, dont_know_option TEXT, strictness TEXT,
    shuffle INTEGER, status TEXT, started_at ${now}, finished_at TEXT);
  CREATE TABLE session_cards (id INTEGER PRIMARY KEY, session_id ${ref('study_sessions')}, card_id ${ref('cards')}, position INTEGER,
    first_result TEXT, latest_result TEXT, answered_at TEXT);
  CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT);
  `,
];

export function migrate(db: { exec: (sql: string) => void; version: () => number }) {
  db.exec('PRAGMA foreign_keys = ON');
  for (let v = db.version(); v < migrations.length; v++) {
    db.exec(`BEGIN; ${migrations[v]}; PRAGMA user_version = ${v + 1}; COMMIT;`);
  }
}
