import { router } from 'expo-router';
import { useState } from 'react';
import { ListItem, Toolbar } from '@/components/list';
import { Button, Hero, Row, Screen } from '@/components/ui';
import { cards } from '@/sample-data';

export default function Deck() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Newest');
  const shown = cards
    .filter((c) => c.front.toLowerCase().includes(query.toLowerCase()) && (sort !== '★ Faves' || c.favorite))
    .sort((a, b) => (sort === 'A-Z' ? a.front.localeCompare(b.front) : 0));
  return (
    <Screen title="Biology">
      <Toolbar placeholder="Search cards" query={query} onQuery={setQuery} first="Newest" sort={sort} onSort={setSort} />
      {shown.map((c) => (
        <ListItem key={c.front} title={c.front} sub={c.kind} favorite={c.favorite} onLongPress={() => router.push('/select')} />
      ))}
      {shown.length === 0 && (
        <>
          <Hero title="No matches" sub="Try another word" />
          <Button text="Clear search" onPress={() => { setQuery(''); setSort('Newest'); }} />
        </>
      )}
      <Row>
        <Button text="+ Add card" onPress={() => router.push('/card')} />
        <Button text="Export" onPress={() => {}} />
      </Row>
      <Button tone="accent" text="▶ Study" onPress={() => router.push('/setup')} />
    </Screen>
  );
}
