import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createHealthInsuranceStyles = (
  colors: ColorScheme,
  isRTL: boolean,
) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    scrollView: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: SPACE.VERTICAL.CONTAINER_SPACING,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    buttonContainer: {
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    titleContainer: {
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    title: {
      color: colors.ON_BACKGROUND,
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
    },
    subtitle: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.SURFACE_VARIANT,
    },
    loadingText: {
      color: colors.ON_SURFACE_VARIANT,
      marginTop: SPACE.VERTICAL.LIST_SPACING,
      textAlign: 'center',
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.SURFACE_VARIANT,
    },
    errorText: {
      color: colors.ERROR,
      textAlign: 'center',
    },
  });
};
