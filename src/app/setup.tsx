import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Choice, Info, Screen } from '@/components/ui';

export default function Setup() {
  const [mode, setMode] = useState('Flashcard');
  const [missed, setMissed] = useState('A Repeat');
  const [check, setCheck] = useState('Relaxed');
  const [shuffle, setShuffle] = useState(true);
  return (
    <Screen title="Study Biology">
      <Choice label="Mode" options={['Flashcard', 'Multiple choice', 'Exact']} value={mode} onChange={setMode} />
      <Choice label="“Don’t know” cards" options={['A Repeat', 'B List', 'C Review after']} value={missed} onChange={setMissed} />
      <Choice label="Exact answer checking" options={['Relaxed', 'Strict', 'Typo-friendly']} value={check} onChange={setCheck} />
      <Info title="Shuffle" sub={shuffle ? 'On' : 'Off'} onPress={() => setShuffle(!shuffle)} />
      <Button tone="accent" text="Start" onPress={() => router.push({ pathname: '/study', params: { mode } })} />
    </Screen>
  );
}
