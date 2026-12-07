import {
  useThemeContext,
  type ThemeContextValue,
} from "@/context/theme-context";

export function useTheme(): ThemeContextValue {
  return useThemeContext();
}
