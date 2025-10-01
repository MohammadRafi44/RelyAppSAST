import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  isPortrait,
} from '@core/config/ui_config';
import { LogoutIcon } from '@assets/svgs';

export const createProfileScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    scrollView: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
      marginTop: isPortrait ? _scaleHeight(2) : _scaleHeight(1.5),
    },
    scrollContent: {
      paddingBottom: _scaleHeight(15), // 15% of screen height for FAB
    },
    rowContainer: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      paddingHorizontal: _scaleWidth(4), // 5% of screen width
    },
    halfWidth: {
      flex: 1,
      marginHorizontal: _scaleWidth(1), // 1% of screen width
    },
    logoutButton: {
      marginHorizontal: _scaleWidth(5), // 5% of screen width
      marginTop: _scaleHeight(2), // 2% of screen height
      borderWidth: 2,
      alignItems: 'center',
    },
    LogoutIcon: {
      fontSize: _scaleFontSize(2.5),
      color: colors.PRIMARY,
    },

    LogoutIconStyles: {
      marginRight: _scaleWidth(1),
    },
    bottomSpacer: {
      height: _scaleHeight(5), // 5% of screen height
    },
  });
