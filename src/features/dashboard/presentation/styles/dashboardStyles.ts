import { _scaleHeight, isPortrait } from '@config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';

export const createDashboardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    // backgroundColor: colors.SURFACE_VARIANT,
    marginTop: isPortrait ? _scaleHeight(2) : _scaleHeight(1.5),
  },
  scrollContent: {
    paddingBottom: _scaleHeight(15), // 15% of screen height for FAB
  },
});
