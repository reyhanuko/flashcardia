import { router } from 'expo-router';
import { Button, Hero, Screen } from '@/components/ui';

export default function Leave() {
  return (
    <Screen title="Stop studying?">
      <Hero title="3 of 24 done" sub="Your place will be saved" />
      <Button tone="accent" text="Keep studying" onPress={() => router.back()} />
      <Button text="Save and exit" onPress={() => router.dismissTo('/deck')} />
    </Screen>
  );
}
