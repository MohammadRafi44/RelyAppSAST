import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createSuccessScreenStyles = (colors: ColorScheme) => {
  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    header: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: SPACE.VERTICAL.LIST_SPACING,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      backgroundColor: 'transparent',
    },
    title: {
      color: colors.ON_SURFACE,
      textAlign: 'center',
    },
    subtitle: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: 'center',
    },
    bottomButton: {
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      alignItems: 'center',
    },
  });

  return { styles };
};
