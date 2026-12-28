import { router } from 'expo-router';
import { Button, Hero, Info, Screen } from '@/components/ui';

export default function Results() {
  return (
    <Screen title="Session done">
      <Hero title="18 / 24" sub="First-try score" />
      <Info title="Missed: 6 cards" sub="Listed here for option B" />
      <Button tone="accent" text="Review missed" onPress={() => router.replace('/study')} />
      <Button text="Back to deck" onPress={() => router.dismissTo('/deck')} />
    </Screen>
  );
}
