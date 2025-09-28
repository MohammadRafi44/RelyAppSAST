import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createDashboardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: _scaleWidth(4), // 4% of screen width
    gap: _scaleHeight(2), // 2% of screen height
  },
  header: {
    padding: _scaleWidth(5), // 5% of screen width
    borderRadius: _scaleBorderRadius(1.5), // 1.5% of screen height
    alignItems: 'center',
    backgroundColor: colors.SURFACE,
  },
  title: {
    fontSize: _scaleFontSize(3), // 3% of screen width
    fontWeight: 'bold',
    marginBottom: _scaleHeight(1), // 1% of screen height
    color: colors.ON_SURFACE,
  },
  subtitle: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    textAlign: 'center',
    color: colors.ON_SURFACE_VARIANT,
  },
  section: {
    padding: _scaleWidth(4), // 4% of screen width
    borderRadius: _scaleBorderRadius(1.5), // 1.5% of screen height
    backgroundColor: colors.SURFACE,
  },
  sectionTitle: {
    fontSize: _scaleFontSize(2.25), // 2.25% of screen width
    fontWeight: '600',
    marginBottom: _scaleHeight(1.5), // 1.5% of screen height
    color: colors.ON_SURFACE,
  },
  description: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    lineHeight: _scaleHeight(3), // 3% of screen height
    color: colors.ON_SURFACE_VARIANT,
    textAlign: isRTL ? 'right' : 'left',
  },
  buttonGrid: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    flexWrap: 'wrap',
    gap: _scaleWidth(3), // 3% of screen width
  },
  button: {
    flex: 1,
    minWidth: 120,
  },
});
