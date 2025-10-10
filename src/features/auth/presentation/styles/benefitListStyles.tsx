import { HPX, WPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createBenefitListStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      width: '90%',
      gap: SPACE.VERTICAL.LIST_SPACING,
      alignSelf: 'center',
    },
    featureItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      backgroundColor: colors.BACKGROUND,
      paddingVertical: HPX(14),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      borderRadius: WPX(16),
      width: '100%',
      borderWidth: 1,
      borderColor: colors.SURFACE_VARIANT,
    },
    iconContainer: {
      backgroundColor: colors.SURFACE_CONTAINER,
      width: WPX(42),
      height: HPX(42),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: WPX(30),
      marginRight: isRTL ? 0 : WPX(12),
      marginLeft: isRTL ? WPX(12) : 0,
    },
    text: {
      textAlign: isRTL ? 'right' : 'left',
      textAlignVertical: 'center',
      width: '100%',
      flex: 1,
    },
    textContainer: {
      width: '60%',
    },
  });
