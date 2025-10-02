import {
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
  _scaleBorderRadius,
} from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import app_fonts from '@visuals/app_fonts';
import { StyleSheet } from 'react-native';

export const createPersonalDetailsCardStyles = (
  colors: ColorScheme,
  isRTL: boolean,
) => {
  return StyleSheet.create({
    container: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: _scaleBorderRadius(2),
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(2),
      shadowColor: colors.ON_BACKGROUND,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },

    infoRow: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: _scaleHeight(1.2),
    },

    label: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
      flex: 1,
    },

    value: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.bold,
      color: colors.ON_SURFACE,
      textAlign: isRTL ? 'left' : 'right',
      flex: 1,
    },

    separator: {
      height: 1,
      backgroundColor: colors.OUTLINE_VARIANT,
      marginVertical: _scaleHeight(0.5),
    },
  });
};
