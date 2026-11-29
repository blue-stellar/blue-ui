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
  boxShadow?: string;
  borderWidth?: number | string;
  fontWeight?: number | string;
  letterSpacing?: string;
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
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
    '--blue-shadow': theme.boxShadow,
    '--blue-border-width': typeof theme.borderWidth === 'number' ? `${theme.borderWidth}px` : theme.borderWidth,
    '--blue-font-weight': theme.fontWeight,
    '--blue-letter-spacing': theme.letterSpacing,
    '--blue-text-transform': theme.textTransform,
  } as CSSProperties;
}
