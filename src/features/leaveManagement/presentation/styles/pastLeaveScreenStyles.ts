import { SPACE } from '@core/utils/designConstants';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';
import { WPX, HPX } from '@core/config/ui_config';
import { FONT } from '@visuals/typography';

export const createPastLeaveStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    yearDropdownContainer: {
      marginTop: HPX(20),
      marginBottom: HPX(20),
    },
    tabBar: {
      backgroundColor: colors.BACKGROUND,
      marginBottom: HPX(16),
      elevation: 0,
      shadowOpacity: 0,
      borderRadius: WPX(20),
    },
    tabStyle: {
      minHeight: HPX(36),
      padding: 0,
    },
    tabBarContentContainer: {
      paddingRight: WPX(4),
      paddingLeft: WPX(4),
    },
    tabLabel: {
      fontSize: FONT.Size_02_Weight_500.fontSize,
      fontWeight: FONT.Size_02_Weight_500.fontWeight,
      fontFamily: FONT.Size_02_Weight_500.fontFamily,
    },
    tabIndicator: {
      backgroundColor: colors.SURFACE_VARIANT,
      height: '80%',
      marginBottom: '10%',
      borderRadius: WPX(20),
    },
    tabContent: {
      flexGrow: 1,
      paddingBottom: HPX(80),
    },
    floatingButton: {
      backgroundColor: colors.PRIMARY,
      position: 'absolute',
      bottom: HPX(20),
      left: SPACE.HORIZONTAL.SCREEN_SPACING,
      right: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
  });
