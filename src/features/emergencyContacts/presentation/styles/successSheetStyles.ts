import { HPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createSuccessSheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
  bottom: number = 0,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.BACKGROUND,
    },
    content: {
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING + bottom,
    },
    checkIconContainer: {
      width: HPX(56),
      height: HPX(56),
      backgroundColor: colors.SUCCESS95,
      borderRadius: HPX(28),
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
    },
    title: {
      color: colors.ON_BACKGROUND,
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    subtitle: {
      color: colors.ON_SURFACE_VARIANT,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    button: {
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      width: '100%',
    },
    bottomSheetBackground: {
      backgroundColor: colors.BACKGROUND,
    },
    handleIndicator: {
      backgroundColor: colors.OUTLINE,
      width: '10%',
    },
  });
