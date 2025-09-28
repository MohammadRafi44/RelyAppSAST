import * as React from 'react';
import { ReactNode } from 'react';
import { ThemeProvider } from './ThemeContext';
import { LocalizationProvider } from './LocalizationContext';

interface AppContextProviderProps {
  children: ReactNode;
}

/**
 * Combined context provider that wraps both theme and localization contexts
 * This ensures proper order and prevents context nesting issues
 */
export const AppContextProvider: React.FC<AppContextProviderProps> = ({ children }) => {
  return (
    <ThemeProvider>
      <LocalizationProvider>
        {children}
      </LocalizationProvider>
    </ThemeProvider>
  );
};
