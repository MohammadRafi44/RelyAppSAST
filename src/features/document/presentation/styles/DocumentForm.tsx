import { HPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createDocumentFormStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: HPX(10),
    },
    description: {
      marginBottom: HPX(24),
    },
    button: {
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
  });
