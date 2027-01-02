import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button, Field, Row, Screen, T } from '@/components/ui';
import { getDeck, saveDeck } from '@/db';
import { deckError } from '@/lib/validate';

export default function DeckForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [deck] = useState(() => (id ? getDeck(Number(id)) : null));
  const [name, setName] = useState(deck?.name ?? '');
  const [description, setDescription] = useState(deck?.description ?? '');
  const [error, setError] = useState<string | null>(null);

  const save = () => {
    const problem = deckError(name);
    if (problem) return setError(problem);
    saveDeck(name.trim(), description.trim(), deck?.id);
    router.back();
  };

  return (
    <Screen title={deck ? 'Rename deck' : 'New deck'}>
      <Field label="Deck name" placeholder="e.g. Chemistry" value={name} onChange={setName} />
      <Field label="Description" placeholder="Optional" value={description} onChange={setDescription} />
      {error && <T bold>{error}</T>}
      <Row>
        <Button text="Cancel" onPress={() => router.back()} />
        <Button tone="accent" text="Save" onPress={save} />
      </Row>
    </Screen>
  );
}
