import { migrate } from '../src/db/schema';

const { DatabaseSync } = require('node:sqlite');

function open() {
  const db = new DatabaseSync(':memory:');
  const version = () => db.prepare('PRAGMA user_version').get().user_version as number;
  const adapter = { exec: (sql: string) => db.exec(sql), version };
  migrate(adapter);
  return { db, adapter, version };
}

describe('database', () => {
  it('sets the schema version and can run again without losing data', () => {
    const { db, adapter, version } = open();
    db.exec("INSERT INTO decks (name, created_at, updated_at) VALUES ('Bio', 'x', 'x')");
    migrate(adapter);
    expect(version()).toBe(1);
    expect(db.prepare('SELECT COUNT(*) AS n FROM decks').get().n).toBe(1);
  });

  it('cascades a deck delete to its cards and answers', () => {
    const { db } = open();
    db.exec(`INSERT INTO decks (id, name, created_at, updated_at) VALUES (1, 'Bio', 'x', 'x');
      INSERT INTO cards (id, deck_id, front_text, back_text, created_at, updated_at) VALUES (1, 1, 'a', 'b', 'x', 'x');
      INSERT INTO accepted_answers (card_id, answer) VALUES (1, 'c');
      DELETE FROM decks;`);
    expect(db.prepare('SELECT COUNT(*) AS n FROM cards').get().n).toBe(0);
    expect(db.prepare('SELECT COUNT(*) AS n FROM accepted_answers').get().n).toBe(0);
  });
});
