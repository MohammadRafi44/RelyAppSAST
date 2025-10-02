import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';
import app_fonts from '@visuals/app_fonts';

export const createProfileInfoCardStyles = (colors: ColorScheme, isRTL: boolean) => {
  return StyleSheet.create({
    container: {
      borderRadius: _scaleBorderRadius(2),
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(1.5),
      backgroundColor: colors.BACKGROUND
    },

    infoRow: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: _scaleHeight(1),
    },

    label: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE,
      fontFamily: app_fonts.regular,
      textAlign: isRTL ? 'right' : 'left',
    },

    value: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE,
      fontFamily: app_fonts.medium,
      textAlign: isRTL ? 'right' : 'left',
    },

    separator: {
      height: 1,
      backgroundColor: colors.OUTLINE_VARIANT,
      marginVertical: _scaleHeight(0.5),
    },
  });
};
