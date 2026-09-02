import type { ThemeProviderProps } from "next-themes";

export interface ThemeState {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export interface ExtendedThemeProvidersProps extends ThemeProviderProps {
  containerClassName?: string;
}
