import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ListItem, Toolbar } from '@/components/list';
import { Button, Hero, Row, Screen } from '@/components/ui';
import { getDeck, listCards } from '@/db';

export default function DeckScreen() {
  const deckId = Number(useLocalSearchParams<{ id: string }>().id);
  const load = useCallback(() => ({ deck: getDeck(deckId), cards: listCards(deckId) }), [deckId]);
  const [data, setData] = useState(load);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Newest');
  useFocusEffect(useCallback(() => setData(load()), [load]));

  const { deck, cards } = data;
  if (!deck) return <Screen title="Deck not found">{null}</Screen>;
  const shown = cards
    .filter((c) => `${c.front_text} ${c.back_text}`.toLowerCase().includes(query.toLowerCase()) && (sort !== '★ Faves' || c.is_favorite))
    .sort((a, b) => (sort === 'A-Z' ? a.front_text.localeCompare(b.front_text) : 0));
  const edit = (id?: number) => router.push({ pathname: '/card', params: id ? { deckId, id } : { deckId } });

  return (
    <Screen title={deck.name}>
      <Toolbar placeholder="Search cards" query={query} onQuery={setQuery} first="Newest" sort={sort} onSort={setSort} />
      {shown.map((c) => (
        <ListItem key={c.id} title={c.front_text || 'Image card'} sub={c.front_image || c.back_image ? (c.front_text || c.back_text ? 'Image + text' : 'Image') : 'Text'}
          favorite={!!c.is_favorite} onPress={() => edit(c.id)} onEdit={() => edit(c.id)}
          onDelete={() => router.push({ pathname: '/delete', params: { cardId: c.id } })} />
      ))}
      {cards.length === 0 && <Hero title="No cards yet" sub="Add your first card" />}
      {cards.length > 0 && shown.length === 0 && (
        <>
          <Hero title="No matches" sub="Try another word" />
          <Button text="Clear search" onPress={() => { setQuery(''); setSort('Newest'); }} />
        </>
      )}
      <Row>
        <Button text="+ Add card" onPress={() => edit()} />
        <Button text="Export" onPress={() => {}} />
      </Row>
      {cards.length > 0 && <Button tone="accent" text="▶ Study" onPress={() => router.push('/setup')} />}
    </Screen>
  );
}
