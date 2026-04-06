const tintColorLight = '#0d9488'; // Teal 600 (Main theme)

const lightTheme = {
  text: '#1e293b', // Slate 800
  background: '#f1f5f9', // Slate 100
  tint: tintColorLight,
  tabIconDefault: '#94a3b8', // Slate 400
  tabIconSelected: tintColorLight,
  secondary: '#0f766e', // Teal 700
  card: '#ffffff',
  border: '#e2e8f0', // Slate 200
  hero: '#134e4a', // Dark Teal for Hero
};

export type ThemeColors = typeof lightTheme;

export default {
  light: lightTheme,
  dark: lightTheme, // Dark mode is now identical to light mode
} as Record<'light' | 'dark', ThemeColors>;
