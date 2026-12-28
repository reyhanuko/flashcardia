import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Choice, Info, Row, Screen } from '@/components/ui';

export default function Settings() {
  const [look, setLook] = useState('System');
  const [sound, setSound] = useState(true);
  return (
    <Screen title="Settings">
      <Choice label="Appearance" options={['System', 'Light', 'Dark']} value={look} onChange={setLook} />
      <Info title="Color theme" sub="Lavender >" onPress={() => router.push('/themes')} />
      <Info title="Sound effects" sub={sound ? 'On ●' : 'Off ○'} onPress={() => setSound(!sound)} />
      <Info title="Speech speed" sub="Normal" />
      <Info title="Default answer checking" sub="Relaxed" />
      <Row>
        <Button text="Back up all" onPress={() => {}} />
        <Button text="Restore" onPress={() => {}} />
      </Row>
    </Screen>
  );
}
