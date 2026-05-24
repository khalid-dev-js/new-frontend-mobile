/**
 * Modern restaurant app color theme
 * Dark theme with coral/teal accents
 */

import { Platform } from 'react-native';

const PRIMARY = '#ff6b35'; // Coral
const SECONDARY = '#1dd1a1'; // Teal
const DARK = '#0a0e27'; // Very dark navy
const DARK_SECONDARY = '#1a1f3a'; // Slightly lighter navy
const LIGHT_BG = '#f8f9fa'; // Light background
const ACCENT = '#ffd93d'; // Gold

export const Colors = {
  light: {
    text: '#0a0e27',
    background: '#f8f9fa',
    tint: PRIMARY,
    icon: '#ff6b35',
    tabIconDefault: '#666',
    tabIconSelected: PRIMARY,
  },
  dark: {
    text: '#fff',
    background: '#0a0e27',
    tint: PRIMARY,
    icon: '#ff6b35',
    tabIconDefault: '#666',
    tabIconSelected: PRIMARY,
  },
};

export const AppColors = {
  primary: PRIMARY,
  secondary: SECONDARY,
  dark: DARK,
  darkSecondary: DARK_SECONDARY,
  lightBg: LIGHT_BG,
  accent: ACCENT,
  white: '#fff',
  gray: '#666',
  border: '#e0e0e0',
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    display: "Anton, system-ui, sans-serif",
    body: "Poppins, system-ui, sans-serif",
  },
});

export const Theme = {
  fonts: {
    display: 'Anton_400Regular',
    body: 'Poppins_400Regular',
    bodyMedium: 'Poppins_500Medium',
    bodySemi: 'Poppins_600SemiBold',
    bodyBold: 'Poppins_700Bold',
  },
  transitions: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
};
