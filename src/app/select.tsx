import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Info, Row, Screen } from '@/components/ui';
import { cards } from '@/sample-data';

export default function Select() {
  const [picked, setPicked] = useState(['Cell?', 'Organ']);
  return (
    <Screen title={`${picked.length} selected`}>
      {cards.map(({ front }) => (
        <Info key={front} title={`${picked.includes(front) ? '☑' : '☐'} ${front}`} sub="Biology"
          onPress={() => setPicked(picked.includes(front) ? picked.filter((p) => p !== front) : [...picked, front])} />
      ))}
      <Row>
        <Button text="Select all" onPress={() => setPicked(cards.map((c) => c.front))} />
        <Button text="Cancel" onPress={() => router.back()} />
      </Row>
      <Row>
        <Button text="Move to deck" onPress={() => router.push('/move')} />
        <Button tone="bad" text="Delete" onPress={() => router.back()} />
      </Row>
    </Screen>
  );
}
