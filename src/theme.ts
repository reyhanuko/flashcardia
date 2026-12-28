import { useColorScheme } from 'react-native';

const light = { bg: '#DCD6FF', card: '#FFFFFF', ink: '#1B1B3A', edge: '#1B1B3A', shadow: '#1B1B3A', muted: '#45456B', accent: '#FFD23F', onAccent: '#1B1B3A', logo: '#5B3FD6' };
const dark: typeof light = { bg: '#14132B', card: '#2A2850', ink: '#F4F1FF', edge: '#1B1B3A', shadow: '#1B1B3A', muted: '#C9C4EC', accent: '#6A4BE0', onAccent: '#FFFFFF', logo: '#FFD23F' };

export const fixed = { good: '#3DDC97', bad: '#FF9B9B', ink: '#1B1B3A' };
export const fonts = { title: 'PressStart2P_400Regular', body: 'PixelifySans_400Regular', bold: 'PixelifySans_700Bold' };
export const useTheme = () => (useColorScheme() === 'dark' ? dark : light);
