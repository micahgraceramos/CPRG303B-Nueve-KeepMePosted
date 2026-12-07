import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { STORAGE_KEYS, useStoredState } from "../hooks/useStoredState";
import { palettes } from "../theme";
import type { Colours, Theme } from "../theme";

type ThemeValue = {
  theme: Theme;
  colours: Colours;
  setTheme: (theme: Theme) => void;
};

const THEMES: readonly Theme[] = ["light", "dark"];

const ThemeContext = createContext<ThemeValue | undefined>(undefined);

type Props = {
  children: ReactNode;
};

const ThemeProvider = ({ children }: Props) => {
  const [theme, setTheme, loaded] = useStoredState<Theme>(
    STORAGE_KEYS.theme,
    "light",
    THEMES,
  );

  if (!loaded) {
    return null;
  }

  return (
    <ThemeContext.Provider
      value={{ theme, colours: palettes[theme], setTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeValue => {
  const value = useContext(ThemeContext);
  if (value === undefined) {
    throw new Error("useTheme was called outside a ThemeProvider.");
  }
  return value;
};

export default ThemeProvider;
