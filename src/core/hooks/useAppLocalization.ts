import { useLocalization } from '../contexts/LocalizationContext';

/**
 * Custom hook for accessing localization functionality
 * Provides language state, RTL support, and translation methods
 */
export const useAppLocalization = () => {
  return useLocalization();
};

