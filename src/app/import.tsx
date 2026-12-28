import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Choice, Hero, Info, Row, Screen } from '@/components/ui';

export default function Import() {
  const [same, setSame] = useState('Keep both');
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <Screen title="Import failed">
        <Hero title="Can’t read file" sub="notes.zip is damaged or not a Flashcardia deck" />
        <Info title="Your decks are safe" sub="Nothing was changed" />
        <Button tone="accent" text="Choose another file" onPress={() => setFailed(false)} />
        <Button text="Cancel" onPress={() => router.back()} />
      </Screen>
    );
  return (
    <Screen title="Import deck">
      {/* Sample only: tap the file to see the failed state */}
      <Info title="chemistry.zip" sub="32 cards · 8 images" onPress={() => setFailed(true)} />
      <Choice label="Same name found" options={['Keep both', 'Skip']} value={same} onChange={setSame} />
      <Info title="Problems" sub="2 rows have no answer and will be skipped" />
      <Row>
        <Button text="Cancel" onPress={() => router.back()} />
        <Button tone="accent" text="Import" onPress={() => router.back()} />
      </Row>
    </Screen>
  );
}
