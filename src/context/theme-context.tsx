import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useColorScheme } from "react-native";

import { Colors, type ThemeColors, type ThemeName } from "@/constants/colors";

export type ThemePreference = ThemeName | "system";

export type ThemeContextValue = {
  colors: ThemeColors;
  scheme: ThemeName;
  preference: ThemePreference;
  isDark: boolean;
  setPreference: (preference: ThemePreference) => void;
  toggle: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreference] = useState<ThemePreference>("system");

  const scheme: ThemeName =
    preference === "system"
      ? systemScheme === "dark"
        ? "dark"
        : "light"
      : preference;

  const value = useMemo<ThemeContextValue>(() => {
    const isDark = scheme === "dark";
    return {
      colors: Colors[scheme],
      scheme,
      preference,
      isDark,
      setPreference,
      toggle: () => setPreference(isDark ? "light" : "dark"),
    };
  }, [scheme, preference]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
