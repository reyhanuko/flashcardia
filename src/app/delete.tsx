import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button, Hero, Row, Screen } from '@/components/ui';
import { deleteCard, deleteDeck, getCard, getDeck } from '@/db';
import { removeUnusedImages } from '@/lib/images';

export default function Delete() {
  const { deckId, cardId } = useLocalSearchParams<{ deckId?: string; cardId?: string }>();
  const [deck] = useState(() => (deckId ? getDeck(Number(deckId)) : null));
  const [card] = useState(() => (cardId ? getCard(Number(cardId)) : null));

  const remove = () => {
    if (deck) deleteDeck(deck.id);
    if (card) deleteCard(card.id);
    removeUnusedImages();
    router.back();
  };

  return (
    <Screen title={deck ? 'Delete deck?' : 'Delete card?'}>
      <Hero title={deck ? deck.name : card?.front_text || 'Image card'} sub={deck ? `${deck.count} cards will be deleted. This cannot be undone.` : 'This cannot be undone.'} />
      {deck && <Button text="Export backup first" onPress={() => {}} />}
      <Row>
        <Button text="Cancel" onPress={() => router.back()} />
        <Button tone="bad" text="Delete" onPress={remove} />
      </Row>
    </Screen>
  );
}
