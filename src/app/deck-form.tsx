import { router } from 'expo-router';
import { Button, Field, Row, Screen } from '@/components/ui';

export default function DeckForm() {
  return (
    <Screen title="New deck">
      <Field label="Deck name" placeholder="e.g. Chemistry" />
      <Field label="Description" placeholder="Optional" />
      <Row>
        <Button text="Cancel" onPress={() => router.back()} />
        <Button tone="accent" text="Save" onPress={() => router.back()} />
      </Row>
    </Screen>
  );
}
