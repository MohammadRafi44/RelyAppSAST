import { SPACE } from '@core/utils/designConstants';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';
import { WPX, HPX } from '@core/config/ui_config';
import { FONT } from '@visuals/typography';

export const createLeaveCalendarStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingBottom: HPX(20),
    },
    monthTextStyle: {
      fontSize: FONT.Size_04_Weight_500.fontSize,
      fontFamily: FONT.Size_04_Weight_500.fontFamily,
      fontWeight: FONT.Size_04_Weight_500.fontWeight,
      color: colors.BASE_TEXT,
    },
    calendarSection: {
      marginTop: HPX(24),
      marginBottom: HPX(12),
    },
    calendarContainer: {
      borderRadius: WPX(12),
      backgroundColor: colors.BACKGROUND,
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      overflow: 'hidden',
    },
    calendar: {
      backgroundColor: colors.BACKGROUND,
    },
    headerStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: HPX(6),
      alignItems: 'center',
      backgroundColor: colors.SURFACE_CONTAINER,
      borderRadius: WPX(12),
    },
    legend: {
      flexDirection: 'row',
      // justifyContent: 'center',
      marginTop: HPX(12),
      marginBottom: HPX(24),
      alignItems: 'center',
      gap: WPX(24),
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: WPX(8),
    },
    legendDotUpcoming: {
      width: WPX(12),
      height: WPX(12),
      borderRadius: WPX(6),
      borderColor: colors.SUCCESS50,
      borderWidth: 1,
    },
    legendDotPending: {
      width: WPX(12),
      height: WPX(12),
      borderRadius: WPX(10),
      backgroundColor: colors.WARNING_BG,
      borderColor: colors.WARNING_BORDER,
      borderWidth: 1,
    },
    legendText: {
      color: colors.BASE_TEXT,
    },
    section: {
      marginBottom: HPX(24),
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: HPX(12),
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
      marginTop: HPX(20),
      marginBottom: HPX(20),
    },
    arrowSize: {
      fontSize: WPX(24),
    },
  });
