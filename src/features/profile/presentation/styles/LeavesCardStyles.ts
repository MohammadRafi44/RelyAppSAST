import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createLeavesCardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  card: {
    backgroundColor: colors.BACKGROUND,
    borderRadius: _scaleBorderRadius(2), // 2% of screen height
    padding: _scaleWidth(4), // 4% of screen width
    marginHorizontal: _scaleWidth(5), // 5% of screen width
    marginBottom: _scaleHeight(2), // 2% of screen height
    shadowColor: colors.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
  summaryContainer: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: _scaleFontSize(3.5), // 3.5% of screen width
    fontWeight: 'bold',
    color: colors.SUCCESS50,
  },
  statLabel: {
    fontSize: _scaleFontSize(1.5), // 1.5% of screen width
    color: colors.ON_SURFACE_VARIANT,
    marginTop: _scaleHeight(0.5), // 0.5% of screen height
    textAlign: 'center',
  },
  divider: {
    width: 1,
    height: _scaleHeight(4), // 4% of screen height
    backgroundColor: colors.OUTLINE,
    marginHorizontal: _scaleWidth(2), // 2% of screen width
  },
  progressSection: {
    alignItems: 'center',
  },
  progressContainer: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
  },
  progressCircle: {
    width: _scaleWidth(20), // 20% of screen width
    height: _scaleWidth(20), // 20% of screen width
    borderRadius: _scaleWidth(10), // 10% of screen width
    borderWidth: 4,
    borderColor: colors.OUTLINE,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: isRTL ? 0 : _scaleWidth(4), // 4% of screen width
    marginLeft: isRTL ? _scaleWidth(4) : 0, // 4% of screen width
    position: 'relative',
  },
  progressInner: {
    width: _scaleWidth(16), // 16% of screen width
    height: _scaleWidth(16), // 16% of screen width
    borderRadius: _scaleWidth(8), // 8% of screen width
    backgroundColor: colors.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontWeight: 'bold',
  },
  progressArc: {
    position: 'absolute',
    width: _scaleWidth(20), // 20% of screen width
    height: _scaleWidth(20), // 20% of screen width
    borderRadius: _scaleWidth(10), // 10% of screen width
    borderWidth: 4,
    borderColor: colors.TEAL50,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
  },
  progressTextContainer: {
    flex: 1,
  },
  progressDescription: {
    fontSize: _scaleFontSize(1.75), // 1.75% of screen width
    color: colors.ON_SURFACE_VARIANT,
    textAlign: isRTL ? 'right' : 'left',
  },
});
