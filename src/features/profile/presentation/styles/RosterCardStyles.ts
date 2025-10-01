import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';
import app_fonts from '@visuals/app_fonts';

export const createRosterCardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  card: {
    backgroundColor: colors.BACKGROUND,
    borderRadius: _scaleBorderRadius(2), // 2% of screen height
    padding: _scaleWidth(4), // 4% of screen width
    marginBottom: _scaleHeight(2), // 2% of screen height
    shadowColor: colors.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flex: 1,
  },
  cardHeader: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  cardTitle: {
    fontSize: _scaleFontSize(2),
    fontFamily: app_fonts.medium,
  },
  shiftDetails: {
    marginBottom: _scaleHeight(0.5),
  },
  shiftTime: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontFamily:app_fonts.medium,
    marginBottom: _scaleHeight(0.5), // 0.5% of screen height
  },
  shiftLocation: {
    fontSize: _scaleFontSize(1.75), // 1.75% of screen width
    color: colors.ON_SURFACE_VARIANT,
  },
  divider: {
    height: 1,
    backgroundColor: colors.OUTLINE,
    marginVertical: _scaleHeight(1), // 1% of screen height
  },
  dayOffContainer: {
    marginTop: _scaleHeight(0.5), // 0.5% of screen height
  },
  dayOffText: {
    fontSize: _scaleFontSize(1.75), // 1.75% of screen width
    color: colors.ON_SURFACE_VARIANT,
  },
});
