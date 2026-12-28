import { useState } from 'react';
import { View } from 'react-native';
import { Box, Button, Info, Row, Screen, T } from '@/components/ui';
import { fixed, useTheme } from '@/theme';

const bars = [34, 60, 22, 80, 50, 98, 66];

export default function Progress() {
  const t = useTheme();
  const [range, setRange] = useState('Week');
  return (
    <Screen title="Progress">
      <Row>
        {['Week', 'Month', 'All'].map((r) => <Button key={r} text={r} tone={r === range ? 'accent' : undefined} onPress={() => setRange(r)} />)}
      </Row>
      <Row>
        {[['128', 'cards'], ['82%', 'correct'], ['5', 'day streak']].map(([n, label]) => (
          <Box key={label} style={{ flex: 1 }} inner={{ alignItems: 'center', minHeight: 90 }}>
            <T bold style={{ fontSize: 22 }}>{n}</T>
            <T style={{ textAlign: 'center' }}>{label}</T>
          </Box>
        ))}
      </Row>
      <Box>
        <T bold>Cards this week</T>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
          {bars.map((h, i) => (
            <View key={i} style={{ flex: 1, alignItems: 'center' }}>
              <View style={{ alignSelf: 'stretch', height: h, backgroundColor: fixed.good, borderWidth: 2, borderColor: t.edge }} />
              <T>{'MTWTFSS'[i]}</T>
            </View>
          ))}
        </View>
      </Box>
      <Info title="Most missed" sub="Mitosis · missed 4 times" />
      <Info title="History" sub="Biology 18/24 · Japanese 31/40" />
    </Screen>
  );
}
