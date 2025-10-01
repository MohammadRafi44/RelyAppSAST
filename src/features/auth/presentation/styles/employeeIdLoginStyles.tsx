import {
  _scaleBorderRadius,
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth
} from '@config/ui_config';
import app_fonts from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createEmployeeIdLoginStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
    },
    inner: {
      flex: 1,
      padding: _scaleWidth(6),
      justifyContent: 'space-between',
    },
    title: {
      fontSize: _scaleFontSize(4),
      fontFamily: app_fonts.medium,
      marginBottom: _scaleHeight(1.5),
      textAlign: isRTL ? 'right' : 'left',
      marginTop: _scaleHeight(2),
    },
    subtitle: {
      fontSize: _scaleFontSize(1.8),
      marginBottom: _scaleHeight(4),
      textAlign: isRTL ? 'right' : 'left',
    },
    iconSize: {
      fontSize: _scaleFontSize(4),
    },
    inputWrapper: {
      borderRadius: _scaleBorderRadius(1),
      borderColor: colors.OUTLINE,
      borderWidth: 1,
      paddingHorizontal: _scaleWidth(3),
      paddingVertical: _scaleHeight(1.2),
      marginBottom: _scaleHeight(1),
      backgroundColor: colors.BACKGROUND,
      flexDirection: isRTL?'row-reverse':'row',
    },
    inputFocusedStyles: {
      borderColor: colors.PRIMARY,
      borderWidth: 1,
    },
    errorInputStyles: {
      borderColor: colors.ERROR40,
      borderWidth: 1,
    },
    label: {
      fontSize: _scaleFontSize(1.4),
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    labelFocused: { color: colors.PRIMARY },
    labelError: { color: colors.ERROR40 },
    labelFieldContainer: {
      width: '90%',
    },
    input: {
      paddingVertical: 0,
      fontSize: _scaleFontSize(2),
      color: colors.ON_BACKGROUND,
      textAlign: isRTL ? 'right' : 'left',
    },
    errorText: {
      color: colors.ERROR40,
      marginBottom: _scaleHeight(2),
      fontSize: _scaleFontSize(1.8),
      textAlign: isRTL ? 'right' : 'left',
    },
    link: {
      textDecorationLine: 'underline',
      color: colors.PRIMARY,
      fontSize: _scaleFontSize(1.8),
    },
    button: {
      backgroundColor: colors.PRIMARY,
      borderRadius: _scaleBorderRadius(3),
      alignItems: 'center',
      marginTop: _scaleHeight(3),
    },
  });
