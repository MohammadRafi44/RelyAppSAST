import { SPACE } from '@core/utils/designConstants';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';
import { WPX, HPX } from '@core/config/ui_config';

export const createLeaveRequestStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    scrollContentContainer: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    leaveDatesSection: {
      flex: 1,
      marginTop: HPX(24),
      marginBottom: HPX(32),
    },
    sectionTitle: {
      color: colors.GRAY,
      marginBottom: HPX(12),
    },
    buttonContainer: {
      marginBottom: HPX(16),
      gap: HPX(16),
    },
    requestButton: {
      backgroundColor: colors.PRIMARY,
    },
    cancelButton: {
      backgroundColor: 'transparent',
    },
    cancelButtonText: {
      color: colors.PRIMARY,
    },
  });
