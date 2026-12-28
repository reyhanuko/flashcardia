import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';
import { Box, Button, Field, Hero, Icon, Row, Screen, Squares } from '@/components/ui';

export default function Study() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const [flipped, setFlipped] = useState(false);
  const finish = () => router.replace('/results');

  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        router.push('/leave');
        return true;
      });
      return () => sub.remove();
    }, []),
  );

  const flashcard = !mode || mode === 'Flashcard';
  return (
    <Screen title="Card 3 of 24">
      <Squares done={2} total={12} />
      <Hero tall={flashcard} title={flipped ? 'The basic unit of life' : 'What is a cell?'} sub={flashcard ? 'Tap to flip' : 'Read aloud available'} onPress={flashcard ? () => setFlipped(!flipped) : undefined} />
      {flashcard && (
        <>
          <Row>
            <Box label="Read aloud" onPress={() => {}}><Icon name="speaker" /></Box>
            <Box label="Favorite" onPress={() => {}}><Icon name="star" /></Box>
            <Button text="↶ Undo" onPress={() => setFlipped(false)} />
          </Row>
          <Row>
            <Button tone="bad" text="✗ Don’t know" onPress={finish} />
            <Button tone="good" text="✓ Know" onPress={finish} />
          </Row>
        </>
      )}
      {mode === 'Multiple choice' && ['The basic unit of life', 'A type of tissue', 'An organ system', 'A kind of protein'].map((a) => <Row key={a}><Button text={a} onPress={finish} /></Row>)}
      {mode === 'Exact' && (
        <>
          <Field label="Your answer" placeholder="Type here…" />
          <Button tone="accent" text="Check" onPress={finish} />
        </>
      )}
    </Screen>
  );
}
