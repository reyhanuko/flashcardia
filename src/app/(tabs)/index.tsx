import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';
import { ListItem, Toolbar } from '@/components/list';
import { Button, Hero, Icon, Row, Screen, T } from '@/components/ui';
import { decks } from '@/sample-data';
import { fonts, useTheme } from '@/theme';

export default function Decks() {
  const t = useTheme();
  const [empty, setEmpty] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Recent');
  const shown = decks
    .filter((d) => d.name.toLowerCase().includes(query.toLowerCase()) && (sort !== '★ Faves' || d.favorite))
    .sort((a, b) => (sort === 'A-Z' ? a.name.localeCompare(b.name) : 0));
  return (
    <Screen>
      {/* Sample only: long-press the name to see the first-launch screen */}
      <Pressable onLongPress={() => setEmpty(!empty)}>
        <Row>
          <Icon name="bolt" color={t.logo} />
          <T style={{ fontFamily: fonts.title }}>FLASHCARDIA</T>
        </Row>
      </Pressable>
      <T bold style={{ fontSize: 24 }}>{empty ? 'No decks yet' : 'My decks'}</T>
      {empty ? (
        <Hero tall title="Start here" sub="Make a deck or import one" />
      ) : (
        <>
          <Toolbar placeholder="Search decks" query={query} onQuery={setQuery} first="Recent" sort={sort} onSort={setSort} />
          {shown.map((d) => (
            <ListItem key={d.name} title={d.name} sub={`${d.count} cards`} favorite={d.favorite} onPress={() => router.navigate('/deck')} />
          ))}
          {shown.length === 0 && <Hero title="No matches" sub="Try another word" />}
        </>
      )}
      <Row>
        <Button tone="accent" text="+ New deck" onPress={() => router.push('/deck-form')} />
        <Button text="Import" onPress={() => router.push('/import')} />
      </Row>
    </Screen>
  );
}
