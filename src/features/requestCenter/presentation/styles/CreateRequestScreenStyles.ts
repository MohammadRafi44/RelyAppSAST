import { HPX, WPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { Dimensions, StyleSheet } from 'react-native';

export const createRequestScreenStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    gridWrapper: {
      flex: 1,
      marginTop: HPX(24),
    },
    row: {
      justifyContent: 'space-between',
      gap: WPX(4),
    },
    buttonContainer: {
      marginBottom: HPX(0),
      gap: HPX(8),
    },
    continueButton: {
      backgroundColor: colors.PRIMARY,
    },
    cancelButton: {
      backgroundColor: 'transparent',
    },
    cancelButtonText: {
      color: colors.PRIMARY,
    },
  });
