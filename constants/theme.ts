import { Appearance } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#000000ff',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#0c0c0cff',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    button: "#3c3b3bff",
    tabIconSelected: tintColorDark,
  },
};

export function useColors() {
  const colorScheme = Appearance.getColorScheme();
  return colorScheme === 'dark' ? Colors.dark : Colors.light;
}

export function getColors() {
  const colorScheme = Appearance.getColorScheme();
  return colorScheme === 'dark' ? Colors.dark : Colors.light;
}