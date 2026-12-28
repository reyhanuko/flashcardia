import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, T } from '@/components/ui';
import { useTheme } from '@/theme';

const items = [
  { route: 'index', href: '/', label: 'Decks', icon: 'deck' },
  { route: 'progress', href: '/progress', label: 'Progress', icon: 'chart' },
  { route: 'settings', href: '/settings', label: 'Settings', icon: 'gear' },
] as const;

function TabBar({ current }: { current: string }) {
  const t = useTheme();
  const { bottom } = useSafeAreaInsets();
  const active = current === 'deck' ? 'index' : current;
  return (
    <View style={[s.bar, { backgroundColor: t.card, borderColor: t.edge, paddingBottom: bottom }]}>
      {items.map((i) => {
        const on = i.route === active;
        const color = on ? t.onAccent : t.ink;
        return (
          <Pressable key={i.route} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => router.navigate(i.href)} style={[s.item, on && { backgroundColor: t.accent }]}>
            <Icon name={i.icon} color={color} />
            <T bold style={{ color }}>{i.label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs backBehavior="history" screenOptions={{ headerShown: false }} tabBar={({ state }) => <TabBar current={state.routes[state.index].name} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="deck" />
      <Tabs.Screen name="progress" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', borderTopWidth: 3 },
  item: { flex: 1, alignItems: 'center', gap: 4, paddingVertical: 10 },
});
