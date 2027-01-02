import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image } from 'react-native';
import { Button, Field, Row, Screen, T } from '@/components/ui';
import { CardInput, getAnswers, getCard, saveCard } from '@/db';
import { imageUri, pickImage, removeUnusedImages } from '@/lib/images';
import { cardError, parseAnswers } from '@/lib/validate';

export default function CardEditor() {
  const { deckId, id } = useLocalSearchParams<{ deckId: string; id?: string }>();
  const [existing] = useState(() => (id ? getCard(Number(id)) : null));
  const [card, setCard] = useState<CardInput>(() => ({
    front_text: existing?.front_text ?? '', front_image: existing?.front_image ?? null,
    back_text: existing?.back_text ?? '', back_image: existing?.back_image ?? null,
  }));
  const [answers, setAnswers] = useState(() => (existing ? getAnswers(existing.id).join('\n') : ''));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (change: Partial<CardInput>) => setCard((c) => ({ ...c, ...change }));

  const add = async (side: 'front_image' | 'back_image') => {
    setBusy(true);
    try {
      const name = await pickImage();
      if (name) set({ [side]: name });
      setError(null);
    } catch {
      setError('That image could not be added. Try another one.');
    }
    setBusy(false);
  };

  const save = () => {
    const problem = cardError(card);
    if (problem) return setError(problem);
    saveCard(Number(deckId), { ...card, front_text: card.front_text.trim(), back_text: card.back_text.trim() }, parseAnswers(answers), existing?.id);
    removeUnusedImages();
    router.back();
  };

  const image = (side: 'front_image' | 'back_image') => {
    const name = card[side];
    return (
      <>
        {name && <Image source={{ uri: imageUri(name) }} style={{ height: 160 }} resizeMode="contain" />}
        <Row>
          <Button text={name ? 'Replace image' : 'Add image'} onPress={() => !busy && add(side)} />
          {name && <Button text="Remove" onPress={() => set({ [side]: null })} />}
        </Row>
      </>
    );
  };

  return (
    <Screen title={existing ? 'Edit card' : 'New card'}>
      <Field multiline label="Front" placeholder="Question" value={card.front_text} onChange={(v) => set({ front_text: v })} />
      {image('front_image')}
      <Field multiline label="Back" placeholder="Answer" value={card.back_text} onChange={(v) => set({ back_text: v })} />
      {image('back_image')}
      <Field multiline label="Other accepted answers" placeholder="Optional, one per line" value={answers} onChange={setAnswers} />
      {error && <T bold>{error}</T>}
      <Button tone="accent" text="Save" onPress={() => !busy && save()} />
    </Screen>
  );
}
