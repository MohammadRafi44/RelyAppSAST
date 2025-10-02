import { _scaleBorderRadius, _scaleFontSize, _scaleHeight, _scaleWidth } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import app_fonts from '@visuals/app_fonts';
import { StyleSheet } from 'react-native';

export const createProfileDataItemStyles = (colors: ColorScheme, isRTL: boolean) => {
  return StyleSheet.create({
    container: {
      borderRadius: _scaleBorderRadius(2),
      borderWidth:1,
      borderColor: colors.OUTLINE,
      marginBottom: _scaleHeight(1),
    },

    touchableContainer: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(2),
    },

    iconContainer: {
      width: _scaleWidth(10),
      height: _scaleWidth(10),
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? 0 : _scaleWidth(3),
      marginLeft: isRTL ? _scaleWidth(3) : 0,
      backgroundColor: colors.SURFACE_VARIANT,
      borderRadius: _scaleBorderRadius(10),
    },

    contentContainer: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
    },

    title: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE,
      fontFamily: app_fonts.medium,
      marginBottom: _scaleHeight(0.3),
      textAlign: isRTL ? 'right' : 'left',
    },

    subtitle: {
      fontSize: _scaleFontSize(1.5),
      color: colors.ON_SURFACE_VARIANT,
      lineHeight: _scaleFontSize(2),
      textAlign: isRTL ? 'right' : 'left',
    },

    arrow: {
      fontSize: _scaleFontSize(2.5),
      color: colors.ON_SURFACE,
    },
    arrowIcon: {
      fontSize: _scaleFontSize(4),
    },
  });
};
