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
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingBottom: HPX(12),
    },
    description: {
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
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      fontSize: _fontPX(16),
      textAlign: 'center',
    },
    disabledButton: {
      opacity: 0.76,
    },
    disabledButtonText: {
      color: colors.WHITE,
      fontSize: _fontPX(16),
    },
    loadingButton: {
      opacity: 0.8,
    },
    errorText: {
      fontSize: _fontPX(16),
      color: colors.ERROR50,
      textAlign: 'center',
      marginTop: HPX(20),
    },
  });
