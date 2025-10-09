import { _fontPX, HPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createDocumentFormStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: HPX(2),
      paddingBottom: HPX(12), // Extra padding for fixed button
    },
    description: {
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      marginTop: HPX(10),
      marginBottom: HPX(24),
      textAlign: isRTL ? 'right' : 'left',
    },
    buttonContainer: {
      paddingVertical: HPX(3),
      marginBottom: HPX(24),
      flex: 1,
      justifyContent: 'flex-end',
    },
    button: {
      width: '100%',
      backgroundColor: colors.PRIMARY,
    },
    buttonText: {
      fontSize: _fontPX(16),
    },
    disabledButton: {
      opacity: 0.76,
    },
    disabledButtonText: {
      color: colors.WHITE,
    },
  });
