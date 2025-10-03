import { HPX, WPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { Dimensions, StyleSheet } from 'react-native';

export const createDocumentStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: HPX(24),
    },
    content: {},
    separator: {
      height: HPX(22),
    },
    warningBox: {
      height: HPX(84),
      borderWidth: 1,
      borderColor: colors.SURFACE,
      backgroundColor: colors.WHITE,
      borderRadius: WPX(10),
      padding: WPX(12),
      marginTop: HPX(8),
      alignItems: 'center',
      justifyContent: 'center',
    },
    sectionTitle: {
      fontSize: WPX(16),
      fontWeight: '600',
      marginBottom: HPX(8),
    },
    warningText: {
      // fontSize: WPX(13),
      textAlign: 'center',
    },
  });
