import { _scaleBorderRadius, _scaleHeight, _scaleWidth } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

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
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },

    value: {
      color: colors.ON_SURFACE,
      textAlign: isRTL ? 'right' : 'left',
    },

    separator: {
      height: 1,
      backgroundColor: colors.OUTLINE_VARIANT,
      marginVertical: SPACE.VERTICAL.LIST_SPACING,
    },
  });
};
