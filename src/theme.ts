import type { CSSProperties } from 'react';

export interface BlueConnectTheme {
  accentColor?: string;
  accentColorForeground?: string;
  backgroundColor?: string;
  color?: string;
  mutedColor?: string;
  borderColor?: string;
  borderRadius?: number | string;
  fontFamily?: string;
}

export function getThemeStyle(theme?: BlueConnectTheme): CSSProperties | undefined {
  if (!theme) return undefined;

  return {
    '--blue-primary': theme.accentColor,
    '--blue-primary-hover': theme.accentColor,
    '--blue-bg': theme.backgroundColor,
    '--blue-card-bg': theme.backgroundColor,
    '--blue-text': theme.color,
    '--blue-text-muted': theme.mutedColor,
    '--blue-border': theme.borderColor,
    '--blue-radius': typeof theme.borderRadius === 'number' ? `${theme.borderRadius}px` : theme.borderRadius,
    '--blue-font': theme.fontFamily,
    '--blue-accent-foreground': theme.accentColorForeground,
  } as CSSProperties;
}
