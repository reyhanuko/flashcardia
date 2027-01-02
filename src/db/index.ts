import { openDatabaseSync } from 'expo-sqlite';
import { migrate } from './schema';

export type Deck = { id: number; name: string; description: string | null; is_favorite: number; count: number };
export type CardInput = { front_text: string; front_image: string | null; back_text: string; back_image: string | null };
export type Card = CardInput & { id: number; deck_id: number; is_favorite: number };

const db = openDatabaseSync('flashcardia.db');
migrate({
  exec: (sql) => db.execSync(sql),
  version: () => db.getFirstSync<{ user_version: number }>('PRAGMA user_version')?.user_version ?? 0,
});

const now = () => new Date().toISOString();
const deckQuery = 'SELECT d.*, (SELECT COUNT(*) FROM cards c WHERE c.deck_id = d.id) AS count FROM decks d';

export const listDecks = () => db.getAllSync<Deck>(`${deckQuery} ORDER BY COALESCE(d.last_studied_at, d.updated_at) DESC`);
export const getDeck = (id: number) => db.getFirstSync<Deck>(`${deckQuery} WHERE d.id = ?`, id);

export function saveDeck(name: string, description: string, id?: number) {
  if (id) db.runSync('UPDATE decks SET name = ?, description = ?, updated_at = ? WHERE id = ?', name, description, now(), id);
  else db.runSync('INSERT INTO decks (name, description, created_at, updated_at) VALUES (?, ?, ?, ?)', name, description, now(), now());
}

export const deleteDeck = (id: number) => db.runSync('DELETE FROM decks WHERE id = ?', id);
export const listCards = (deckId: number) => db.getAllSync<Card>('SELECT * FROM cards WHERE deck_id = ? ORDER BY created_at DESC', deckId);
export const getCard = (id: number) => db.getFirstSync<Card>('SELECT * FROM cards WHERE id = ?', id);
export const getAnswers = (cardId: number) =>
  db.getAllSync<{ answer: string }>('SELECT answer FROM accepted_answers WHERE card_id = ? ORDER BY id', cardId).map((r) => r.answer);
export const deleteCard = (id: number) => db.runSync('DELETE FROM cards WHERE id = ?', id);

export function saveCard(deckId: number, c: CardInput, answers: string[], id?: number) {
  db.withTransactionSync(() => {
    const values = [c.front_text, c.front_image, c.back_text, c.back_image, now()];
    let cardId = id;
    if (cardId) {
      db.runSync('UPDATE cards SET front_text = ?, front_image = ?, back_text = ?, back_image = ?, updated_at = ? WHERE id = ?', [...values, cardId]);
      db.runSync('DELETE FROM accepted_answers WHERE card_id = ?', cardId);
    } else {
      cardId = db.runSync('INSERT INTO cards (front_text, front_image, back_text, back_image, updated_at, created_at, deck_id) VALUES (?, ?, ?, ?, ?, ?, ?)', [...values, now(), deckId]).lastInsertRowId;
    }
    for (const a of answers) db.runSync('INSERT INTO accepted_answers (card_id, answer) VALUES (?, ?)', cardId, a);
  });
}

export const usedImages = () =>
  db.getAllSync<{ name: string }>('SELECT front_image AS name FROM cards UNION SELECT back_image FROM cards').map((r) => r.name);
