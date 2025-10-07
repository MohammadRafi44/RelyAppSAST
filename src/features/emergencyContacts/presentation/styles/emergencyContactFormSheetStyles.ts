import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';
import { EdgeInsets } from 'react-native-safe-area-context';

export const createEmergencyContactFormSheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
  insets: EdgeInsets,
) =>
  StyleSheet.create({
    header: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      textAlign: isRTL ? 'right' : 'left',
      flex: 1,
      color: colors.ON_BACKGROUND,
    },
    ratingText: {
      textAlign: isRTL ? 'right' : 'left',
      color: colors.ON_SURFACE_VARIANT,
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    closeButton: {
      alignSelf: isRTL ? 'flex-start' : 'flex-end',
      alignItems: 'center',
      justifyContent: 'center',
    },
    formContainer: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    bottomSheetBackground: {
      backgroundColor: colors.BACKGROUND,
    },
    handleIndicator: {
      backgroundColor: colors.OUTLINE,
      width: '15%',
    },
    textInputError: {
      borderColor: colors.ERROR50,
    },
    button: {
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      marginBottom: insets.bottom,
    },
  });
