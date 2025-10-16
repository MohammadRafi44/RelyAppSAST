import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { WPX, HPX } from '@core/config/ui_config';
import { SPACE } from '@core/utils/designConstants';

export const createLeaveDetailsStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingBottom: HPX(20),
    },
    header: {
      marginBottom: HPX(16),
    },
    statusBanner: {
      marginVertical: HPX(24),
    },
    leaveDetailsSection: {
      marginBottom: HPX(24),
    },
    sectionTitle: {
      marginBottom: HPX(12),
      color: colors.GRAY,
      textAlign: isRTL ? 'right' : 'left',
    },
    actionButtons: {
      marginTop: 'auto',
      paddingTop: HPX(20),
    },
    cancelButton: {
      marginBottom: HPX(12),
      borderColor: colors.PRIMARY,
    },
    cancelButtonText: {
      color: colors.PRIMARY,
    },
    editButtonText: {
      color: colors.PRIMARY,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: WPX(20),
    },
    errorText: {
      color: colors.ERROR,
      textAlign: 'center',
      marginBottom: HPX(16),
    },
    retryButton: {
      marginTop: HPX(16),
    },
  });
