import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createPersonalDetailsStyles = (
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
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: SPACE.VERTICAL.CONTAINER_SPACING,
    },

    buttonContainer: {
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },

    titleContainer: {
      paddingHorizontal:SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical:SPACE.VERTICAL.CONTAINER_SPACING
    },

    title: {
      color: colors.ON_BACKGROUND,
      marginBottom:SPACE.VERTICAL.LIST_SPACING,
      marginTop:SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
    },

    subtitle: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
  });
};
