import { SPACE } from '@core/utils/designConstants';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';
import { WPX, HPX } from '@core/config/ui_config';

export const createLeaveTypeSelectionStyles = (colors: ColorScheme) =>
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
      marginBottom: HPX(16),
      gap: HPX(16),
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
