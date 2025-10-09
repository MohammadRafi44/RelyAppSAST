import { HPX, WPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { StyleSheet } from 'react-native';

export const createSectionListBlockStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    sectionTitle: {
      marginVertical: HPX(12),
    },
    separator: {
      height: WPX(8),
    },
    content: {
      backgroundColor: 'yellow',
    },
    iconBg: {
      backgroundColor: colors.SURFACE_CONTAINER,
      height: WPX(42),
      width: WPX(42),
      borderRadius: WPX(20),
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: WPX(12),
    },
    card: {
      width: WPX(169),
      height: HPX(122),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.SURFACE,
      backgroundColor: colors.WHITE,
      borderRadius: WPX(12),
      alignItems: 'center',
    },
    columnWrapper: {
      justifyContent: 'space-between',
    },
  });
