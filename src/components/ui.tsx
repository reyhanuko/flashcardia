import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fixed, fonts, useTheme } from '@/theme';

const bitmaps = {
  bolt: ['....##', '...##.', '..##..', '.#####', '...##.', '..##..', '.##...', '##....'],
  deck: ['..#####', '..#...#', '#####.#', '#...#.#', '#...###', '#...#..', '#####..'],
  star: ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '.#...#.'],
  edit: ['.....##', '....###', '...###.', '..###..', '.###...', '###....', '##.....'],
  trash: ['..###..', '#######', '.#...#.', '.#.#.#.', '.#.#.#.', '.#...#.', '.#####.'],
  chart: ['.....##', '.....##', '..##.##', '..##.##', '##.##.##', '##.##.##', '########'],
  gear: ['..#.#..', '.#####.', '##...##', '.#...#.', '##...##', '.#####.', '..#.#..'],
  search: ['.###...', '#...#..', '#...#..', '#...#..', '.###...', '....#..', '.....##'],
  speaker: ['...#...', '..##.#.', '####..#', '####..#', '####..#', '..##.#.', '...#...'],
};
export type IconName = keyof typeof bitmaps;

export function Icon({ name, size = 3, color }: { name: IconName; size?: number; color?: string }) {
  const t = useTheme();
  return (
    <View>
      {bitmaps[name].map((row, y) => (
        <View key={y} style={s.line}>
          {[...row].map((c, x) => (
            <View key={x} style={{ width: size, height: size, backgroundColor: c === '#' ? (color ?? t.ink) : 'transparent' }} />
          ))}
        </View>
      ))}
    </View>
  );
}

export function T({ children, style, bold, muted }: { children: ReactNode; style?: StyleProp<TextStyle>; bold?: boolean; muted?: boolean }) {
  const t = useTheme();
  return <Text style={[{ color: muted ? t.muted : t.ink, fontFamily: bold ? fonts.bold : fonts.body, fontSize: 16 }, style]}>{children}</Text>;
}

export function Screen({ title, children }: { title?: string; children: ReactNode }) {
  const t = useTheme();
  const inset = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: t.bg }} keyboardShouldPersistTaps="handled" contentContainerStyle={[s.screen, { paddingTop: inset.top + 24, paddingBottom: inset.bottom + 24 }]}>
      {title && <T style={s.title}>{title}</T>}
      {children}
    </ScrollView>
  );
}

type BoxProps = { children: ReactNode; onPress?: () => void; onLongPress?: () => void; tone?: 'accent' | 'good' | 'bad'; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle>; label?: string };

export function Box({ children, onPress, onLongPress, tone, style, inner, label }: BoxProps) {
  const t = useTheme();
  const bg = tone === 'accent' ? t.accent : tone ? fixed[tone] : t.card;
  return (
    <Pressable accessibilityLabel={label} accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress && !onLongPress} onPress={onPress} onLongPress={onLongPress}
      style={({ pressed }) => [{ backgroundColor: t.shadow, paddingRight: 4, paddingBottom: 4 }, pressed && s.pressed, style]}>
      <View style={[s.box, { backgroundColor: bg, borderColor: t.edge }, inner]}>{children}</View>
    </Pressable>
  );
}

export function Button({ text, onPress, tone }: { text: string; onPress: () => void; tone?: BoxProps['tone'] }) {
  const t = useTheme();
  const color = tone === 'accent' ? t.onAccent : tone ? fixed.ink : t.ink;
  return (
    <Box onPress={onPress} tone={tone} style={s.grow} inner={s.center}>
      <T bold style={{ color }}>{text}</T>
    </Box>
  );
}

export const Row = ({ children }: { children: ReactNode }) => <View style={s.row}>{children}</View>;

export function Info({ title, sub, onPress }: { title: string; sub?: string; onPress?: () => void }) {
  return (
    <Box onPress={onPress}>
      <T bold>{title}</T>
      {sub ? <T muted>{sub}</T> : null}
    </Box>
  );
}

export function Hero({ title, sub, onPress, tall }: { title: string; sub: string; onPress?: () => void; tall?: boolean }) {
  return (
    <Box onPress={onPress} inner={[s.center, { minHeight: tall ? 240 : 160 }]}>
      <T bold style={s.hero}>{title}</T>
      <T muted style={s.centerText}>{sub}</T>
    </Box>
  );
}

export function Field({ label, placeholder, value, onChange, multiline }: { label?: string; placeholder: string; value?: string; onChange?: (v: string) => void; multiline?: boolean }) {
  const t = useTheme();
  return (
    <Box>
      {label && <T bold>{label}</T>}
      <TextInput multiline={multiline} accessibilityLabel={label ?? placeholder} placeholder={placeholder} placeholderTextColor={t.muted} defaultValue={onChange ? undefined : value} value={onChange ? value : undefined} onChangeText={onChange} style={[s.input, { color: t.ink }]} />
    </Box>
  );
}

export function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <Box>
      <T bold>{label}</T>
      <View style={[s.row, s.wrap]}>
        {options.map((o) => (
          <Pressable key={o} accessibilityRole="radio" accessibilityState={{ checked: o === value }} hitSlop={8} onPress={() => onChange(o)}>
            <T muted>{o === value ? '●' : '○'} {o}</T>
          </Pressable>
        ))}
      </View>
    </Box>
  );
}

export const Squares = ({ done, total }: { done: number; total: number }) => {
  const t = useTheme();
  return (
    <View style={s.squares}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[s.square, { borderColor: t.edge, backgroundColor: i < done ? fixed.good : t.card }]} />
      ))}
    </View>
  );
};

const s = StyleSheet.create({
  line: { flexDirection: 'row' },
  screen: { paddingHorizontal: 20, gap: 12 },
  title: { fontFamily: fonts.title, fontSize: 20, lineHeight: 32 },
  box: { borderWidth: 3, padding: 14, gap: 4, minHeight: 52, justifyContent: 'center' },
  pressed: { opacity: 0.7 },
  grow: { flexGrow: 1, flexBasis: 0 },
  center: { alignItems: 'center' },
  centerText: { textAlign: 'center' },
  hero: { fontSize: 26, textAlign: 'center' },
  row: { flexDirection: 'row', gap: 10 },
  wrap: { flexWrap: 'wrap' },
  input: { fontFamily: fonts.body, fontSize: 16, padding: 0 },
  squares: { flexDirection: 'row', gap: 4 },
  square: { flex: 1, height: 18, borderWidth: 2 },
});
