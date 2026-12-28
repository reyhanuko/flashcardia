import { useState } from 'react';
import { View } from 'react-native';
import { Box, Choice, Screen, T } from '@/components/ui';
import { themes } from '@/sample-data';
import { useTheme } from '@/theme';

export default function Themes() {
  const t = useTheme();
  const [look, setLook] = useState('System');
  return (
    <Screen title="Themes">
      {themes.map(([name, ...colors], i) => (
        <Box key={name} tone={i === 0 ? 'accent' : undefined} inner={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <T bold style={{ flex: 1, color: i === 0 ? t.onAccent : t.ink }}>{i === 0 ? '✓ ' : ''}{name}</T>
          {colors.map((c) => <View key={c} style={{ width: 28, height: 28, backgroundColor: c, borderWidth: 2, borderColor: t.edge }} />)}
        </Box>
      ))}
      <Choice label="Appearance" options={['System', 'Light', 'Dark']} value={look} onChange={setLook} />
    </Screen>
  );
}
