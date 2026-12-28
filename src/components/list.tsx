import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { fonts, useTheme } from '@/theme';
import { Box, Button, Icon, IconName, Row, T } from './ui';

type ToolbarProps = { placeholder: string; query: string; onQuery: (v: string) => void; first: string; sort: string; onSort: (v: string) => void };

export function Toolbar({ placeholder, query, onQuery, first, sort, onSort }: ToolbarProps) {
  const t = useTheme();
  return (
    <>
      <Box inner={s.line}>
        <Icon name="search" />
        <TextInput placeholder={placeholder} placeholderTextColor={t.muted} value={query} onChangeText={onQuery} style={[s.input, { color: t.ink }]} />
      </Box>
      <Row>
        {[first, 'A-Z', '★ Faves'].map((o) => (
          <Button key={o} text={o} tone={o === sort ? 'accent' : undefined} onPress={() => onSort(o)} />
        ))}
      </Row>
    </>
  );
}

export function ListItem({ title, sub, favorite, onPress, onLongPress }: { title: string; sub: string; favorite: boolean; onPress?: () => void; onLongPress?: () => void }) {
  const t = useTheme();
  const [fav, setFav] = useState(favorite);
  const action = (icon: IconName, label: string, run: () => void, on?: boolean) => (
    <Box label={label} tone={on ? 'accent' : undefined} onPress={run} inner={s.action}>
      <Icon name={icon} color={on ? t.onAccent : t.ink} />
    </Box>
  );
  return (
    <Box onPress={onPress} onLongPress={onLongPress} inner={s.line}>
      <Icon name="deck" />
      <View style={s.text}>
        <T bold>{title}</T>
        <T muted>{sub}</T>
      </View>
      {action('star', 'Favorite', () => setFav(!fav), fav)}
      {action('edit', 'Edit', () => router.push(sub.includes('cards') ? '/deck-form' : '/card'))}
      {action('trash', 'Delete', () => router.push('/delete'))}
    </Box>
  );
}

const s = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, fontFamily: fonts.body, fontSize: 16, padding: 0 },
  text: { flex: 1 },
  action: { width: 42, minHeight: 42, padding: 0, alignItems: 'center' },
});
