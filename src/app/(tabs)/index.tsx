import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ListItem, Toolbar } from '@/components/list';
import { Button, Hero, Icon, Row, Screen, T } from '@/components/ui';
import { Deck, listDecks } from '@/db';
import { fonts, useTheme } from '@/theme';

export default function Decks() {
  const t = useTheme();
  const [decks, setDecks] = useState<Deck[]>(listDecks);
  useFocusEffect(useCallback(() => setDecks(listDecks()), []));
  const empty = decks.length === 0;
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Recent');
  const shown = decks
    .filter((d) => d.name.toLowerCase().includes(query.toLowerCase()) && (sort !== '★ Faves' || d.is_favorite))
    .sort((a, b) => (sort === 'A-Z' ? a.name.localeCompare(b.name) : 0));
  return (
    <Screen>
      <Row>
        <Icon name="bolt" color={t.logo} />
        <T style={{ fontFamily: fonts.title }}>FLASHCARDIA</T>
      </Row>
      <T bold style={{ fontSize: 24 }}>{empty ? 'No decks yet' : 'My decks'}</T>
      {empty ? (
        <Hero tall title="Start here" sub="Make a deck or import one" />
      ) : (
        <>
          <Toolbar placeholder="Search decks" query={query} onQuery={setQuery} first="Recent" sort={sort} onSort={setSort} />
          {shown.map((d) => (
            <ListItem key={d.id} title={d.name} sub={`${d.count} cards`} favorite={!!d.is_favorite}
              onPress={() => router.navigate({ pathname: '/deck', params: { id: d.id } })}
              onEdit={() => router.push({ pathname: '/deck-form', params: { id: d.id } })}
              onDelete={() => router.push({ pathname: '/delete', params: { deckId: d.id } })} />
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
