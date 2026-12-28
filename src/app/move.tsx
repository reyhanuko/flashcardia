import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Info, Row, Screen } from '@/components/ui';

export default function Move() {
  const [to, setTo] = useState('Japanese');
  return (
    <Screen title="Move 2 cards to">
      {[['Japanese', 40], ['Chemistry', 32]].map(([name, n]) => (
        <Info key={name} title={`${to === name ? '●' : '○'} ${name}`} sub={`${n} cards`} onPress={() => setTo(String(name))} />
      ))}
      <Button text="+ New deck" onPress={() => router.push('/deck-form')} />
      <Row>
        <Button text="Cancel" onPress={() => router.back()} />
        <Button tone="accent" text="Move" onPress={() => router.back()} />
      </Row>
    </Screen>
  );
}
