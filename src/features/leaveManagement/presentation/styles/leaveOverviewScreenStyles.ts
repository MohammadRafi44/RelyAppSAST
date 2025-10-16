import { SPACE } from '@core/utils/designConstants';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';
import { WPX, HPX } from '@core/config/ui_config';

export const createLeaveOverviewStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingBottom: HPX(20),
    },
    section: {
      marginTop: HPX(24),
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: HPX(12),
    },
    calendarSection: {
      marginTop: HPX(8),
    },
    divider: {
      marginTop: HPX(12),
      marginBottom: HPX(24),
      height: 2,
      backgroundColor: colors.DIVIDER_COLOR,
    },
    countBadge: {
      width: WPX(20),
      height: WPX(20),
      borderRadius: WPX(10),
      backgroundColor: colors.WARNING_BG,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: WPX(8),
      borderWidth: 1,
      borderColor: colors.WARNING_BORDER,
    },
    countBadgeUpcoming: {
      backgroundColor: colors.SUCCESS90,
      borderColor: colors.SUCCESS50,
    },
    countNumberPendingText: {
      color: colors.DARK_AMBER,
    },
    countNumberUpcomingText: {
      color: colors.SUCCESS,
    },
    sectionTitleText: {
      color: colors.GRAY,
    },
    requestNewLeaveButton: {
      marginTop: HPX(60),
    },
  });
