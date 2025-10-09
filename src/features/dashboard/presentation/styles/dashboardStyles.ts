import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';

export const createDashboardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
