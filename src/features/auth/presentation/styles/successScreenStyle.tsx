import { _scaleFontSize, _scaleHeight, _scaleWidth } from '@config/ui_config';
import app_fonts from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createSuccessScreenStyles = (colors: ColorScheme) => {
  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: _scaleWidth(5),
    },
    header: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: _scaleHeight(2),
      paddingHorizontal: _scaleWidth(4),
      marginTop: _scaleHeight(10),
      backgroundColor: 'transparent',
    },
    title: {
      fontFamily: app_fonts.bold,
      fontSize: _scaleFontSize(4),
      color: colors.ON_SURFACE,
      textAlign: 'center',
    },
    subtitle: {
      fontFamily: app_fonts.regular,
      fontSize: _scaleFontSize(2),
      color: colors.ON_SURFACE_VARIANT,
      textAlign: 'center',
    },
    bottomButton: {
      marginVertical: _scaleHeight(3),
      alignItems: 'center',
    },
  });

  return { styles };
};
