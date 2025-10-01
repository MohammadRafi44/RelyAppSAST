import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '@core/config/ui_config';
import app_fonts from '@visuals/app_fonts';

export const createJobPortalCardStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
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
      marginBottom: _scaleHeight(2), // 2% of screen height
    },
    cardTitle: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.medium,
    },
    applicationsContainer: {
      marginBottom: _scaleHeight(1),
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'baseline',
    },
    applicationsText: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.medium,
    },
    applicationsTextCount: {
      fontSize: _scaleFontSize(4),
      fontFamily: app_fonts.bold,
      marginRight: isRTL ? 0 : _scaleWidth(3),
      marginLeft: isRTL ? _scaleWidth(3) : 0,
    },
    jobsList: {
      marginTop: _scaleHeight(1), // 1% of screen height
    },
    jobItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingVertical: _scaleHeight(1.8), // 1% of screen height
      paddingHorizontal: _scaleWidth(2),
      borderWidth: 1,
      borderRadius: _scaleBorderRadius(1),
      marginBottom: _scaleHeight(1),
      borderColor: colors.OUTLINE,
    },
    jobIcon: {
      width: _scaleWidth(8), // 8% of screen width
      height: _scaleWidth(8), // 8% of screen width
      borderRadius: _scaleWidth(4), // 4% of screen width
      backgroundColor: colors.WARNING90,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? _scaleWidth(3) : _scaleWidth(3), // 3% of screen width
      marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
    },
    briefCaseIcon: {
      fontSize: _scaleFontSize(2.5),
    },
    iconText: {
      fontSize: _scaleFontSize(2), // 2% of screen width
    },
    jobDetails: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
    },
    jobTitle: {
      fontSize: _scaleFontSize(2), // 2% of screen width
      marginBottom: _scaleHeight(0.25), // 0.25% of screen height
      fontFamily: app_fonts.medium,
    },
    jobId: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE_VARIANT,
    },
    chevronIcon: {
      marginLeft: isRTL ? 0 : _scaleWidth(2), // 2% of screen width
      marginRight: isRTL ? _scaleWidth(2) : 0, // 2% of screen width
    },
    rightIconSize: {
      fontSize: _scaleFontSize(4),
    },
  });
