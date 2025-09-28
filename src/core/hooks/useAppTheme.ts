import { useTheme } from '../contexts/ThemeContext';

/**
 * Custom hook for accessing theme-related functionality
 * Provides theme state, colors, and theme switching methods
 */
export const useAppTheme = () => {
  return useTheme();
};

