import * as React from 'react';
import { createContext, useContext, ReactNode } from 'react';
import { useAppSelector, useAppDispatch } from '../state/store';
import { setTheme } from '../state/themeSlice';
import { Theme, ColorScheme, themeConfig } from '../visuals/colors';

interface ThemeContextType {
  theme: Theme;
  colors: ColorScheme;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(state => state.theme.theme);
  
  const colors = themeConfig[theme];
  const isDark = theme === 'dark';

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch(setTheme(newTheme));
  };

  const setThemeMode = (newTheme: Theme) => {
    dispatch(setTheme(newTheme));
  };

  const value: ThemeContextType = {
    theme,
    colors,
    isDark,
    toggleTheme,
    setThemeMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
