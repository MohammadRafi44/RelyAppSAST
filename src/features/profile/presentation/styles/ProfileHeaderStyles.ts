import { Platform, StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  statusBarHeight,
  isPortrait,
} from '@core/config/ui_config';
import app_fonts from '@visuals/app_fonts';

export const createProfileHeaderStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    gradientContainer: {
      paddingTop: statusBarHeight + _scaleHeight(1),
      height: isPortrait ? _scaleHeight(14) : _scaleWidth(12), // Responsive height
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomLeftRadius: _scaleBorderRadius(3), // 3% of screen height
      borderBottomRightRadius: _scaleBorderRadius(3), // 3% of screen height
      filter: `drop-shadow(0px 2px 1px ${colors.SHADOW})`,
      shadowColor: colors.SHADOW,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    headerContent: {
      paddingHorizontal: _scaleWidth(5), // 5% of screen width
    },
    titleContainer: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: _scaleHeight(2),
      paddingHorizontal: _scaleWidth(4),
      marginTop: Platform.OS === 'ios' ? _scaleHeight(6) : _scaleHeight(2),
      width: '100%',
    },
    title: {
      fontSize: isPortrait ? _scaleFontSize(3.5) : _scaleFontSize(3.5), // Responsive font size
      fontFamily: app_fonts.medium,
      textAlign: isRTL ? 'right' : 'left',
      flex: 1,
    },
    notificationButton: {
      padding: _scaleWidth(2), // 2% of screen width
    },
    notificationIcon: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: isPortrait ? _scaleWidth(3) : _scaleWidth(2), // Responsive padding for circle
      borderRadius: isPortrait ? _scaleWidth(6) : _scaleWidth(6), // Large border radius for circle
      backgroundColor: colors.BACKGROUND,
      shadowColor: colors.SHADOW,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    bellIcon: {
      fontSize: isPortrait ? _scaleFontSize(3) : _scaleFontSize(2.5), // Responsive icon size
    },
    notificationDot: {
      position: 'absolute',
      top: isPortrait ? _scaleWidth(2) : _scaleWidth(1.5),
      right: isPortrait ? _scaleWidth(2) : _scaleWidth(1.5),
      width: isPortrait ? _scaleHeight(1) : _scaleWidth(1), // Responsive dot size
      height: isPortrait ? _scaleHeight(1) : _scaleWidth(1), // Responsive dot size
      borderRadius: isPortrait ? _scaleHeight(0.5) : _scaleWidth(0.5), // Half of width/height for perfect circle
      backgroundColor: colors.PRIMARY,
    },
  });
