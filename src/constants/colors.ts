export const Palette = {
  deepLagoon: "#0F2A2A",
  abyssalPine: "#143F3E",
  emeraldCurrent: "#0B8F80",
  tealWave: "#00BFA6",
  seafoamMist: "#8CE8D8",
  aquaSilk: "#D9FAF4",
} as const;

export type ThemeColors = {
  base: string;
  surface: string;
  accent: string;
  primary: string;
  border: string;
  text: string;
  textMuted: string;
  onPrimary: string;
};

export const Colors: { light: ThemeColors; dark: ThemeColors } = {
  light: {
    base: Palette.aquaSilk,
    surface: Palette.seafoamMist,
    accent: Palette.emeraldCurrent,
    primary: Palette.tealWave,
    border: Palette.seafoamMist,
    text: Palette.deepLagoon,
    textMuted: Palette.abyssalPine,
    onPrimary: Palette.deepLagoon,
  },
  dark: {
    base: Palette.deepLagoon,
    surface: Palette.abyssalPine,
    accent: Palette.emeraldCurrent,
    primary: Palette.tealWave,
    border: Palette.abyssalPine,
    text: Palette.aquaSilk,
    textMuted: Palette.seafoamMist,
    onPrimary: Palette.deepLagoon,
  },
};

export type ThemeName = keyof typeof Colors;
