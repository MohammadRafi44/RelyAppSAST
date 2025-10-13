import { WPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createHealthInsuranceCardStyles = (
  colors: ColorScheme,
  isRTL: boolean,
) => {
  return StyleSheet.create({
    container: {
      borderRadius: SPACE.RADIUS.DEFAULT,
      paddingHorizontal: WPX(12),
      paddingVertical: SPACE.VERTICAL.LIST_SPACING,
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
      paddingVertical: SPACE.VERTICAL.LIST_SPACING,
    },

    label: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
      flex: 1,
    },

    value: {
      color: colors.ON_SURFACE,
      textAlign: isRTL ? 'left' : 'right',
      flex: 1,
    },

    separator: {
      height: 1,
      backgroundColor: colors.OUTLINE_VARIANT,
      marginVertical: SPACE.VERTICAL.LIST_SPACING,
    },
  });
};
