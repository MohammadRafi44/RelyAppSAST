import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createJobPortalCardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  card: {
    backgroundColor: colors.WHITE,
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
  applicationsContainer: {
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  applicationsText: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontWeight: 'bold',
  },
  jobsList: {
    marginTop: _scaleHeight(1), // 1% of screen height
  },
  jobItem: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingVertical: _scaleHeight(1), // 1% of screen height
  },
  lastJobItem: {
    paddingBottom: 0,
  },
  jobIcon: {
    width: _scaleWidth(8), // 8% of screen width
    height: _scaleWidth(8), // 8% of screen width
    borderRadius: _scaleWidth(4), // 4% of screen width
    backgroundColor: colors.WARNING50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: isRTL ? 0 : _scaleWidth(3), // 3% of screen width
    marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
  },
  iconText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
  },
  jobDetails: {
    flex: 1,
  },
  jobTitle: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    fontWeight: '600',
    marginBottom: _scaleHeight(0.25), // 0.25% of screen height
  },
  jobId: {
    fontSize: _scaleFontSize(1.5), // 1.5% of screen width
    color: colors.ON_SURFACE_VARIANT,
  },
  chevronIcon: {
    marginLeft: isRTL ? 0 : _scaleWidth(2), // 2% of screen width
    marginRight: isRTL ? _scaleWidth(2) : 0, // 2% of screen width
  },
  chevronText: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontWeight: 'bold',
  },
});
