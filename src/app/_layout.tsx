import { PixelifySans_400Regular, PixelifySans_700Bold } from '@expo-google-fonts/pixelify-sans';
import { PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Squares, T } from '@/components/ui';
import { fonts, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const t = useTheme();
  const [loaded, error] = useFonts({ PressStart2P_400Regular, PixelifySans_400Regular, PixelifySans_700Bold });
  const [waiting, setWaiting] = useState(true);
  const ready = loaded || !!error;

  useEffect(() => {
    if (!ready) return;
    SplashScreen.hide();
    const timer = setTimeout(() => setWaiting(false), 1200);
    return () => clearTimeout(timer);
  }, [ready]);

  if (!ready) return null;
  return (
    <>
      <StatusBar style="auto" />
      {waiting ? (
        <View style={[s.loading, { backgroundColor: t.bg }]}>
          <Icon name="bolt" size={14} color={t.logo} />
          <T style={s.name}>FLASHCARDIA</T>
          <View style={s.bar}><Squares done={5} total={8} /></View>
          <T>Shuffling your cards…</T>
        </View>
      ) : (
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg } }} />
      )}
    </>
  );
}

const s = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
  name: { fontFamily: fonts.title, fontSize: 20 },
  bar: { width: 200 },
});
