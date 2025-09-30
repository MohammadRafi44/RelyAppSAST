import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius, isPortrait } from '@core/config/ui_config';
import app_fonts from '@visuals/app_fonts';

export const createPersonalDataCardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  card: {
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
    fontSize: _scaleFontSize(2), // 2.5% of screen width
    fontFamily:app_fonts.medium,
  },
  profileInfo: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    width: '100%',
  },
  profileImageContainer: {
    marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
    marginRight: isRTL ? 0 : _scaleWidth(3), // 3% of screen width
  },
  profileImage: {
    width: isPortrait?_scaleWidth(15):_scaleWidth(8), // 15% of screen width
    height: isPortrait?_scaleWidth(15):_scaleWidth(8), // 15% of screen width
    borderRadius: isPortrait?_scaleWidth(7.5):_scaleWidth(4), // 7.5% of screen width
  },
  profileDetails: {
    justifyContent: 'center',
    marginLeft: isRTL ? 0 : _scaleWidth(1), // 3% of screen width
    marginRight: isRTL ? _scaleWidth(1) : 0, // 3% of screen width
    flex: 1,
  },
  profileName: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontFamily:app_fonts.medium,
    marginBottom: _scaleHeight(0.5), // 0.5% of screen height
    textAlign: isRTL ? 'right' : 'left',
  },
  profileRole: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    color: colors.ON_SURFACE_VARIANT,
    textAlign: isRTL ? 'right' : 'left',
  },
  separator: {
    height: 1,
    backgroundColor: colors.OUTLINE,
    marginVertical: _scaleHeight(1), // 1.5% of screen height
  },
  detailsList: {
  },
  detailsRow: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingVertical: _scaleHeight(1), // 1% of screen height
    flex: 1,
    marginHorizontal: _scaleWidth(1), // 1% of screen width
  },
  detailIcon: {
    width: isPortrait?_scaleHeight(4):_scaleWidth(6), // 8% of screen width
    height: isPortrait?_scaleHeight(4):_scaleWidth(6), // 8% of screen width
    borderRadius: isPortrait?_scaleHeight(2):_scaleWidth(3), // 4% of screen width
    backgroundColor: colors.SURFACE_CONTAINER,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: isRTL ? 0 : _scaleWidth(3), // 3% of screen width
    marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
  },
  iconSize: {
    fontSize: isPortrait ? _scaleFontSize(2.5) : _scaleFontSize(2.5)
  },
  iconText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
  },
  detailText: {
    fontSize: _scaleFontSize(1.8), // 2% of screen width
  },
});
