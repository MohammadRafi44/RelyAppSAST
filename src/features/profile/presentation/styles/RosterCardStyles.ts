import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createRosterCardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  card: {
    backgroundColor: colors.WHITE,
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
    alignItems: 'center',
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  cardTitle: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontWeight: '600',
  },
  expandIcon: {
    width: _scaleWidth(6), // 6% of screen width
    height: _scaleWidth(6), // 6% of screen width
    borderRadius: _scaleWidth(3), // 3% of screen width
    backgroundColor: colors.LAVENDER_BLOOM,
    justifyContent: 'center',
    alignItems: 'center',
  },
  expandIconText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    fontWeight: 'bold',
  },
  shiftDetails: {
    marginBottom: _scaleHeight(1.5), // 1.5% of screen height
  },
  shiftTime: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontWeight: 'bold',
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
