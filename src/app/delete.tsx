import { router } from 'expo-router';
import { Button, Hero, Row, Screen } from '@/components/ui';

export default function Delete() {
  return (
    <Screen title="Delete deck?">
      <Hero title="Biology" sub="24 cards will be deleted. This cannot be undone." />
      <Button text="Export backup first" onPress={() => {}} />
      <Row>
        <Button text="Cancel" onPress={() => router.back()} />
        <Button tone="bad" text="Delete" onPress={() => router.back()} />
      </Row>
    </Screen>
  );
}
