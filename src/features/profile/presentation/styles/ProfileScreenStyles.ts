import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius, isPortrait } from '@core/config/ui_config';

export const createProfileScreenStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.SURFACE_VARIANT
  },
  scrollView: {
    flex: 1,
    backgroundColor:colors.SURFACE_VARIANT,
    marginTop: isPortrait ? _scaleHeight(2) : _scaleHeight(1.5),
  },
  scrollContent: {
    paddingBottom: _scaleHeight(15), // 15% of screen height for FAB
  },
  rowContainer: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    paddingHorizontal: _scaleWidth(5), // 5% of screen width
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  halfWidth: {
    flex: 1,
    marginHorizontal: _scaleWidth(1), // 1% of screen width
  },
  logoutButton: {
    marginHorizontal: _scaleWidth(5), // 5% of screen width
    marginTop: _scaleHeight(2), // 2% of screen height
    borderWidth: 2,
  },
  bottomSpacer: {
    height: _scaleHeight(5), // 5% of screen height
  },
});
