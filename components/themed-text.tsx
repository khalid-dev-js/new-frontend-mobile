import { StyleSheet, Text, type TextProps } from 'react-native';

import { AppColors, Theme } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: Theme.fonts?.body,
    color: AppColors.dark,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    fontFamily: Theme.fonts?.bodySemi,
    color: AppColors.dark,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 32,
    fontFamily: Theme.fonts?.display,
    color: AppColors.dark,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: Theme.fonts?.bodySemi,
    color: AppColors.dark,
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: AppColors.primary,
    fontFamily: Theme.fonts?.bodySemi,
  },
});
